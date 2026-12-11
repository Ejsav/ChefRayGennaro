import { readdirSync } from "node:fs";
import { expect, test } from "./fixtures";
import { site } from "../../lib/site";
import { publicRoutes } from "../../lib/routes";
import { getGoogleReviews, normalizePlace, reviewsConfig } from "../../lib/google-reviews";
import { classifyChannel, landingPath } from "../../lib/attribution";

// Discovery invariants (docs/discovery/README.md): what crawlers receive must
// stay indexable, canonical, consistent with the route registry and honest.
// Deterministic: no external service is contacted; the Google adapter is fed
// mocked answers. `npm run seo:audit` runs the same checks against production.

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const ld = async (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const j = JSON.parse(m[1]!);
    return (j["@graph"] ?? [j]) as Record<string, unknown>[];
  });

test.describe("discovery", () => {
  test.skip(site.prelaunch, "a preview build publishes no sitemap and no structured data");

  test("the sitemap is the route registry, with real content dates and nothing else", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)].map((m) => [m[1], m[2]]);
    expect(entries).toEqual(publicRoutes().map((r) => [url(r.path), r.updated]));
    expect(xml).not.toMatch(/<priority>|<changefreq>/);
    const today = new Date().toISOString().slice(0, 10);
    for (const r of publicRoutes()) expect(r.updated <= today, r.path).toBe(true);
  });

  test("robots.txt lets every search and answer-engine crawler reach every public page", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain(`Sitemap: ${site.url}/sitemap.xml`);
    expect(robots).toMatch(/User-Agent: \*\nAllow: \/\nDisallow: \/api\/\nDisallow: \/invite\//);
    // One group for every agent; no crawler is named, so none is singled out.
    expect(robots.match(/User-Agent:/gi)).toHaveLength(1);
    for (const r of publicRoutes()) expect(r.path.startsWith("/api/") || r.path.startsWith("/invite/")).toBe(false);
  });

  test("every public page is indexable, self-canonical, shareable and described by valid structured data", async ({ request }) => {
    for (const r of publicRoutes()) {
      const res = await request.get(r.path, { maxRedirects: 0 });
      expect(res.status(), r.path).toBe(200);
      expect(res.headers()["x-robots-tag"], r.path).toBeUndefined();
      const html = await res.text();
      expect(html, r.path).toContain(`<link rel="canonical" href="${url(r.path)}"/>`);
      expect(html, r.path).toMatch(/<meta name="robots" content="index, follow"\/>/);
      expect(html, r.path).toMatch(/<meta property="og:image" content="[^"]+opengraph-image/);
      expect(html, r.path).toContain(`<meta property="og:site_name" content="${site.publicName}"/>`);
      expect((html.match(/<h1[\s>]/g) ?? []).length, r.path).toBe(1);
      const nodes = await ld(html);
      const types = nodes.map((n) => n["@type"]);
      expect(types, r.path).toEqual(expect.arrayContaining(["Person", "ProfessionalService", "WebSite"]));
      // Each page's own node carries the registry's content date.
      const page = nodes.find((n) => n["@id"] === `${url(r.path)}#webpage`);
      expect(page?.dateModified, r.path).toBe(r.updated);
      // Never self-serving ratings or reviews.
      expect(JSON.stringify(nodes), r.path).not.toMatch(/"(Review|AggregateRating)"|"aggregateRating"|"review"/);
    }
  });

  test("the entity graph is consistent: one Person, one business, press as subjectOf, a real portrait", async ({ request }) => {
    const nodes = await ld(await (await request.get("/chef")).text());
    const person = nodes.find((n) => n["@type"] === "Person")!;
    const business = nodes.find((n) => n["@type"] === "ProfessionalService")!;
    expect(person["@id"]).toBe(`${site.url}/#chef`);
    expect(business["@id"]).toBe(`${site.url}/#service`);
    expect((person.image as { url: string }).url).toMatch(/\/media\/ray-portrait-[\w.]+\.jpg$/);
    const press = person.subjectOf as { url: string; publisher: { name: string } }[];
    expect(press.map((p) => p.publisher.name)).toEqual(expect.arrayContaining(["Hartford Courant", "New Haven Register", "WTNH News 8"]));
    // Coverage is never presented as one of his own profiles.
    for (const p of press) expect(person.sameAs as string[]).not.toContain(p.url);
    // Locality only: no street address, no coordinates.
    expect(business.address).toEqual({ "@type": "PostalAddress", addressLocality: "New Haven", addressRegion: "CT", addressCountry: "US" });
    expect(JSON.stringify(nodes)).not.toMatch(/streetAddress|postalCode|"geo"|latitude/);
    const profile = nodes.find((n) => n["@id"] === `${site.url}/chef#webpage`)!;
    expect(profile["@type"]).toBe("ProfilePage");
    expect(profile.mainEntity).toEqual({ "@id": `${site.url}/#chef` });
  });

  test("pages without an address of their own carry no canonical", async ({ request }) => {
    const missing = await request.get("/no-such-page");
    expect(missing.status()).toBe(404);
    expect(await missing.text()).not.toContain('rel="canonical"');
  });

  test("the IndexNow key is served at the root and is the only key", async ({ request }) => {
    const keys = readdirSync("public").filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
    expect(keys).toHaveLength(1);
    const key = keys[0]!.replace(".txt", "");
    expect((await (await request.get(`/${key}.txt`)).text()).trim()).toBe(key);
  });

  test("without a Google Business Profile configured, the home page shows no reviews section", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).not.toContain("Reviews on Google");
    expect(html).not.toMatch(/Read (all reviews|Chef Ray.s reviews) on Google/);
  });
});

