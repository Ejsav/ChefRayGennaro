#!/usr/bin/env node
// IndexNow (indexnow.org): tells participating search engines (Bing, Yandex,
// Seznam, Naver and others; not Google) that specific URLs changed, so they
// recrawl them sooner. It changes nothing about ranking or indexing decisions.
//
//   node scripts/seo/indexnow.mjs --changed <base-sha> <head-sha>   URLs whose route
//        `updated` date (lib/routes.ts) differs between two commits, or that are new
//   node scripts/seo/indexnow.mjs --urls https://www.chefraygennaro.com/a,...
//   node scripts/seo/indexnow.mjs --all       every URL in the live sitemap (once,
//        for a new site or after a domain change; never routinely)
//   add --dry-run to print what would be sent.
//
// Only URLs on the official host that answer 200 right now are sent. The key is
// public by design: it is served at /<key>.txt to prove the host is ours.
// .github/workflows/indexnow.yml runs --changed after each production deploy.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const ORIGIN = "https://www.chefraygennaro.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const root = resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const dry = args.includes("--dry-run");

const keys = readdirSync(resolve(root, "public")).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keys.length !== 1) throw new Error(`Expected exactly one IndexNow key file in public/, found ${keys.length}.`);
const key = keys[0].replace(/\.txt$/, "");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function fetchRetry(url, init = {}, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) });
      if (res.status < 500 && res.status !== 429) return res;
      if (i >= tries) return res;
    } catch (e) {
      if (i >= tries) throw e;
    }
    await sleep(1000 * 2 ** i);
  }
}

async function sitemapUrls() {
  const xml = await (await fetchRetry(`${ORIGIN}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

/** path → updated, from lib/routes.ts at a commit ("" when the file did not exist). */
function routeDates(sha) {
  let text = "";
  try { text = execFileSync("git", ["show", `${sha}:lib/routes.ts`], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch {}
  return new Map([...text.matchAll(/\{ path: "([^"]+)", updated: "(\d{4}-\d{2}-\d{2})"/g)].map((m) => [m[1], m[2]]));
}

async function changedUrls(base, head) {
  const before = routeDates(base), after = routeDates(head);
  if (!after.size) throw new Error(`lib/routes.ts not found at ${head}`);
  const paths = [...after].filter(([p, d]) => before.get(p) !== d).map(([p]) => p);
  const live = paths.some((p) => p.includes("[")) ? await sitemapUrls() : [];
  return paths.flatMap((p) =>
    p.includes("[") ? live.filter((u) => new RegExp(`^${ORIGIN}${p.replace(/\[[^\]]+\]/g, "[^/]+")}$`).test(u)) : [`${ORIGIN}${p === "/" ? "" : p}`],
  );
}

let urls;
if (args.includes("--changed")) {
  const i = args.indexOf("--changed");
  urls = await changedUrls(args[i + 1], args[i + 2]);
} else if (args.includes("--urls")) {
  urls = args[args.indexOf("--urls") + 1].split(",").map((u) => u.trim());
} else if (args.includes("--all")) {
  urls = await sitemapUrls();
} else {
  console.error("Give --changed <base> <head>, --urls <list> or --all.");
  process.exit(2);
}

urls = [...new Set(urls.filter((u) => u === ORIGIN || u.startsWith(`${ORIGIN}/`)))];
if (!urls.length) {
  console.log("No changed URLs: nothing to submit.");
  process.exit(0);
}

// Prove the key is live, then keep only URLs that answer 200 now.
const keyRes = await fetchRetry(`${ORIGIN}/${key}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== key) throw new Error(`The key file ${ORIGIN}/${key}.txt is not served; deploy it first.`);
const ok = [];
for (const u of urls) {
  const r = await fetchRetry(u, { method: "HEAD", redirect: "manual" });
  if (r.status === 200) ok.push(u);
  else console.log(`skipped (HTTP ${r.status}): ${u}`);
}
if (!ok.length) process.exit(0);

console.log(`${dry ? "Would submit" : "Submitting"} ${ok.length} URL(s):\n${ok.join("\n")}`);
if (dry) process.exit(0);

for (let i = 0; i < ok.length; i += 10000) {
  const res = await fetchRetry(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(ORIGIN).host, key, keyLocation: `${ORIGIN}/${key}.txt`, urlList: ok.slice(i, i + 10000) }),
  });
  // 200 and 202 both mean received; neither means crawled or indexed.
  console.log(`IndexNow answered HTTP ${res.status}${res.ok ? " (received)" : `: ${(await res.text()).slice(0, 300)}`}`);
  if (!res.ok) process.exit(1);
}
