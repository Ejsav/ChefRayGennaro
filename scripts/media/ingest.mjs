#!/usr/bin/env node
// Catalogue original photography and video without touching it.
//
//   npm run media:ingest -- "<dir>=<collection>" ["<dir>=<collection>" ...] [--out <dir>] [--register <csv>]
//
//   e.g. npm run media:ingest -- "$HOME/Ray/Paradyse Drop=paradyse-drop" \
//                                "$HOME/Ray/Jokl x Chef Ray x Paradyse=paradyse-shared"
//
// Originals are only ever read. Nothing is copied into the repository except
// the rights register (text). Everything else goes to the work folder
// (default ./media-work/, ignored by git):
//
//   manifest.json / manifest.csv  one row per file: collection, relative path,
//                                 original name, kind, format, size, width,
//                                 height (after EXIF orientation), orientation,
//                                 sha256, perceptual hash, duration (video),
//                                 status (ok | damaged | unsupported)
//   duplicates.csv                exact duplicates (same sha256) and near
//                                 duplicates (perceptual hash within 6 bits:
//                                 resized, re-exported or recompressed copies)
//   skipped.csv                   macOS metadata and other ignored files
//   sheets/<collection>-NN.jpg    contact sheets, 48 frames a page, labelled
//                                 with the catalogue number, name and size
//
// The rights register (default docs/media/RIGHTS_REGISTER.csv) gets one row
// per unique photograph (by sha256). Rows already there keep their credit,
// rights, approval and notes: re-running the ingest never overwrites a
// decision, it only adds what is new.
import { createHash } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : fallback;
};
const out = resolve(flag("--out", join(root, "media-work")));
const registerPath = resolve(flag("--register", join(root, "docs/media/RIGHTS_REGISTER.csv")));
const sources = args.map((a) => {
  const at = a.lastIndexOf("=");
  const dir = resolve(at > 0 ? a.slice(0, at) : a);
  const collection = at > 0 ? a.slice(at + 1) : basename(dir).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { dir, collection };
});

if (!sources.length) {
  console.error('Usage: npm run media:ingest -- "<dir>=<collection>" [...] [--out <dir>] [--register <csv>]');
  process.exit(2);
}
for (const s of sources) {
  if (!existsSync(s.dir) || !statSync(s.dir).isDirectory()) {
    console.error(`Not a folder: ${s.dir}`);
    process.exit(2);
  }
  if (s.dir.startsWith(root + "/") && !s.dir.startsWith(join(root, "media-work"))) {
    console.error(`Originals must live outside the repository: ${s.dir}`);
    process.exit(2);
  }
}

const IMAGE = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff", ".heic", ".heif", ".gif"]);
const VIDEO = new Set([".mp4", ".mov", ".m4v", ".webm", ".avi", ".mkv"]);
const SKIP_FILES = new Set([".ds_store", "thumbs.db", "desktop.ini", "icon\r", ".localized"]);
const SKIP_DIRS = new Set(["__macosx", ".appledouble", ".spotlight-v100", ".trashes", ".fseventsd", ".git"]);

/** Why a path is ignored, or null to keep it. */
function skipReason(name, isDir) {
  const lower = name.toLowerCase();
  if (isDir) return SKIP_DIRS.has(lower) ? "system folder" : null;
  if (name.startsWith("._")) return "macOS resource fork (AppleDouble)";
  if (SKIP_FILES.has(lower)) return "system file";
  return null;
}

function walk(dir, base, found, skipped) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);
    const rel = relative(base, abs);
    const why = skipReason(entry.name, entry.isDirectory());
    if (why) { skipped.push({ path: rel, reason: why }); continue; }
    if (entry.isDirectory()) walk(abs, base, found, skipped);
    else if (entry.isFile()) found.push({ abs, rel });
  }
}

const sha256 = (file) =>
  new Promise((ok, fail) => {
    const h = createHash("sha256");
    createReadStream(file).on("data", (d) => h.update(d)).on("end", () => ok(h.digest("hex"))).on("error", fail);
  });

