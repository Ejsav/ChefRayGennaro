// Pure functions behind the Search Console report (scripts/seo/gsc.mjs).
// No network and no credentials here, so tests/e2e/growth.spec.ts can check
// every rule offline. The rules follow docs/discovery/README.md §1: nothing
// here estimates volume, demand or conversion. It only arranges what Google
// measured, and says "unmapped" or "not inspected" where it has nothing.

/** Google's Search Analytics data is complete only after about two to three days. */
export const DATA_DELAY_DAYS = 3;

/** Lower-case, strip accents and punctuation, collapse spaces. "Chef Ray's" and "chef rays" compare equal. */
export function normalize(q) {
  return String(q)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’'`]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const words = (q) => normalize(q).split(" ").filter(Boolean);

// ── CSV (RFC 4180: quoted fields, doubled quotes, newlines inside quotes) ─────

export function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [header = [], ...body] = rows.filter((r) => r.length > 1 || r[0] !== "");
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

export function toCsv(records, columns) {
  const cell = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [columns.join(","), ...records.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\n") + "\n";
}

// ── Query → tracked keyword ───────────────────────────────────────────────────

/**
 * Map a Search Console query to a tracked keyword in docs/discovery/keywords.csv.
 *   exact:    the same words after normalize()
 *   contains: the query holds every word of a tracked keyword ("private chef new
 *             haven ct" contains "private chef new haven"); the tracked keyword
 *             with the most words wins, so the most specific cluster is chosen
 *   null:     unmapped, which is a demand signal the keyword set did not foresee
 */
export function mapQuery(query, keywords) {
  const q = normalize(query);
  const qWords = new Set(words(query));
  let best = null;
  for (const k of keywords) {
    const kn = normalize(k.query);
    if (!kn) continue;
    if (kn === q) return { cluster: k.cluster, keyword: k.query, match: "exact" };
    const kw = words(k.query);
    if (kw.length >= 2 && kw.every((w) => qWords.has(w)) && (!best || kw.length > best.size)) {
      best = { cluster: k.cluster, keyword: k.query, match: "contains", size: kw.length };
    }
  }
  if (!best) return { cluster: null, keyword: null, match: null };
  return { cluster: best.cluster, keyword: best.keyword, match: best.match };
}

// ── Dates ────────────────────────────────────────────────────────────────────

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (isoDate, n) => { const d = new Date(`${isoDate}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d); };

/** The latest complete window of `days` days ending DATA_DELAY_DAYS before `today`, and the window before it. */
export function windows(today, days) {
  const endDate = addDays(today, -DATA_DELAY_DAYS);
  const startDate = addDays(endDate, -(days - 1));
  const prevEnd = addDays(startDate, -1);
  return { current: { startDate, endDate }, previous: { startDate: addDays(prevEnd, -(days - 1)), endDate: prevEnd } };
}

// ── Totals, clusters and opportunities ───────────────────────────────────────

/** Totals over Search Analytics rows. Position is impression-weighted, as Search Console reports it. */
export function totals(rows) {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const weighted = rows.reduce((s, r) => s + r.position * r.impressions, 0);
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: impressions ? weighted / impressions : null,
  };
}

/** Group query rows by their tracked cluster. */
export function byCluster(queryRows, keywords) {
  const groups = new Map();
  for (const r of queryRows) {
    const m = mapQuery(r.keys[0], keywords);
    const key = m.cluster ?? "unmapped";
    const g = groups.get(key) ?? { cluster: key, rows: [] };
    g.rows.push({ ...r, query: r.keys[0], tracked: m.keyword, match: m.match });
    groups.set(key, g);
  }
  return [...groups.values()]
    .map((g) => ({ cluster: g.cluster, queries: g.rows.length, ...totals(g.rows), top: g.rows.sort((a, b) => b.impressions - a.impressions).slice(0, 5) }))
    .sort((a, b) => b.impressions - a.impressions);
}

/**
 * Queries where a page already appears but not yet near the top: average
 * position 4 to 20 with at least `minImpressions`. These are the cheapest
 * gains, because Google already associates the page with the query.
 */
export function strikingDistance(queryPageRows, { minImpressions = 10 } = {}) {
  return queryPageRows
    .filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= minImpressions)
    .map((r) => ({ query: r.keys[0], page: r.keys[1], clicks: r.clicks, impressions: r.impressions, position: r.position }))
    .sort((a, b) => b.impressions - a.impressions);
}

/** Page-one queries (position ≤ 10) shown at least `minImpressions` times without a single click: a title or description problem. */
export function unclickedPageOne(queryPageRows, { minImpressions = 20 } = {}) {
  return queryPageRows
    .filter((r) => r.position <= 10 && r.clicks === 0 && r.impressions >= minImpressions)
    .map((r) => ({ query: r.keys[0], page: r.keys[1], impressions: r.impressions, position: r.position }))
    .sort((a, b) => b.impressions - a.impressions);
}

/** Change from the previous window, as a fraction, or null when there was nothing to compare with. */
export const change = (now, before) => (before ? (now - before) / before : null);

// ── URL Inspection ───────────────────────────────────────────────────────────

/**
 * Flags from a URL Inspection result (searchconsole v1 urlInspection.index).
 * Only what Google reported; a URL that was not inspected is "not inspected".
 */
export function inspectionFlags(url, result) {
  const s = result?.inspectionResult?.indexStatusResult;
  if (!s) return { url, verdict: "not inspected", flags: ["not inspected"] };
  const flags = [];
  if (s.verdict !== "PASS") flags.push(`verdict ${s.verdict ?? "unknown"}`);
  if (s.robotsTxtState && s.robotsTxtState !== "ALLOWED") flags.push(`robots ${s.robotsTxtState}`);
  if (s.indexingState && s.indexingState !== "INDEXING_ALLOWED") flags.push(`indexing ${s.indexingState}`);
  if (s.pageFetchState && s.pageFetchState !== "SUCCESSFUL") flags.push(`fetch ${s.pageFetchState}`);
  if (s.googleCanonical && s.userCanonical && s.googleCanonical !== s.userCanonical) flags.push(`Google chose ${s.googleCanonical}`);
  return {
    url,
    verdict: s.verdict ?? "unknown",
    coverage: s.coverageState ?? null,
    lastCrawl: s.lastCrawlTime ?? null,
    flags,
  };
}

// ── The report ───────────────────────────────────────────────────────────────

const pct = (x) => (x == null ? "n/a" : `${(x * 100).toFixed(1)}%`);
const signed = (x) => (x == null ? "new" : `${x >= 0 ? "+" : ""}${(x * 100).toFixed(0)}%`);
const pos = (x) => (x == null ? "n/a" : x.toFixed(1));
const path = (u) => { try { return new URL(u).pathname; } catch { return u; } };

/** Markdown for the GitHub job summary and the monthly review. */
export function renderMarkdown(r) {
  const out = [];
  out.push(`# Search performance: ${r.property}`);
  out.push(`Window ${r.window.current.startDate} to ${r.window.current.endDate}, compared with ${r.window.previous.startDate} to ${r.window.previous.endDate}. Source: Google Search Console (Search Analytics, web search). Generated ${r.generated}.`);
  out.push("");
  out.push("| | This window | Previous | Change |");
  out.push("|---|---|---|---|");
  out.push(`| Clicks | ${r.totals.current.clicks} | ${r.totals.previous.clicks} | ${signed(change(r.totals.current.clicks, r.totals.previous.clicks))} |`);
  out.push(`| Impressions | ${r.totals.current.impressions} | ${r.totals.previous.impressions} | ${signed(change(r.totals.current.impressions, r.totals.previous.impressions))} |`);
  out.push(`| CTR | ${pct(r.totals.current.ctr)} | ${pct(r.totals.previous.ctr)} | |`);
  out.push(`| Avg. position | ${pos(r.totals.current.position)} | ${pos(r.totals.previous.position)} | |`);
  out.push("");
  out.push(`Rows in the query report cover only queries Google does not anonymize, so they add up to less than the totals above.`);

  out.push("", "## By cluster (docs/discovery/keywords.csv)", "");
  if (!r.clusters.length) out.push("No queries reported in this window.");
  else {
    out.push("| Cluster | Queries | Clicks | Impressions | Avg. position | Top query |");
    out.push("|---|---|---|---|---|---|");
    for (const c of r.clusters) out.push(`| ${c.cluster} | ${c.queries} | ${c.clicks} | ${c.impressions} | ${pos(c.position)} | ${c.top[0]?.query ?? ""} |`);
  }

  out.push("", "## Striking distance (position 4 to 20)", "");
  if (!r.striking.length) out.push("None with enough impressions yet.");
  else {
    out.push("| Query | Page | Impressions | Position |");
    out.push("|---|---|---|---|");
    for (const s of r.striking.slice(0, 15)) out.push(`| ${s.query} | ${path(s.page)} | ${s.impressions} | ${pos(s.position)} |`);
  }

  out.push("", "## Page one, no clicks", "");
  if (!r.unclicked.length) out.push("None.");
  else {
    out.push("| Query | Page | Impressions | Position |");
    out.push("|---|---|---|---|");
    for (const s of r.unclicked.slice(0, 10)) out.push(`| ${s.query} | ${path(s.page)} | ${s.impressions} | ${pos(s.position)} |`);
  }

  out.push("", "## Pages", "");
  if (!r.pages.length) out.push("No pages reported in this window.");
  else {
    out.push("| Page | Clicks | Impressions | Avg. position |");
    out.push("|---|---|---|---|");
    for (const p of r.pages.slice(0, 20)) out.push(`| ${path(p.keys[0])} | ${p.clicks} | ${p.impressions} | ${pos(p.position)} |`);
  }

  if (r.inspection) {
    const bad = r.inspection.filter((i) => i.flags.length);
    out.push("", `## Index status (${r.inspection.length - bad.length} of ${r.inspection.length} sitemap URLs pass)`, "");
    if (bad.length) {
      out.push("| URL | Verdict | Coverage | Flags |");
      out.push("|---|---|---|---|");
      for (const i of bad) out.push(`| ${path(i.url)} | ${i.verdict} | ${i.coverage ?? ""} | ${i.flags.join("; ")} |`);
    }
  }

  if (r.sitemaps) {
    out.push("", "## Sitemaps", "");
    if (!r.sitemaps.length) out.push("No sitemap submitted. Submit https://www.chefraygennaro.com/sitemap.xml in Search Console.");
    for (const s of r.sitemaps) out.push(`- ${s.path}: last read ${s.lastDownloaded ?? "never"}, ${s.errors ?? 0} errors, ${s.warnings ?? 0} warnings${s.isPending ? ", pending" : ""}`);
  }
  return out.join("\n") + "\n";
}
