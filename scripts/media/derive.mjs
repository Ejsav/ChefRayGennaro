#!/usr/bin/env node
// Write production derivatives for the assets in content/media.ts.
//
//   npm run media:derive                 every asset whose original is in the manifest
//   npm run media:derive -- ray-hero-desktop ray-hero-mobile
//   npm run media:derive -- --manifest <path/to/manifest.json>
//
// Reads the ingest manifest (media-work/manifest.json by default) to find each
// asset's original by collection and file name, and checks its sha256 when the
// registry records one. The original is never modified. For each asset it:
//
//   images  applies EXIF orientation, then the registry `crop` (fractions of
//           the frame), converts to sRGB, strips camera metadata (GPS, serials),
//           and resizes so the long edge is at most 2400 px (photos: JPEG,
//           mozjpeg q86; cutouts: PNG with alpha). next/image then serves
//           responsive AVIF/WebP at every width from that one master.
//   films   transcodes to silent H.264 MP4 and VP9 WebM, at most 1920 px wide,
//           trimmed to `video.trim` when given.
//
// Output goes to public/media/<id>.<content-hash>.<ext>; its file name, size and source
// checksum go to content/media.generated.json, which lib/media.ts reads.
// No generative step exists here, and none may be added (CLAUDE.md).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const mi = args.indexOf("--manifest");
const manifestPath = resolve(mi >= 0 ? args.splice(mi, 2)[1] : join(root, "media-work/manifest.json"));
const only = new Set(args);

if (!existsSync(manifestPath)) {
  console.error(`No manifest at ${manifestPath}. Run \`npm run media:ingest\` first (docs/MEDIA.md).`);
  process.exit(2);
}
const { records, sources } = JSON.parse(readFileSync(manifestPath, "utf8"));
const { assets } = await import(join(root, "content/media.ts"));
const generatedPath = join(root, "content/media.generated.json");
const generated = JSON.parse(readFileSync(generatedPath, "utf8"));
const outDir = join(root, "public/media");
mkdirSync(outDir, { recursive: true });

const MAX = 2400;

// File names carry a hash of their content (ray-hero-desktop.3f9a1c2e.jpg),
// so a re-derived image always has a new URL and no cache anywhere (the
// browser, next/image, the CDN) can serve the old one. Earlier versions of
// the same asset are removed.
const hash8 = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 8);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function clearOld(id, keep) {
  const re = new RegExp(`^${escapeRe(id)}(\\.[0-9a-f]{8})?\\.(jpg|png|mp4|webm)$`);
  for (const f of readdirSync(outDir)) if (re.test(f) && !keep.includes(f)) rmSync(join(outDir, f));
}
let done = 0, missing = 0, failed = 0;

