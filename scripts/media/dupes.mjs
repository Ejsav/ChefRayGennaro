#!/usr/bin/env node
// Semantic duplication check (directive of 2026-12-08, §5).
//   npm run media:dupes            check every page plan; exit 1 on a violation
//   npm run media:dupes -- --write also write docs/media/DUPLICATION.md
//
// Reads the page plans and the classification in content/media-semantics.ts,
// and the slots and assets in content/media.ts. A placement is identified by
// its ORIGINAL photograph: a phone crop of the same original is the same
// picture, and frames of one subject (the same dish at another stage, the
// same moment from another angle) are the same subject.
//
// Rules, per page:
//   1. no original photograph twice;
//   2. no subject group twice, except inside a section marked `sequence`;
//   3. home page: at most one dominant photograph per dish family;
//   4. consecutive sections share no subject group (implied by 2) and, on the
//      home page, two single-image sections in a row do not come from one shoot;
//   5. every placed asset is classified, and classified as usable;
//   7. some slots must show a particular kind of subject (see `fits`);
//   6. a slot belongs to one section: no component or content file outside
//      its own section names it (the Chef in motion fallback once borrowed
//      the food section's slot, and the home page showed one photograph twice);
//   8. screenshot-derived photographs (collection "research-screens") never
//      fill a large-format slot: they are ~700 px wide and would be upscaled.
//
// Rules 1–5, 7 and 8 run twice: on the live placements (slot.asset), and on
// the proposed art direction (slot.proposed, else slot.asset), so a proposal
// that would repeat a photograph is caught before anyone approves it.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const write = process.argv.includes("--write");
const { assets, slots } = await import(join(root, "content/media.ts"));
const { semanticFor, pagePlans, shoots } = await import(join(root, "content/media-semantics.ts"));

const asset = new Map(assets.map((a) => [a.id, a]));
const slot = new Map(slots.map((s) => [s.id, s]));
const errors = [];
const rows = [];

// Slots rendered wider than a screenshot crop's own pixels.
const largeFormat = new Set(["hero", "hero-film", "chef-in-motion", "chef-in-motion-fallback", "food-pass", "portrait", "place-connecticut"]);
const scenarios = [
  { name: "live", pick: (s) => s.asset },
  { name: "proposed", pick: (s) => s.proposed ?? s.asset },
];

for (const scenario of scenarios) {
const tag = scenario.name === "live" ? "" : " [proposed]";
for (const plan of pagePlans) {
  const seenOriginal = new Map();
  const seenGroup = new Map();
  const seenFamily = new Map();
  let prev = null;
  for (const section of plan.sections) {
    const groupsHere = new Set();
    for (const id of section.slots) {
      const s = slot.get(id);
      if (!s) { errors.push(`${plan.page} › ${section.section}: slot "${id}" is not registered`); continue; }
      const chosen = scenario.pick(s);
      // A gated slot with only a proposal stays empty until it is approved.
      if (!chosen && s.proposed) continue;
      const a = asset.get(chosen);
      if (!a) { errors.push(`${plan.page} › ${section.section}${tag}: slot "${id}" has no asset`); continue; }
      const sem = semanticFor(a.source.filename);
      const where = `${plan.page} › ${section.section}${tag} (${id} → ${a.id})`;
      if (a.collection === "research-screens" && largeFormat.has(id)) errors.push(`${where}: a screenshot crop in a large-format slot`);
      rows.push({ scenario: scenario.name, page: plan.page, section: section.section, slot: id, asset: a.id, mobile: chosen === s.asset ? s.mobile : undefined, original: a.source.filename, sem, pending: !(a.approval === "approved" && ["owned", "licensed"].includes(a.rights)) });
      if (!sem) { errors.push(`${where}: not classified in content/media-semantics.ts`); continue; }
      if (sem.status !== "use" && !sem.status.startsWith("use ")) errors.push(`${where}: held back (${sem.status})`);
      const orig = semanticFor(a.source.filename) === sem ? (sem.code) : a.source.filename;
      if (seenOriginal.has(orig)) errors.push(`${where}: the same photograph (${sem.code}) is already shown in ${seenOriginal.get(orig)}`);
      seenOriginal.set(orig, section.section);
      if (seenGroup.has(sem.subjectGroup) && !(section.sequence && groupsHere.has(sem.subjectGroup))) {
        errors.push(`${where}: subject group "${sem.subjectGroup}" already shown in ${seenGroup.get(sem.subjectGroup)}`);
      }
      seenGroup.set(sem.subjectGroup, section.section);
      groupsHere.add(sem.subjectGroup);
      if (plan.page === "/" && sem.dishFamily) {
        if (seenFamily.has(sem.dishFamily)) errors.push(`${where}: dish family "${sem.dishFamily}" already shown in ${seenFamily.get(sem.dishFamily)}`);
        seenFamily.set(sem.dishFamily, section.section);
      }
    }
    if (plan.page === "/" && prev && prev.slots.length === 1 && section.slots.length === 1) {
      const sa = (sl) => { const x = slot.get(sl); return x && semanticFor(asset.get(scenario.pick(x))?.source.filename ?? "")?.shoot; };
      if (sa(prev.slots[0]) && sa(prev.slots[0]) === sa(section.slots[0])) errors.push(`/ › ${prev.section} → ${section.section}${tag}: consecutive single-image sections from one shoot (${sa(section.slots[0])})`);
    }
    prev = section;
  }
}

// Rule 7: what a slot must show (semantic placement, not just a free slot).
const fits = {
  "exp-occasion": (m) => !["classSep", "classJun"].includes(m.shoot) || "a cooking-class photograph presented as a celebration",
  "exp-kitchen-lessons": (m) => ["classSep", "classJun"].includes(m.shoot) || "Cooking With Ray must show a real class",
  "chef-in-motion-fallback": (m) => (["cooking", "teaching"].includes(m.stage) && !m.dishFamily) || "must show Ray himself at work, not a dish",
  "exp-private-table": (m) => m.subjectGroup !== "meatball-studio" || "the private table needs its own visual, not the studio meatball sequence",
};
for (const [id, test] of Object.entries(fits)) {
  const x = slot.get(id);
  const a = x && asset.get(scenario.pick(x));
  const m = a && semanticFor(a.source.filename);
  const r = m ? test(m) : "unclassified";
  if (r !== true) errors.push(`${id}${tag} → ${a?.id ?? "?"}: ${r}`);
}
}

