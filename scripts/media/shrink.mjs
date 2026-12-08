#!/usr/bin/env node
// Make small, upload-friendly copies of original photographs, so a whole
// shoot can be shared through Google Drive (whose connector refuses files
// over 10 MB) without moving gigabytes. Originals are only read.
//
//   npm run media:shrink -- "<originals folder>" "<output folder>" [--edge 3000] [--skip Nash]
//
// Each copy keeps its original file name (so content/media.ts can still name
// the source), is turned upright, converted to sRGB, stripped of camera
// metadata (GPS, serials) and resized so its long edge is at most --edge
// pixels (default 3000: plenty for the site, whose masters are 2400 px).
// macOS metadata files (._*, .DS_Store, __MACOSX) are skipped. Any copy that
// would still exceed 9.5 MB is re-encoded at lower quality until it fits.
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : fallback;
};
const edge = Number(flag("--edge", "3000"));
const skip = flag("--skip", "");
const [src, out] = args.map((p) => resolve(p));
if (!src || !out) {
  console.error('Usage: npm run media:shrink -- "<originals folder>" "<output folder>" [--edge 3000] [--skip Nash]');
  process.exit(2);
}

const LIMIT = 9.5 * 1024 * 1024;
const IMAGE = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff", ".heic", ".heif", ".webp"]);
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith("._") || e.name === ".DS_Store" || e.name === "__MACOSX") continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (IMAGE.has(extname(e.name).toLowerCase()) && !(skip && e.name.includes(skip))) files.push(p);
  }
})(src);

mkdirSync(out, { recursive: true });
let inBytes = 0, outBytes = 0, failed = 0;
for (const [i, file] of files.entries()) {
  const rel = relative(src, file);
  const target = join(out, rel).replace(/\.(png|tiff?|heic|heif|webp)$/i, ".jpg");
  mkdirSync(resolve(target, ".."), { recursive: true });
  try {
    const base = sharp(file, { failOn: "truncated" }).rotate().resize(edge, edge, { fit: "inside", withoutEnlargement: true }).toColourspace("srgb").flatten({ background: "#ffffff" });
    let quality = 88, buf;
    do {
      buf = await base.clone().jpeg({ quality, mozjpeg: true }).toBuffer();
      quality -= 8;
    } while (buf.length > LIMIT && quality > 40);
    writeFileSync(target, buf);
    inBytes += statSync(file).size;
    outBytes += buf.length;
    console.log(`${String(i + 1).padStart(4)}/${files.length}  ${(buf.length / 1048576).toFixed(1).padStart(4)} MB  ${rel}`);
  } catch (e) {
    failed++;
    console.error(`  ✕ ${rel}: ${String(e.message).slice(0, 120)}`);
  }
}
const size = (b) => (b >= 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${(b / 1e6).toFixed(1)} MB`);
console.log(`\n${files.length - failed} copies: ${size(inBytes)} → ${size(outBytes)}${failed ? ` · ${failed} failed` : ""}\nOutput: ${out}`);