for (const a of assets) {
  if (only.size && !only.has(a.id)) continue;
  const rec = records.find((r) => r.collection === a.source.collection && r.filename === a.source.filename && (!a.source.path || r.path === a.source.path) && !r.duplicateOf)
    ?? records.find((r) => r.collection === a.source.collection && r.filename === a.source.filename);
  if (!rec) { console.log(`○ ${a.id}: original not in manifest (${a.source.collection} / ${a.source.filename})`); missing++; continue; }
  if (a.source.sha256 && a.source.sha256 !== rec.sha256) { console.error(`✕ ${a.id}: checksum differs from the registry; the original has changed. Skipped.`); failed++; continue; }
  if (rec.status !== "ok") { console.error(`✕ ${a.id}: original is ${rec.status} (${rec.problem ?? ""}). Skipped.`); failed++; continue; }
  const src = join(sources.find((s) => s.collection === rec.collection)?.dir ?? rec.sourceRoot, rec.path);

  try {
    if (a.kind === "image") {
      const cutout = a.treatment === "cutout";
      const ext = cutout ? "png" : "jpg";
      // Decode once, upright, to raw pixels: cropping and resizing then work
      // on the true frame, with no intermediate re-encode.
      // Embedded profiles (Adobe RGB, Display P3) are converted to sRGB here.
      const upright = sharp(src, { failOn: "truncated" }).rotate().toColourspace("srgb");
      const { data, info: raw } = await (cutout ? upright.ensureAlpha() : upright.removeAlpha()).raw().toBuffer({ resolveWithObject: true });
      let img = sharp(data, { raw: { width: raw.width, height: raw.height, channels: raw.channels } });
      if (a.crop) {
        const c = a.crop;
        if ([c.x, c.y, c.width, c.height].some((v) => v < 0 || v > 1) || c.x + c.width > 1.0001 || c.y + c.height > 1.0001) throw new Error("crop must be fractions inside the frame");
        const left = Math.round(c.x * raw.width), top = Math.round(c.y * raw.height);
        img = img.extract({ left, top, width: Math.min(Math.round(c.width * raw.width), raw.width - left), height: Math.min(Math.round(c.height * raw.height), raw.height - top) });
      }
      img = img.resize(MAX, MAX, { fit: "inside", withoutEnlargement: true });
      img = cutout ? img.png({ compressionLevel: 9 }) : img.flatten({ background: "#110c09" }).jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" });
      const { data: out, info } = await img.toBuffer({ resolveWithObject: true });
      const file = `${a.id}.${hash8(out)}.${ext}`;
      writeFileSync(join(outDir, file), out);
      clearOld(a.id, [file]);
      generated.assets[a.id] = { file, width: info.width, height: info.height, bytes: info.size, sourceSha256: rec.sha256, derivedAt: new Date().toISOString() };
      console.log(`● ${a.id}: ${file} ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
    } else if (a.kind === "video") {
      const trim = a.video?.trim ? ["-ss", String(a.video.trim.start), "-t", String(a.video.trim.duration)] : [];
      const scale = ["-vf", "scale='min(1920,iw)':-2", "-an", "-movflags", "+faststart"];
      const tmpMp4 = `${a.id}.tmp.mp4`, tmpWebm = `${a.id}.tmp.webm`;
      execFileSync("ffmpeg", ["-v", "error", "-y", ...trim, "-i", src, ...scale, "-c:v", "libx264", "-crf", "26", "-preset", "slow", "-pix_fmt", "yuv420p", join(outDir, tmpMp4)]);
      execFileSync("ffmpeg", ["-v", "error", "-y", ...trim, "-i", src, "-vf", "scale='min(1920,iw)':-2", "-an", "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", join(outDir, tmpWebm)]);
      const mp4 = `${a.id}.${hash8(readFileSync(join(outDir, tmpMp4)))}.mp4`;
      const webm = `${a.id}.${hash8(readFileSync(join(outDir, tmpWebm)))}.webm`;
      renameSync(join(outDir, tmpMp4), join(outDir, mp4));
      renameSync(join(outDir, tmpWebm), join(outDir, webm));
      clearOld(a.id, [mp4, webm]);
      const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", join(outDir, mp4)], { encoding: "utf8" }));
      const v = probe.streams.find((s) => s.codec_type === "video");
      generated.assets[a.id] = {
        file: mp4, webm, width: v.width, height: v.height,
        durationSeconds: Math.round(Number(probe.format.duration) * 10) / 10,
        bytes: statSync(join(outDir, mp4)).size, sourceSha256: rec.sha256, derivedAt: new Date().toISOString(),
      };
      console.log(`● ${a.id}: ${mp4} + ${webm} ${v.width}×${v.height} ${generated.assets[a.id].durationSeconds}s`);
    }
    done++;
  } catch (e) {
    console.error(`✕ ${a.id}: ${e.message}`);
    failed++;
  }
}

writeFileSync(generatedPath, JSON.stringify(generated, null, 2) + "\n");
console.log(`\n${done} written · ${missing} not in the manifest · ${failed} failed`);
if (failed) process.exitCode = 1;