/** 64-bit difference hash: robust to resizing, recompression and small edits. */
async function dHash(input) {
  const px = await sharp(input, { failOn: "none" }).rotate().grayscale().resize(9, 8, { fit: "fill" }).raw().toBuffer();
  let bits = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += px[y * 9 + x] > px[y * 9 + x + 1] ? "1" : "0";
  return BigInt("0b" + bits).toString(16).padStart(16, "0");
}
const hamming = (a, b) => {
  let x = BigInt("0x" + a) ^ BigInt("0x" + b);
  let n = 0;
  while (x) { n += Number(x & 1n); x >>= 1n; }
  return n;
};

const has = (cmd) => { try { execFileSync(cmd, ["-version"], { stdio: "ignore" }); return true; } catch { return false; } };
const ffprobe = has("ffprobe");
const ffmpeg = has("ffmpeg");

async function inspectImage(rec) {
  try {
    const meta = await sharp(rec.abs, { failOn: "none" }).metadata();
    const turned = meta.orientation && meta.orientation >= 5;
    rec.format = meta.format;
    rec.width = turned ? meta.height : meta.width;
    rec.height = turned ? meta.width : meta.height;
    rec.exifOrientation = meta.orientation ?? 1;
    rec.colorSpace = meta.space;
    rec.alpha = !!meta.hasAlpha;
    // A full decode at small size catches truncated and corrupt files.
    await sharp(rec.abs, { failOn: "truncated" }).rotate().resize(64).toBuffer();
    rec.phash = await dHash(rec.abs);
    rec.status = "ok";
  } catch (e) {
    const msg = String(e?.message ?? e);
    rec.status = /unsupported|no decoding plugin|heif/i.test(msg) ? "unsupported" : "damaged";
    rec.problem = msg.slice(0, 160);
  }
}

function inspectVideo(rec, thumbDir) {
  if (!ffprobe) { rec.status = "unsupported"; rec.problem = "ffprobe not installed"; return; }
  try {
    const info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", rec.abs], { encoding: "utf8" }));
    const v = info.streams.find((s) => s.codec_type === "video");
    if (!v) throw new Error("no video stream");
    const rot = Math.abs(Number(v.tags?.rotate ?? v.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? 0)) % 180 === 90;
    rec.format = info.format.format_name?.split(",")[0];
    rec.codec = v.codec_name;
    rec.width = rot ? v.height : v.width;
    rec.height = rot ? v.width : v.height;
    rec.durationSeconds = Math.round(Number(info.format.duration) * 10) / 10;
    const [num, den] = String(v.avg_frame_rate ?? "0/0").split("/").map(Number);
    rec.fps = num && den ? Math.round((num / den) * 100) / 100 : undefined;
    rec.audio = info.streams.some((s) => s.codec_type === "audio");
    rec.status = "ok";
    if (ffmpeg) {
      const frame = join(thumbDir, `${rec.sha256}.jpg`);
      if (!existsSync(frame)) execFileSync("ffmpeg", ["-v", "error", "-ss", String(Math.min(1, rec.durationSeconds / 2)), "-i", rec.abs, "-frames:v", "1", "-vf", "scale=640:-2", "-y", frame]);
      rec.frame = frame;
    }
  } catch (e) {
    rec.status = "damaged";
    rec.problem = String(e?.message ?? e).split("\n")[0].slice(0, 160);
  }
}

// ── Catalogue ─────────────────────────────────────────────────────────────
mkdirSync(join(out, "sheets"), { recursive: true });
mkdirSync(join(out, "frames"), { recursive: true });

const records = [];
const skipped = [];
for (const src of sources) {
  const found = [];
  const skip = [];
  walk(src.dir, src.dir, found, skip);
  skipped.push(...skip.map((s) => ({ collection: src.collection, ...s })));
  console.log(`${src.collection}: ${found.length} files, ${skip.length} ignored`);
  let n = 0;
  for (const f of found) {
    const ext = extname(f.abs).toLowerCase();
    const st = statSync(f.abs);
    const rec = {
      id: "",
      collection: src.collection,
      sourceRoot: src.dir,
      path: f.rel,
      filename: basename(f.abs),
      kind: IMAGE.has(ext) ? "image" : VIDEO.has(ext) ? "video" : "other",
      bytes: st.size,
      modified: st.mtime.toISOString(),
      sha256: await sha256(f.abs),
    };
    rec.abs = f.abs;
    if (rec.kind === "image") await inspectImage(rec);
    else if (rec.kind === "video") inspectVideo(rec, join(out, "frames"));
    else { rec.status = "unsupported"; rec.problem = `not a photograph or video (${ext || "no extension"})`; }
    if (rec.width && rec.height) rec.orientation = rec.width > rec.height ? "landscape" : rec.width < rec.height ? "portrait" : "square";
    records.push(rec);
    if (++n % 25 === 0) console.log(`  ${n}/${found.length}`);
  }
}

