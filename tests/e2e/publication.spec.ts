import { expect, test } from "./fixtures";
import { assets, slots } from "../../content/media";
import { sources } from "../../content/research";

// Publication under Eric's directive of 2026-12-08 (docs/EXECUTIVE.md).
// Ray's authorized photographs and the documented record are published, with
// attribution; nothing unauthorized, unsourced or review-only reaches a page.

const authorized = (a: (typeof assets)[number]) => a.approval === "approved" && (a.rights === "owned" || a.rights === "licensed");
const unauthorized = new Set(assets.filter((a) => !authorized(a)).map((a) => a.id));
const pages = ["/", "/chef", "/experiences", "/classes", "/menus", "/gallery", "/press", "/community", "/private-chef/connecticut"];

const shownIds = (srcs: string[]) => srcs.map((s) => decodeURIComponent(s).match(/\/media\/([a-z0-9-]+)\.[0-9a-f]{8}\./)?.[1]).filter(Boolean) as string[];

test.describe("publication", () => {
  test("every authorized research photograph records the directive and stays out of large-format slots", () => {
    for (const a of assets.filter((x) => x.source.collection === "research-screens")) {
      expect(authorized(a), a.id).toBe(true);
      expect(a.rightsNote ?? "", a.id).toContain("2026-12-08");
    }
    const large = new Set(["hero", "hero-film", "chef-in-motion", "chef-in-motion-fallback", "food-pass", "portrait", "place-connecticut"]);
    const byId = new Map(assets.map((a) => [a.id, a]));
    for (const s of slots.filter((x) => large.has(x.id))) {
      for (const id of [s.asset, s.mobile, s.fallback].filter(Boolean) as string[]) expect(byId.get(id)?.source.collection, `${s.id} → ${id}`).not.toBe("research-screens");
    }
    expect(process.env.NEXT_PUBLIC_REVIEW).not.toBe("1");
  });

  test("research-process wording never reaches visitors", async ({ page }) => {
    const banned = ["as ray posted", "as ray shared", "as he posted", "as the courant reported", "dates his associate", "dishes ray has named", "from ray's own posts", "each summary keeps", "the headline's comparison", "plan an evening", "elevate", "culinary journey", "unforgettable", "more than just a meal", "thoughtfully curated"];
    for (const path of ["/", "/experiences", "/weddings", "/destination-dining", "/menus", "/chef", "/gallery", "/press", "/classes", "/community", "/private-chef", "/private-chef/connecticut", "/questions", "/inquire"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      const text = (await page.locator("body").innerText()).replace(/\s+/g, " ").toLowerCase();
      for (const phrase of banned) expect(text, `${path} contains "${phrase}"`).not.toContain(phrase);
    }
  });

  test("the documented record is visible, with its sources", async ({ page }) => {
    const expectations: Record<string, string[]> = {
      "/chef": ["Gennaro's Ristorante D'Amalfi", "Johnson & Wales", "Christina's Cafe", "Waverly Inn", "Chef Ray's Gourmet", "CT Food & Fire Project", "In print and on air", "A culinary career, year by year", "Raymond Gennaro Aurioso"],
      "/press": ["Hartford Courant", "News 12", "New Haven Register", "Edible Nutmeg", "Media fact sheet", "Raymond Gennaro Aurioso"],
      "/classes": ["Consiglio's", "The Kitchen Company", "Private lessons", "Register with Consiglio's"],
      "/community": ["CT Food & Fire Project", "Share Your Skills", "Get Involved"],
      "/experiences": ["Public classes", "Catering and trays", "A gift experience", "How it works"],
      "/menus": ["Dishes Chef Ray has cooked and taught", "Fumo Burrata Fritta", "Request a Menu Like This"],
      "/gallery": ["From Chef Ray's kitchen"],
      "/weddings": ["Rehearsal dinners", "Discuss Your Wedding", "honestly"],
      "/destination-dining": ["New Haven Register", "around the country", "history rather than a standing offer", "Discuss a Destination"],
    };
    for (const [path, phrases] of Object.entries(expectations)) {
      await page.goto(path, { waitUntil: "networkidle" });
      // Rendered text, lower-cased: eyebrows are upper-cased by CSS.
      const text = (await page.locator("body").innerText()).replace(/\s+/g, " ").toLowerCase();
      for (const phrase of phrases) expect(text, `${path} is missing "${phrase}"`).toContain(phrase.toLowerCase());
      for (const phrase of ["Review build", "Pending approval", "awaiting approval", "Not for publication"]) expect(text, `${path} shows "${phrase}"`).not.toContain(phrase.toLowerCase());
    }
    // Every source link on /press points at its publisher.
    await page.goto("/press", { waitUntil: "networkidle" });
    for (const s of Object.values(sources)) {
      if (!("url" in s) || s.id === "rayPosts" || s.id === "obituary" || s.id === "consiglios") continue;
      await expect(page.locator(`a[href="${s.url}"]`).first(), s.id).toBeAttached();
    }
  });

  test("no unauthorized photograph is rendered, and the research photographs are", async ({ page }) => {
    const seen = new Set<string>();
    for (const path of pages) {
      await page.goto(path, { waitUntil: "networkidle" });
      const srcs = await page.locator("img").evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src));
      const ids = shownIds(srcs);
      ids.forEach((id) => seen.add(id));
      expect(ids.filter((id) => unauthorized.has(id)), `${path} shows unauthorized photographs`).toEqual([]);
    }
    for (const id of ["ig-heritage-b005-01", "ig-private-table-b004-03", "ig-iheart-b003-10", "ig-class-consiglios-b003-05", "ig-catering-tray-b001-06"]) {
      expect(seen.has(id), `${id} appears somewhere`).toBe(true);
    }
  });

  test("a class date is never shown as upcoming once it has passed", async ({ page }) => {
    await page.goto("/classes", { waitUntil: "networkidle" });
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const upcoming = await page.locator('[data-testid="upcoming-classes"] time').evaluateAll((t) => t.map((x) => x.getAttribute("datetime") ?? ""));
    for (const d of upcoming) expect(d >= today, `${d} listed as upcoming`).toBe(true);
    const past = await page.locator('[data-testid="past-classes"] time').evaluateAll((t) => t.map((x) => x.getAttribute("datetime") ?? ""));
    for (const d of past) expect(d < today, `${d} listed as earlier`).toBe(true);
  });
});
