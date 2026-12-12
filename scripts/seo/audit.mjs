#!/usr/bin/env node
// The discovery audit: checks what search engines and answer engines actually
// receive, over plain HTTP, the way a crawler does (no JavaScript).
//
//   npm run seo:audit                                   production
//   npm run seo:audit -- --base http://localhost:3000   a local build (`npm start`)
//        --origin <url>  the canonical origin the pages should name (default:
//                        production; for a local build, the build's site.url)
//        --json <file>   also write the full inventory as JSON
//
// Exit 1 on any critical failure (a page that cannot be indexed, a wrong
// canonical, a broken sitemap, a crawler shut out by robots.txt, invalid
// JSON-LD, a staging host leaking into public data, a broken internal link).
// Advisories (lengths, thin pages, missing alt text) are reported, not fatal.
//
// A request that sends a crawler's user-agent string from here proves only that
// nothing blocks that string; it does not prove the real crawler, arriving from
// its own network, gets through. Firewall decisions are visible only in Vercel.
import { writeFileSync } from "node:fs";

const arg = (name, dflt) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : dflt; };
const PRODUCTION = "https://www.chefraygennaro.com";
const base = (arg("base", PRODUCTION)).replace(/\/$/, "");
const origin = (arg("origin", base === PRODUCTION ? PRODUCTION : "http://localhost:3000")).replace(/\/$/, "");
const jsonOut = arg("json");

const critical = [], advisory = [];
const fail = (where, msg) => critical.push(`${where}: ${msg}`);
const warn = (where, msg) => advisory.push(`${where}: ${msg}`);
const toBase = (u) => (u.startsWith(origin) ? base + u.slice(origin.length) : u.startsWith(PRODUCTION) ? base + u.slice(PRODUCTION.length) : u);
// Hosts that must never appear in public data (the audited origin itself is fine).
const STAGING_RE = /https?:\/\/(localhost|127\.0\.0\.1|[a-z0-9-]+\.vercel\.app|(www\.)?chefraysgourmet\.com)/g;
const STAGING = { test: (s) => [...String(s).matchAll(STAGING_RE)].some((m) => !origin.startsWith(m[0])) };