// Rule 6: each slot is named in one source file only (the gallery's are
// generated, and content/media*.ts define them).
const sources = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|mjs)$/.test(f)) sources.push(p); } };
["app", "components", "content", "lib"].forEach((d) => walk(join(root, d)));
const named = new Map();
for (const file of sources) {
  const rel = relative(root, file);
  if (/^content\/media(-semantics)?\.ts$/.test(rel)) continue;
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/slot(?:=|:\s*)["']([a-z0-9-]+)["']|mediaVideo\(["']([a-z0-9-]+)["']\)|slotImage\(["']([a-z0-9-]+)["']\)/g)) {
    const id = m[1] ?? m[2] ?? m[3];
    if (!slot.has(id)) continue;
    named.set(id, [...new Set([...(named.get(id) ?? []), rel])]);
  }
}
// The share card reuses the portrait by design: it is an image file, not a page section.
const sharedByDesign = { portrait: ["app/opengraph-image.tsx"] };
for (const [id, files] of named) {
  const extra = files.filter((f) => !(sharedByDesign[id] ?? []).includes(f));
  if (extra.length > 1) errors.push(`slot "${id}" is named by ${extra.length} files (${extra.join(", ")}): a slot belongs to one section`);
}

if (write) {
  const out = ["# Semantic duplication report", "", "Generated by `npm run media:dupes -- --write` from `content/media-semantics.ts` (classification and page plans) and `content/media.ts` (slots and assets). The check runs in `npm run check` and fails the build on any violation.", "", "Rules: no original photograph twice on a page; no subject group twice on a page except inside a set marked as one subject (`sequence`); on the home page at most one photograph per dish family and no two single-image sections in a row from one shoot; every placed photograph classified as usable; every slot named by one section only; no screenshot crop in a large-format slot. The rules are applied to the live placements and again to the proposed art direction.", "", errors.length ? `## Violations (${errors.length})\n\n${errors.map((e) => `- ${e}`).join("\n")}\n` : "## Violations\n\nNone.\n"];
  for (const plan of pagePlans) {
    out.push(`## ${plan.page}`, "", "| Section | Slot | Asset | Original | Subject group | Dish family | Shoot |", "|---|---|---|---|---|---|---|");
    for (const r of rows.filter((r) => r.page === plan.page && r.scenario === "live")) {
      out.push(`| ${r.section} | \`${r.slot}\` | \`${r.asset}\`${r.mobile ? ` (+ phone \`${r.mobile}\`, same original)` : ""} | ${r.sem?.code ?? "?"} \`${r.original}\` | ${r.sem?.subjectGroup ?? "?"} | ${r.sem?.dishFamily ?? "—"} | ${r.sem ? `${shoots[r.sem.shoot].label}, ${shoots[r.sem.shoot].date}` : "?"} |`);
    }
    out.push("");
  }
  const changed = rows.filter((r) => r.scenario === "proposed" && !rows.some((l) => l.scenario === "live" && l.page === r.page && l.slot === r.slot && l.asset === r.asset));
  out.push("## Proposed art direction", "", "Placements that take over only when the proposed photograph is approved with its rights recorded (and, for a gated section, when Ray has confirmed what it states). Every one is checked against the rules above as if it were live.", "", "| Page | Section | Slot | Proposed asset | Original | Subject group | Approved |", "|---|---|---|---|---|---|---|");
  for (const r of changed) out.push(`| ${r.page} | ${r.section} | \`${r.slot}\` | \`${r.asset}\` | ${r.sem?.code ?? "?"} | ${r.sem?.subjectGroup ?? "?"} | ${r.pending ? "no" : "yes"} |`);
  out.push("");
  writeFileSync(join(root, "docs/media/DUPLICATION.md"), out.join("\n"));
  console.log("docs/media/DUPLICATION.md written");
}

if (errors.length) {
  console.error(`Semantic duplication: ${errors.length} violation(s)\n` + errors.map((e) => `  · ${e}`).join("\n"));
  process.exit(1);
}
const live = rows.filter((r) => r.scenario === "live").length;
console.log(`Semantic duplication: ${pagePlans.length} page plans, ${live} live placements (+ proposed scenario), no violations.`);