// Stable catalogue numbers: by collection, then path.
records.sort((a, b) => a.collection.localeCompare(b.collection) || a.path.localeCompare(b.path, undefined, { numeric: true }));
records.forEach((r, i) => (r.id = `M${String(i + 1).padStart(4, "0")}`));

// ── Duplicates ────────────────────────────────────────────────────────────
const groups = [];
const bySha = new Map();
for (const r of records) bySha.set(r.sha256, [...(bySha.get(r.sha256) ?? []), r]);
for (const [sha, list] of bySha) if (list.length > 1) groups.push({ type: "exact", key: sha.slice(0, 12), members: list });

// Near duplicates among distinct images: union-find over perceptual hashes.
const uniq = [...bySha.values()].map((l) => l[0]).filter((r) => r.kind === "image" && r.phash);
const parent = uniq.map((_, i) => i);
const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
for (let i = 0; i < uniq.length; i++)
  for (let j = i + 1; j < uniq.length; j++)
    if (hamming(uniq[i].phash, uniq[j].phash) <= 6) parent[find(i)] = find(j);
const clusters = new Map();
uniq.forEach((r, i) => clusters.set(find(i), [...(clusters.get(find(i)) ?? []), r]));
for (const list of clusters.values()) {
  if (list.length < 2) continue;
  const sizes = new Set(list.map((r) => `${r.width}x${r.height}`));
  groups.push({ type: sizes.size > 1 ? "near (resized)" : "near", key: list[0].phash, members: list });
}
for (const g of groups) {
  const best = [...g.members].sort((a, b) => b.width * b.height - a.width * a.height || b.bytes - a.bytes)[0];
  for (const m of g.members) {
    m.duplicateOf = m === best ? undefined : best.id;
    m.duplicateGroup = `${g.type}:${g.key}`;
  }
}

// ── Contact sheets ────────────────────────────────────────────────────────
const COLS = 6, PER = 48, CELL = 300, LABEL = 46, GAP = 12;
const esc = (s) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" })[c]);
const trim = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const sheets = [];
for (const col of [...new Set(records.map((r) => r.collection))]) {
  const items = records.filter((r) => r.collection === col && r.status === "ok" && (r.kind === "image" || r.frame));
  for (let p = 0; p * PER < items.length; p++) {
    const page = items.slice(p * PER, (p + 1) * PER);
    const rows = Math.ceil(page.length / COLS);
    const W = COLS * CELL + (COLS + 1) * GAP, H = rows * (CELL + LABEL) + (rows + 1) * GAP + 60;
    const tiles = await Promise.all(
      page.map(async (r, i) => {
        const x = GAP + (i % COLS) * (CELL + GAP), y = 60 + GAP + Math.floor(i / COLS) * (CELL + LABEL + GAP);
        const img = await sharp(r.kind === "image" ? r.abs : r.frame, { failOn: "none" }).rotate().resize(CELL, CELL, { fit: "inside" }).jpeg({ quality: 78 }).toBuffer({ resolveWithObject: true });
        const dx = x + Math.round((CELL - img.info.width) / 2), dy = y + Math.round((CELL - img.info.height) / 2);
        const tag = r.kind === "video" ? ` · video ${r.durationSeconds}s` : "";
        const dup = r.duplicateOf ? ` · dup of ${r.duplicateOf}` : "";
        const label = Buffer.from(
          `<svg width="${CELL}" height="${LABEL}" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Helvetica,Arial,sans-serif;fill:#ede5d6}</style>` +
            `<text x="0" y="17" font-size="15" font-weight="bold">${esc(r.id)}<tspan dx="10" font-weight="normal" fill="#be9c68">${esc(`${r.width}×${r.height}${tag}${dup}`)}</tspan></text>` +
            `<text x="0" y="37" font-size="13" fill="#a89b8c">${esc(trim(r.filename, 40))}</text></svg>`,
        );
        return [{ input: img.data, left: dx, top: dy }, { input: label, left: x, top: y + CELL + 4 }];
      }),
    );
    const head = Buffer.from(`<svg width="${W}" height="60" xmlns="http://www.w3.org/2000/svg"><text x="${GAP}" y="40" font-size="24" font-family="Helvetica,Arial,sans-serif" fill="#ede5d6">${esc(col)} · sheet ${p + 1} of ${Math.ceil(items.length / PER)} · ${page[0].id}–${page.at(-1).id}</text></svg>`);
    const file = join(out, "sheets", `${col}-${String(p + 1).padStart(2, "0")}.jpg`);
    await sharp({ create: { width: W, height: H, channels: 3, background: "#110c09" } }).composite([{ input: head, left: 0, top: 0 }, ...tiles.flat()]).jpeg({ quality: 82 }).toFile(file);
    sheets.push(file);
  }
}

