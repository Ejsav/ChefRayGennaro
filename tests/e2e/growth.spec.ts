import { readFileSync } from "node:fs";
import { expect, test } from "./fixtures";
import { site } from "../../lib/site";
import { publicRoutes } from "../../lib/routes";
import { classEventNodes, ids } from "../../lib/structured-data";
import { faqGroups } from "../../content/faq";
import {
  byCluster, inspectionFlags, mapQuery, normalize, parseCsv, renderMarkdown, strikingDistance, toCsv, totals, unclickedPageOne, windows,
} from "../../scripts/seo/gsc-lib.mjs";

// The organic growth layer (docs/discovery/GROWTH.md): the Search Console
// report's rules, checked offline, and the on-page invariants that capture
// demand without inventing anything about Ray.

const ld = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const j = JSON.parse(m[1]!);
    return (j["@graph"] ?? [j]) as Record<string, unknown>[];
  });

test.describe("Search Console report rules", () => {
  const keywords = parseCsv(readFileSync("docs/discovery/keywords.csv", "utf8")) as { cluster: string; query: string }[];
  const row = (keys: string[], clicks: number, impressions: number, position: number) => ({ keys, clicks, impressions, ctr: impressions ? clicks / impressions : 0, position });

  test("the keyword database parses and writes back byte for byte", () => {
    const text = readFileSync("docs/discovery/keywords.csv", "utf8");
    const records = parseCsv(text);
    expect(records.length).toBeGreaterThan(200);
    expect(toCsv(records, text.split("\n", 1)[0]!.split(","))).toBe(text);
  });

  test("queries map to tracked keywords: exact, the most specific contained keyword, or unmapped", () => {
    expect(normalize("Chef Ray’s Gourmet!")).toBe("chef rays gourmet");
    expect(mapQuery("Chef Ray's Gourmet", keywords)).toMatchObject({ cluster: "branded-entity", match: "exact" });
    const contained = mapQuery("best private chef new haven ct for a birthday", keywords);
    expect(contained.match).toBe("contains");
    expect(contained.cluster).toBe("home-base-new-haven");
    expect(mapQuery("best pizza in town", keywords)).toEqual({ cluster: null, keyword: null, match: null });
  });

  test("windows end after Google's data delay and do not overlap", () => {
    const w = windows("2026-12-11", 28);
    expect(w.current).toEqual({ startDate: "2026-11-11", endDate: "2026-12-08" });
    expect(w.previous).toEqual({ startDate: "2026-10-14", endDate: "2026-11-10" });
  });

  test("totals weight position by impressions; opportunities need real evidence", () => {
    const rows = [
      row(["private chef new haven", "https://www.chefraygennaro.com/private-chef/connecticut"], 0, 40, 7),
      row(["chef ray gennaro", "https://www.chefraygennaro.com/"], 6, 10, 1),
      row(["private chef connecticut", "https://www.chefraygennaro.com/private-chef/connecticut"], 0, 3, 12),
    ];
    expect(totals(rows)).toEqual({ clicks: 6, impressions: 53, ctr: 6 / 53, position: (40 * 7 + 10 + 3 * 12) / 53 });
    expect(totals([])).toEqual({ clicks: 0, impressions: 0, ctr: 0, position: null });
    expect(strikingDistance(rows).map((r) => r.query)).toEqual(["private chef new haven"]);
    expect(unclickedPageOne(rows).map((r) => r.query)).toEqual(["private chef new haven"]);
    const clusters = byCluster(rows.map((r) => ({ ...r, keys: [r.keys[0]!] })), keywords);
    expect(clusters[0]!.cluster).toBe("home-base-new-haven");
  });

  test("URL Inspection flags only what Google reported", () => {
    expect(inspectionFlags("u", undefined)).toMatchObject({ verdict: "not inspected" });
    const ok = { inspectionResult: { indexStatusResult: { verdict: "PASS", robotsTxtState: "ALLOWED", indexingState: "INDEXING_ALLOWED", pageFetchState: "SUCCESSFUL", googleCanonical: "a", userCanonical: "a" } } };
    expect(inspectionFlags("u", ok).flags).toEqual([]);
    const bad = { inspectionResult: { indexStatusResult: { verdict: "NEUTRAL", coverageState: "Discovered - currently not indexed", googleCanonical: "b", userCanonical: "a" } } };
    expect(inspectionFlags("u", bad).flags).toEqual(["verdict NEUTRAL", "Google chose b"]);
  });

  test("an empty report says so instead of showing invented figures", () => {
    const empty = { current: { clicks: 0, impressions: 0, ctr: 0, position: null }, previous: { clicks: 0, impressions: 0, ctr: 0, position: null } };
    const md = renderMarkdown({ property: "sc-domain:chefraygennaro.com", generated: "now", window: windows("2026-12-11", 28), totals: empty, clusters: [], striking: [], unclicked: [], pages: [], sitemaps: [], inspection: null });
    expect(md).toContain("No queries reported in this window.");
    expect(md).toContain("No sitemap submitted.");
    expect(md).toMatch(/\| Avg\. position \| n\/a \| n\/a \|/);
  });
});

