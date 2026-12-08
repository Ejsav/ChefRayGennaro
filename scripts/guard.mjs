#!/usr/bin/env node
// Identity and rights guard. This repository is Chef Ray Gennaro's site; it
// began as a copy of the ChefEric template, whose demo persona must never
// reappear. It is also public, so no photograph without cleared rights may
// be committed.
// Fails (exit 1) if any tracked text file matches a term below outside the
// files allowed to name it. Runs first in `npm run check` and in CI.
//   node scripts/guard.mjs
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const self = "scripts/guard.mjs";

// Files that may name Eric: he is the builder (lib/site.ts `builder`), and
// the docs record where the project came from.
const builderFiles = [/^lib\/site\.ts$/, /^CLAUDE\.md$/, /^README\.md$/, /^docs\//];
// The end-to-end identity assertions name exactly what they forbid.
const assertions = /^tests\/e2e\/pages\.spec\.ts$/;

const forbidden = [
  [/chef\s+eric|eric\s+jokl|\bjokl\b/i, "ChefEric persona or builder name outside the builder files", builderFiles],
  [/ericjokl\.com|eric-jokl\b/i, "ChefEric domain or Vercel project", builderFiles],
  [/\bEJ-[A-Z0-9]{2,}|["'`]EJ["'`]|["'`]ej:/, "ChefEric reference or storage prefix", [/^docs\//, /^CLAUDE\.md$/]],
  [/>\s*EJ\s*</, "ChefEric monogram", []],
  // The inherited favicon set E and J in separate runs (`E<tspan …>J`), which
  // the line above cannot see. It shipped once; this catches it and its kin.
  [/>\s*E\s*<tspan[^>]*>\s*J\s*</, "ChefEric monogram (split across a tspan)", []],
  [/your-site|website\s+sales|\$50\/mo/i, "ChefEric website sales funnel", [/^docs\//, /^CLAUDE\.md$/]],
  [/fictional persona|demo persona|live demo/i, "ChefEric demo wording", [/^docs\//, /^CLAUDE\.md$/, /^README\.md$/]],
];

const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter((f) => f && f !== self && f !== "package-lock.json");

const hits = [];
for (const file of files) {
  let text;
  try { text = readFileSync(file, "utf8"); } catch { continue; }
  if (text.includes("\u0000")) continue; // binary
  text.split("\n").forEach((line, i) => {
    for (const [re, why, allowed] of forbidden) {
      if (assertions.test(file) || allowed.some((a) => a.test(file))) continue;
      if (re.test(line)) hits.push(`${file}:${i + 1}  ${why}: ${line.trim().slice(0, 120)}`);
    }
  });
}

// This repository is public: a committed photograph is a published one. Every
// tracked file in public/media/ must belong to an asset whose rights are
// owned or licensed, or for which Eric has recorded a decision to publish it
// before the licence (`publishBeforeLicence`) (content/media.ts,
// content/media.generated.json).
const { assets } = await import(new URL("../content/media.ts", import.meta.url).href);
const derived = JSON.parse(readFileSync(new URL("../content/media.generated.json", import.meta.url), "utf8")).assets;
const fileOwner = new Map();
for (const a of assets) {
  const d = derived[a.id];
  for (const f of [a.file, d?.file, d?.webm].filter(Boolean)) fileOwner.set(f, a);
}
for (const file of files.filter((f) => f.startsWith("public/media/") && !f.endsWith(".gitkeep"))) {
  const name = file.slice("public/media/".length);
  const a = fileOwner.get(name);
  if (!a) hits.push(`${file}  photograph not registered in content/media.ts`);
  else if (a.rights !== "owned" && a.rights !== "licensed" && !a.publishBeforeLicence?.trim()) hits.push(`${file}  rights are "${a.rights}": derivatives stay out of this public repository until a licence is recorded`);
}

// The browser icon is Ray's own mark (app/icon.png, from his supplied logo).
// A text-monogram SVG icon is the inherited template's and may not return.
for (const file of files.filter((f) => /^app\/(icon|apple-icon)[^/]*\.svg$/.test(f))) {
  if (/<text\b/.test(readFileSync(file, "utf8"))) hits.push(`${file}  a lettered SVG icon: the favicon is Ray's logo (app/icon.png)`);
}

if (hits.length) {
  console.error(`Identity guard failed (${hits.length}):\n${hits.join("\n")}`);
  console.error("\nRemove the material above: no ChefEric persona, and no photograph without cleared rights.");
  process.exit(1);
}
console.log(`Identity guard holds (${files.length} files checked).`);