// ── Write ─────────────────────────────────────────────────────────────────
const csv = (rows, cols) => [cols.join(","), ...rows.map((r) => cols.map((c) => { const v = r[c] ?? ""; return /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v; }).join(","))].join("\n") + "\n";
const COLUMNS = ["id", "collection", "path", "filename", "kind", "status", "format", "codec", "width", "height", "orientation", "exifOrientation", "alpha", "bytes", "durationSeconds", "fps", "audio", "sha256", "phash", "duplicateGroup", "duplicateOf", "modified", "problem"];
const clean = records.map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== "abs" && k !== "frame")));
writeFileSync(join(out, "manifest.json"), JSON.stringify({ generatedAt: new Date().toISOString(), sources, records: clean }, null, 2));
writeFileSync(join(out, "manifest.csv"), csv(clean, COLUMNS));
writeFileSync(join(out, "duplicates.csv"), csv(groups.flatMap((g) => g.members.map((m) => ({ group: `${g.type}:${g.key}`, type: g.type, keep: m.duplicateOf ? "" : "yes", ...m }))), ["group", "type", "keep", "id", "collection", "path", "width", "height", "bytes", "sha256"]));
writeFileSync(join(out, "skipped.csv"), csv(skipped, ["collection", "path", "reason"]));

// Rights register: one row per unique photograph or video; decisions preserved.
const REG = ["sha256", "id", "collection", "path", "filename", "kind", "width", "height", "credit", "rights", "approval", "approvedBy", "usage", "notes"];
const parseCsv = (text) => {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
};
const previous = existsSync(registerPath) ? parseCsv(readFileSync(registerPath, "utf8")) : [];
const keep = new Map(previous.map((r) => [r.sha256, r]));
const register = [...bySha.values()].map((list) => {
  const r = list.find((m) => !m.duplicateOf) ?? list[0];
  const old = keep.get(r.sha256) ?? {};
  return { ...r, credit: old.credit ?? "", rights: old.rights || "unknown", approval: old.approval || "pending", approvedBy: old.approvedBy ?? "", usage: old.usage ?? "", notes: old.notes ?? "" };
}).filter((r) => r.kind !== "other");
// Rows for files no longer present are kept, so no decision is ever lost.
for (const old of previous) if (!bySha.has(old.sha256)) register.push({ ...old, notes: old.notes || "not found in the latest ingest" });
mkdirSync(resolve(registerPath, ".."), { recursive: true });
writeFileSync(registerPath, csv(register, REG));

const count = (k, v) => records.filter((r) => r[k] === v).length;
console.log(`
Catalogued ${records.length} files (${count("kind", "image")} photographs, ${count("kind", "video")} videos, ${count("kind", "other")} other); ignored ${skipped.length}.
  damaged ${count("status", "damaged")} · unsupported ${count("status", "unsupported")}
  ${bySha.size} unique by content · ${groups.filter((g) => g.type === "exact").length} exact-duplicate groups · ${groups.filter((g) => g.type !== "exact").length} near-duplicate groups
  ${sheets.length} contact sheets

Work folder:     ${out}
Rights register: ${relative(root, registerPath)}`);
