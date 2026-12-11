#!/usr/bin/env node
// Keeps the sitemap's lastmod honest. For each route in lib/routes.ts, finds
// the date of the latest commit that touched one of its `sources` and compares
// it with the recorded `updated` date.
//   npm run seo:lastmod            report drift (exit 1 if any route is stale)
//   npm run seo:lastmod -- --write rewrite the dates in lib/routes.ts
// Run it after a content change is committed. A commit that only refactors
// code still counts as a change here; correct such a date by hand if it matters.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const file = resolve(root, "lib/routes.ts");
let text = readFileSync(file, "utf8");

// Named source lists (const home = [...]) referenced by routes.
const named = Object.fromEntries([...text.matchAll(/^const (\w+) = (\[(?:\s*"[^"]*",?)*\s*\]);$/gm)].map(([, n, list]) => [n, JSON.parse(list)]));
const routeRe = /\{ path: "([^"]+)", updated: "(\d{4}-\d{2}-\d{2})", sources: (\w+|\[(?:\s*"[^"]*",?)*\s*\]) \}/g;

const lastChange = (sources) => {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...sources], { cwd: root, encoding: "utf8" }).trim() || null;
  } catch {
    return null;
  }
};

const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: root, encoding: "utf8" }).trim() === "true";
if (shallow) {
  console.log("Shallow clone: commit dates are incomplete, so lastmod cannot be checked here.");
  process.exit(0);
}

let stale = 0;
text = text.replace(routeRe, (whole, path, updated, src) => {
  const sources = src.startsWith("[") ? JSON.parse(src) : named[src];
  if (!sources) throw new Error(`lib/routes.ts: unknown source list ${src} for ${path}`);
  const actual = lastChange(sources);
  if (!actual) {
    console.log(`?  ${path}: no commit touches its sources`);
    return whole;
  }
  if (actual === updated) {
    console.log(`ok ${path}: ${updated}`);
    return whole;
  }
  stale++;
  console.log(`${actual > updated ? "!! " : "~  "}${path}: recorded ${updated}, sources last changed ${actual}`);
  return whole.replace(`updated: "${updated}"`, `updated: "${actual}"`);
});

if (process.argv.includes("--write")) {
  writeFileSync(file, text);
  console.log(stale ? `Updated ${stale} date(s) in lib/routes.ts.` : "lib/routes.ts is current.");
} else if (stale) {
  console.log(`${stale} route(s) differ. Review, then run with --write.`);
  process.exit(1);
}
