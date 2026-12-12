#!/usr/bin/env node
// The Search Console report: what Google measured for chefraygennaro.com.
//
//   npm run seo:gsc                          last 28 complete days vs the 28 before
//   npm run seo:gsc -- --days 90             a longer window
//        --inspect          also run URL Inspection on every sitemap URL
//        --out <file>       write the full report as JSON
//        --write-keywords   add measured gsc_* columns to docs/discovery/keywords.csv
//                           (monthly_volume is never touched: impressions are not volume)
//
// Credentials (read-only scope; nothing in Search Console is changed):
//   GSC_SERVICE_ACCOUNT_JSON  the service account's JSON key, as a string, or
//   GOOGLE_APPLICATION_CREDENTIALS  a path to that key file
//   GSC_PROPERTY              "sc-domain:chefraygennaro.com" (a domain property, the
//                             default) or "https://www.chefraygennaro.com/" (URL prefix)
// The service account's email must be added as a user of the property. Setup:
// docs/discovery/GROWTH.md §5. Without credentials the script says so and exits 0,
// so the weekly workflow stays green until Search Console is connected.
import { createSign } from "node:crypto";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { byCluster, inspectionFlags, mapQuery, parseCsv, renderMarkdown, strikingDistance, toCsv, totals, unclickedPageOne, windows } from "./gsc-lib.mjs";

const arg = (name, dflt) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : dflt; };
const flag = (name) => process.argv.includes(`--${name}`);
const SITE = "https://www.chefraygennaro.com";
const KEYWORDS = "docs/discovery/keywords.csv";
const property = process.env.GSC_PROPERTY || "sc-domain:chefraygennaro.com";
const days = Number(arg("days", "28"));
const inGithub = !!process.env.GITHUB_ACTIONS;

function credentials() {
  if (process.env.GSC_SERVICE_ACCOUNT_JSON) return JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON);
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) return JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, "utf8"));
  return null;
}

async function accessToken(sa) {
  const aud = sa.token_uri || "https://oauth2.googleapis.com/token";
  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${enc({ alg: "RS256", typ: "JWT" })}.${enc({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud, iat: now, exp: now + 3600 })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(sa.private_key).toString("base64url");
  const res = await fetch(aud, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`token: ${res.status} ${body.error_description ?? body.error ?? ""}`);
  return body.access_token;
}

async function call(token, url, body) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: { authorization: `Bearer ${token}`, ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30000),
    });
    if (res.ok) return res.json();
    const text = await res.text();
    if ((res.status === 429 || res.status >= 500) && i < 3) { await new Promise((r) => setTimeout(r, 2000 * (i + 1))); continue; }
    throw new Error(`${res.status} ${url}: ${text.slice(0, 300)}`);
  }
}

const enc = encodeURIComponent(property);
const analytics = async (token, window, dimensions) => {
  const rows = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await call(token, `https://www.googleapis.com/webmasters/v3/sites/${enc}/searchAnalytics/query`, { ...window, dimensions, type: "web", rowLimit: 25000, startRow });
    rows.push(...(r.rows ?? []));
    if (!r.rows || r.rows.length < 25000) return rows;
  }
};

async function sitemapUrls() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(20000) })).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function writeKeywords(queryRows, window) {
  const text = readFileSync(KEYWORDS, "utf8");
  const records = parseCsv(text);
  const columns = text.split(/\r?\n/, 1)[0].split(",");
  for (const c of ["gsc_clicks", "gsc_impressions", "gsc_position", "gsc_window"]) if (!columns.includes(c)) columns.push(c);
  const agg = new Map();
  for (const r of queryRows) {
    const m = mapQuery(r.keys[0], records);
    if (!m.keyword) continue;
    const a = agg.get(m.keyword) ?? [];
    a.push(r);
    agg.set(m.keyword, a);
  }
  for (const rec of records) {
    const rows = agg.get(rec.query) ?? [];
    const t = totals(rows);
    rec.gsc_clicks = String(t.clicks);
    rec.gsc_impressions = String(t.impressions);
    rec.gsc_position = t.position == null ? "" : t.position.toFixed(1);
    rec.gsc_window = `${window.startDate}..${window.endDate}`;
  }
  writeFileSync(KEYWORDS, toCsv(records, columns));
  console.error(`Updated ${KEYWORDS}: ${agg.size} of ${records.length} tracked queries had impressions.`);
}

async function main() {
  const sa = credentials();
  if (!sa) {
    const msg = "Search Console is not connected: set GSC_SERVICE_ACCOUNT_JSON (docs/discovery/GROWTH.md §5). Nothing to report.";
    console.log(inGithub ? `::notice::${msg}` : msg);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Search performance\n\n${msg}\n`);
    return;
  }
  const token = await accessToken(sa);
  const today = new Date().toISOString().slice(0, 10);
  const window = windows(today, days);
  const keywords = parseCsv(readFileSync(KEYWORDS, "utf8"));

  const [curQ, prevQ, curQP, curP, curTotal, prevTotal] = await Promise.all([
    analytics(token, window.current, ["query"]),
    analytics(token, window.previous, ["query"]),
    analytics(token, window.current, ["query", "page"]),
    analytics(token, window.current, ["page"]),
    analytics(token, window.current, ["date"]),
    analytics(token, window.previous, ["date"]),
  ]);

  const sitemaps = (await call(token, `https://www.googleapis.com/webmasters/v3/sites/${enc}/sitemaps`)).sitemap ?? [];

  let inspection = null;
  if (flag("inspect")) {
    inspection = [];
    for (const url of await sitemapUrls()) {
      try {
        const r = await call(token, "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", { inspectionUrl: url, siteUrl: property });
        inspection.push(inspectionFlags(url, r));
      } catch (e) {
        inspection.push({ url, verdict: "error", flags: [String(e.message).slice(0, 120)] });
      }
    }
  }

  const report = {
    property,
    generated: new Date().toISOString(),
    window,
    // Date rows cover every impression, including anonymized queries, so they give the true totals.
    totals: { current: totals(curTotal), previous: totals(prevTotal) },
    clusters: byCluster(curQ, keywords),
    newQueries: curQ.filter((r) => !prevQ.some((p) => p.keys[0] === r.keys[0])).map((r) => r.keys[0]).slice(0, 50),
    striking: strikingDistance(curQP),
    unclicked: unclickedPageOne(curQP),
    pages: curP.sort((a, b) => b.impressions - a.impressions),
    sitemaps,
    inspection,
  };

  const md = renderMarkdown(report);
  console.log(md);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  const out = arg("out");
  if (out) writeFileSync(out, JSON.stringify(report, null, 2));
  if (flag("write-keywords")) writeKeywords(curQ, window.current);

  const failing = (inspection ?? []).filter((i) => i.flags.length && i.verdict !== "not inspected");
  if (failing.length && inGithub) console.log(`::warning::${failing.length} sitemap URL(s) not passing URL Inspection. See the job summary.`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