async function get(url, init = {}) {
  for (let i = 0; i < 3; i++) {
    try { return await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (compatible; chefraygennaro-seo-audit/1.0)" }, ...init }); }
    catch (e) { if (i === 2) throw e; await new Promise((r) => setTimeout(r, 1000 * (i + 1))); }
  }
}

// ── robots.txt ───────────────────────────────────────────────────────────────
function parseRobots(text) {
  const groups = []; let cur = null, lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim(); if (!line) continue;
    const [k, ...rest] = line.split(":"); const key = k.trim().toLowerCase(); const val = rest.join(":").trim();
    if (key === "user-agent") { if (!lastWasAgent) groups.push((cur = { agents: [], rules: [] })); cur.agents.push(val.toLowerCase()); lastWasAgent = true; continue; }
    lastWasAgent = false;
    if ((key === "allow" || key === "disallow") && cur) cur.rules.push({ allow: key === "allow", path: val });
  }
  return groups;
}
function allowed(groups, agent, path) {
  const a = agent.toLowerCase();
  const group = groups.find((g) => g.agents.some((x) => x !== "*" && a.includes(x))) ?? groups.find((g) => g.agents.includes("*"));
  if (!group) return true;
  let best = null;
  for (const r of group.rules) {
    if (!r.path) continue;
    const re = new RegExp("^" + r.path.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (re.test(path) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r;
  }
  return !best || best.allow;
}
const CRAWLERS = ["Googlebot", "Googlebot-Image", "Bingbot", "Applebot", "DuckDuckBot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

// ── run ──────────────────────────────────────────────────────────────────────
const robotsRes = await get(`${base}/robots.txt`);
const robotsText = robotsRes.ok ? await robotsRes.text() : "";
if (!robotsRes.ok) fail("robots.txt", `HTTP ${robotsRes.status}`);
const groups = parseRobots(robotsText);
const sitemapDecl = [...robotsText.matchAll(/^sitemap:\s*(\S+)/gim)].map((m) => m[1]);
if (!sitemapDecl.includes(`${origin}/sitemap.xml`)) fail("robots.txt", `does not declare ${origin}/sitemap.xml (found: ${sitemapDecl.join(", ") || "none"})`);

const smRes = await get(`${base}/sitemap.xml`);
const sm = smRes.ok ? await smRes.text() : "";
if (!smRes.ok) fail("sitemap.xml", `HTTP ${smRes.status}`);
if (!/^<\?xml[^>]*\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/.test(sm.trim())) fail("sitemap.xml", "not a sitemaps.org urlset");
const entries = [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({ loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1], lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] }));
if (!entries.length) fail("sitemap.xml", "lists no URLs");
const today = new Date().toISOString().slice(0, 10);
const seen = new Set();
for (const e of entries) {
  if (!e.loc?.startsWith(`${origin}`)) fail("sitemap.xml", `URL outside the canonical origin: ${e.loc}`);
  if (seen.has(e.loc)) fail("sitemap.xml", `duplicate ${e.loc}`); seen.add(e.loc);
  if (!e.lastmod || !/^\d{4}-\d{2}-\d{2}/.test(e.lastmod) || e.lastmod.slice(0, 10) > today) fail("sitemap.xml", `missing or future lastmod for ${e.loc}: ${e.lastmod}`);
  const path = new URL(e.loc).pathname;
  for (const c of CRAWLERS) if (!allowed(groups, c, path)) fail("robots.txt", `${c} may not crawl ${path}`);
}
if (new Set(entries.map((e) => e.lastmod)).size === 1 && entries.length > 3 && /T\d/.test(entries[0].lastmod ?? "")) warn("sitemap.xml", "every lastmod is the same timestamp (build time?)");

const pages = [], titles = new Map(), descs = new Map(), internal = new Set();
const attr = (h, re) => (h.match(re) || [])[1];
for (const e of entries) {
  const where = new URL(e.loc).pathname;
  const res = await get(toBase(e.loc));
  const html = await res.text();
  const row = { path: where, status: res.status, xRobots: res.headers.get("x-robots-tag") };
  pages.push(row);
  if (res.status !== 200) { fail(where, `HTTP ${res.status}${res.headers.get("location") ? ` → ${res.headers.get("location")}` : ""}`); continue; }
  if (/noindex|none/i.test(row.xRobots ?? "")) fail(where, `X-Robots-Tag: ${row.xRobots}`);
  row.robots = attr(html, /<meta name="robots" content="([^"]*)"/);
  if (/noindex|none|nosnippet/i.test(row.robots ?? "")) fail(where, `meta robots "${row.robots}"`);
  row.canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const bare = (u) => (u ?? "").replace(/\/$/, "");
  if (bare(row.canonical) !== bare(e.loc)) fail(where, `canonical ${row.canonical} ≠ sitemap URL ${e.loc}`);
  // Lengths are what a results page shows, so entities count as one character.
  const decoded = (v) => v?.replace(/&(amp|lt|gt|quot|#x27|#39);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'", "#39": "'" })[e]);
  row.title = decoded(attr(html, /<title>([^<]*)<\/title>/));
  row.description = decoded(attr(html, /<meta name="description" content="([^"]*)"/));
  if (!row.title) fail(where, "no <title>"); else { titles.set(row.title, [...(titles.get(row.title) ?? []), where]); if (row.title.length > 70) warn(where, `title ${row.title.length} characters (may be shortened in results)`); }
  if (!row.description) fail(where, "no meta description"); else { descs.set(row.description, [...(descs.get(row.description) ?? []), where]); if (row.description.length < 70 || row.description.length > 170) warn(where, `description ${row.description.length} characters`); }
  row.h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (row.h1 !== 1) fail(where, `${row.h1} <h1> elements`);
  if (!/<html[^>]* lang="en/.test(html)) fail(where, "no lang attribute");
  row.ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  if (!row.ogImage) warn(where, "no og:image");
  row.jsonld = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); row.jsonld.push(...(j["@graph"] ?? [j]).map((n) => n["@type"])); if (STAGING.test(m[1])) fail(where, "JSON-LD names a non-official host"); }
    catch { fail(where, "invalid JSON-LD"); }
  }
  if (STAGING.test(row.canonical ?? "") || STAGING.test(attr(html, /<meta property="og:url" content="([^"]*)"/) ?? "")) fail(where, "canonical or og:url names a non-official host");
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  row.words = text.split(" ").length;
  if (row.words < 250) warn(where, `${row.words} words of server-rendered text`);
  const noAlt = [...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/g)].length;
  if (noAlt) warn(where, `${noAlt} <img> without alt`);
  for (const m of html.matchAll(/href="(\/[^"#]*)/g)) if (!/^\/(_next|_vercel)\//.test(m[1])) internal.add(m[1].replace(/&amp;/g, "&"));
}
for (const [t, ps] of titles) if (ps.length > 1) fail("titles", `"${t}" on ${ps.join(", ")}`);
for (const [, ps] of descs) if (ps.length > 1) warn("descriptions", `shared by ${ps.join(", ")}`);

// Internal links resolve (a redirect counts as a finding: link to the final address).
for (const href of [...internal].sort()) {
  const res = await get(`${base}${href}`, { method: "GET" });
  if (res.status >= 400) fail("internal link", `${href} → HTTP ${res.status}`);
  else if (res.status >= 300) warn("internal link", `${href} redirects to ${res.headers.get("location")}`);
}

// Missing pages are real 404s, not soft 404s.
const nf = await get(`${base}/this-page-does-not-exist-${Date.now()}`);
if (nf.status !== 404) fail("404", `a missing page answers HTTP ${nf.status}`);

// llms.txt: present and pointing only at live pages on the official origin.
const llms = await get(`${base}/llms.txt`);
if (llms.status !== 200) warn("llms.txt", `HTTP ${llms.status}`);
else {
  const links = [...(await llms.text()).matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1].split("#")[0]);
  for (const l of new Set(links)) {
    // llms.txt always names the production origin (lib/llms.ts), even in a local build.
    if (!l.startsWith(origin) && !l.startsWith(PRODUCTION)) { fail("llms.txt", `link outside the official origin: ${l}`); continue; }
    const r = await get(toBase(l)); if (r.status !== 200) fail("llms.txt", `${l} → HTTP ${r.status}`);
  }
}

// ── report ───────────────────────────────────────────────────────────────────
console.log(`Discovery audit of ${base} (canonical origin ${origin})`);
console.log(`${entries.length} sitemap URLs, ${internal.size} internal link targets, ${CRAWLERS.length} crawler tokens checked against robots.txt.`);
for (const p of pages) console.log(`  ${p.status} ${p.path}  ${p.words ?? "-"} words  [${(p.jsonld ?? []).join(", ")}]`);
if (advisory.length) { console.log(`\nAdvisories (${advisory.length}):`); for (const a of advisory) console.log(`  · ${a}`); }
if (critical.length) { console.log(`\nCRITICAL (${critical.length}):`); for (const c of critical) console.log(`  ✗ ${c}`); }
else console.log("\nNo critical findings.");
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ base, origin, checkedAt: new Date().toISOString(), pages, critical, advisory }, null, 2));
process.exit(critical.length ? 1 : 0);
