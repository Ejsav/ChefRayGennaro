#!/usr/bin/env node
// Which slots have a photograph, and whether each may go live.
//   npm run media                 status of every slot
//   npm run media -- --launch     exit 1 if launch would show an asset that is
//                                 not approved with rights cleared, or if a
//                                 priority-1 slot is still empty
// Reads content/media.ts, content/media.generated.json and public/media/.
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const launch = process.argv.includes("--launch");
const { assets, slots } = await import(join(root, "content/media.ts"));
const derived = JSON.parse(readFileSync(join(root, "content/media.generated.json"), "utf8")).assets;
const byId = new Map(assets.map((a) => [a.id, a]));

const cleared = (a) => a.approval === "approved" && (a.rights === "owned" || a.rights === "licensed");
const present = (a) => { const f = derived[a.id]?.file ?? a.file; return f && existsSync(join(root, "public/media", f)); };

const problems = [];
let filled = 0;
for (const s of slots) {
  const ids = [s.asset, s.mobile, s.fallback].filter(Boolean);
  const list = ids.map((id) => byId.get(id));
  if (list.some((a) => !a)) problems.push(`${s.id}: points at an asset that is not registered (${ids.join(", ")})`);
  const live = list.filter((a) => a && present(a));
  if (live.length) filled++;
  const state = !ids.length ? "— empty" : list.map((a) => a ? `${a.id} [${present(a) ? "file" : "no file"} · ${a.rights} · ${a.approval}]` : "?").join("  +  phone ");
  console.log(`${live.length ? "●" : "○"} P${s.priority} ${s.id.padEnd(26)} ${state}`);
  for (const a of live) if (!cleared(a)) problems.push(`${s.id}: ${a.id} is ${a.approval} with rights ${a.rights}; it shows in preview but not after launch${a.publishBeforeLicence ? " (committed before its licence by Eric's decision)" : ""}`);
  if (s.priority === 1 && !live.length) problems.push(`${s.id}: priority-1 slot is empty`);
}
const unused = assets.filter((a) => !slots.some((s) => s.asset === a.id || s.mobile === a.id || s.fallback === a.id) && !assets.some((b) => b.video?.poster === a.id));
console.log(`\n${filled}/${slots.length} slots have a file. ${assets.length} assets registered${unused.length ? `, ${unused.length} not placed (${unused.map((a) => a.id).join(", ")})` : ""}.`);
if (problems.length) console.log(`\nBefore launch:\n  · ${problems.join("\n  · ")}`);
if (launch && problems.length) process.exit(1);