test.describe("Google reviews adapter (mocked Places API)", () => {

  const maps = "https://maps.google.com/?cid=123";
  const full = { GOOGLE_REVIEWS: "on", GOOGLE_PLACE_ID: "ChIJabcdefghijklmnop", GOOGLE_PLACES_API_KEY: "test-key", NEXT_PUBLIC_GBP_URL: maps };
  const answer = {
    rating: 4.9,
    userRatingCount: 37,
    googleMapsUri: "https://maps.google.com/?cid=999",
    googleMapsLinks: { reviewsUri: "https://maps.google.com/reviews", writeAReviewUri: "https://maps.google.com/write" },
    reviews: [
      { rating: 5, relativePublishTimeDescription: "a month ago", text: { text: "Second in Google's order? No: first. Unchanged text." }, authorAttribution: { displayName: "A. Guest", uri: "https://www.google.com/maps/contrib/1", photoUri: "https://lh3.googleusercontent.com/a" } },
      { rating: 4, text: { text: "Missing author is dropped" }, authorAttribution: {} },
      { rating: 3, relativePublishTimeDescription: "2 months ago", text: { text: "A three-star review stays." }, authorAttribution: { displayName: "B. Guest", uri: "javascript:alert(1)" } },
    ],
  };
  const fetchOk = (async (input: RequestInfo | URL, init?: RequestInit) => {
    expect(String(input)).toBe("https://places.googleapis.com/v1/places/ChIJabcdefghijklmnop?languageCode=en");
    expect((init?.headers as Record<string, string>)["X-Goog-FieldMask"]).toBe("rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks");
    return new Response(JSON.stringify(answer), { status: 200 });
  }) as typeof fetch;
  const never = (async () => { throw new Error("must not be called"); }) as typeof fetch;

  test("nothing is shown, and Google is never called, without a listing URL", async () => {
    expect(await getGoogleReviews(reviewsConfig({}), never)).toEqual({ status: "off" });
  });

  test("with the listing URL but the switch off or settings missing, only the link is shown", async () => {
    expect(await getGoogleReviews(reviewsConfig({ NEXT_PUBLIC_GBP_URL: maps }), never)).toMatchObject({ status: "fallback", mapsUrl: maps });
    expect(await getGoogleReviews(reviewsConfig({ ...full, GOOGLE_PLACES_API_KEY: "" }), never)).toMatchObject({ status: "fallback", reason: "not configured" });
    expect(await getGoogleReviews(reviewsConfig({ ...full, GOOGLE_PLACE_ID: "../../x" }), never)).toMatchObject({ status: "fallback", reason: "invalid place id" });
  });

  test("an error, a quota refusal or a network failure falls back to the link", async () => {
    const http = (status: number) => (async () => new Response("{}", { status })) as typeof fetch;
    for (const s of [403, 429, 500]) expect(await getGoogleReviews(reviewsConfig(full), http(s))).toMatchObject({ status: "fallback", mapsUrl: maps });
    const down = (async () => { throw new DOMException("timed out", "TimeoutError"); }) as typeof fetch;
    expect(await getGoogleReviews(reviewsConfig(full), down)).toMatchObject({ status: "fallback", reason: "unavailable" });
  });

  test("Google's answer is shown as given: same order, same text, authors credited, unsafe links dropped", async () => {
    const r = await getGoogleReviews(reviewsConfig(full), fetchOk);
    expect(r).toMatchObject({ status: "ok", rating: 4.9, count: 37, mapsUrl: "https://maps.google.com/?cid=999", reviewsUrl: "https://maps.google.com/reviews", writeReviewUrl: "https://maps.google.com/write" });
    if (r.status !== "ok") throw new Error("expected ok");
    expect(r.reviews.map((x) => [x.author, x.rating, x.text])).toEqual([
      ["A. Guest", 5, "Second in Google's order? No: first. Unchanged text."],
      ["B. Guest", 3, "A three-star review stays."],
    ]);
    expect(r.reviews[1]!.authorUrl).toBeUndefined();
    expect(JSON.stringify(r)).not.toContain("test-key");
  });

  test("the refresh interval has a floor, so a typo cannot multiply billable calls", () => {
    expect(reviewsConfig({ GOOGLE_REVIEWS_REVALIDATE: "5" }).revalidate).toBe(3600);
    expect(reviewsConfig({ GOOGLE_REVIEWS_REVALIDATE: "86400" }).revalidate).toBe(86400);
    expect(normalizePlace({}, maps)).toMatchObject({ status: "ok", reviews: [], mapsUrl: maps });
  });
});