test.describe("on-page demand capture", () => {
  test.skip(site.prelaunch, "a preview build publishes no structured data");

  test("every public title fits a results page (70 characters or fewer)", async ({ request }) => {
    for (const r of publicRoutes()) {
      const html = await (await request.get(r.path)).text();
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'") ?? "";
      expect(title.length, `${r.path}: ${title}`).toBeLessThanOrEqual(70);
      expect(title, r.path).toContain("Chef Ray Gennaro");
    }
  });

  test("the weddings page states its questions, rehearsal dinners first", async ({ request }) => {
    const nodes = ld(await (await request.get("/weddings")).text());
    const faq = nodes.find((n) => n["@type"] === "FAQPage") as { mainEntity: { name: string }[] } | undefined;
    expect(faq?.mainEntity[0]?.name).toMatch(/rehearsal dinner/i);
    expect(nodes.some((n) => n["@type"] === "FAQPage")).toBe(true);
  });

  test("every answer on /questions can be linked to, and a link opens it", async ({ page, request }) => {
    const nodes = ld(await (await request.get("/questions")).text());
    const faq = nodes.find((n) => n["@type"] === "FAQPage") as { mainEntity: { url?: string }[] };
    const all = faqGroups.flatMap((g) => g.faqs);
    expect(new Set(all.map((f) => f.id)).size).toBe(all.length);
    expect(faq.mainEntity.map((q) => q.url)).toEqual(all.map((f) => `${site.url}/questions#${f.id}`));
    await page.goto("/questions#chef-or-catering");
    await expect(page.locator("details#chef-or-catering")).toHaveAttribute("open", "");
    await expect(page.locator("details#chef-or-catering")).toContainText("Chef Ray's Gourmet offers both");
  });

  test("class dates are stated as events at Consiglio's, never with a street address or a price", async ({ request }) => {
    const nodes = ld(await (await request.get("/classes")).text()).filter((n) => n["@type"] === "Event");
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
    for (const n of nodes) {
      expect(String(n.startDate) >= today, String(n.startDate)).toBe(true);
      expect(n.performer).toEqual({ "@id": ids.chef });
      expect(JSON.stringify(n)).not.toMatch(/streetAddress|postalCode|geo|"price"|offers/);
    }
    expect(classEventNodes([]).length).toBe(0);
  });

  test("Search Console verification appears only when configured", async ({ request }) => {
    const html = await (await request.get("/")).text();
    if (process.env.GOOGLE_SITE_VERIFICATION) expect(html).toContain(`name="google-site-verification" content="${process.env.GOOGLE_SITE_VERIFICATION}"`);
    else expect(html).not.toContain("google-site-verification");
  });
});