test.describe("discovery channel of an inquiry", () => {

  test("search, answer engines, the Business Profile and social are told apart", () => {
    expect(classifyChannel({ referrer: "https://www.google.com/" })).toBe("organic_search");
    expect(classifyChannel({ referrer: "https://www.bing.com/search?q=x" })).toBe("organic_search");
    expect(classifyChannel({ referrer: "https://duckduckgo.com/" })).toBe("organic_search");
    expect(classifyChannel({ source: "chatgpt.com" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://www.perplexity.ai/" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://gemini.google.com/" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://www.google.com/", source: "google", medium: "organic", campaign: "gbp" })).toBe("local_listing");
    expect(classifyChannel({ referrer: "https://l.instagram.com/" })).toBe("social");
    expect(classifyChannel({ source: "instagram" })).toBe("social");
    expect(classifyChannel({ medium: "cpc", source: "google" })).toBe("paid");
    expect(classifyChannel({ referrer: "https://www.consigliosrestaurant.com/" })).toBe("referral");
    expect(classifyChannel({ landing: "/" })).toBe("direct");
    expect(classifyChannel(null)).toBe("direct");
  });

  test("the landing page travels as a bare path", () => {
    expect(landingPath({ landing: "/weddings?utm_source=x&name=Jane" })).toBe("/weddings");
    expect(landingPath({ landing: "/" })).toBe("/");
    expect(landingPath(null)).toBeUndefined();
  });
});
