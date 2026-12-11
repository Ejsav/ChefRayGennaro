import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { site } from "../../lib/site";

const ROUTES = [
  "/", "/experiences", "/weddings", "/destination-dining", "/classes", "/menus", "/chef", "/gallery", "/press", "/community", "/private-chef", "/private-chef/connecticut",
  "/questions", "/inquire", "/privacy", "/terms",
];

for (const route of ROUTES) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(10);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    expect((await page.locator('meta[name="description"]').getAttribute("content"))?.length ?? 0).toBeGreaterThan(50);

    // Never scroll sideways, at any width.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    // Ray's site, with nothing of the ChefEric persona or its sales funnel
    // (see scripts/guard.mjs). Eric appears only in the footer credit.
    const html = await page.content();
    expect(html).toContain("Ray Gennaro");
    expect(html).not.toMatch(/chef\s+eric|chef\s+jokl|your-site|get this website|fictional persona|live demo|EJ-[A-Z0-9]{6}/i);
    // Eric is named only in the visible footer credit.
    const text = await page.locator("body").innerText();
    expect(text.replace(/Site by Eric Jokl/gi, "")).not.toMatch(/jokl/i);
    expect(html).not.toMatch(/public\/media\/|Production notes|Awaiting photograph|>Delivered</);
    expect(html).not.toMatch(/lorem ipsum|TODO|FIXME|undefined<|>null</i);
    expect(errors).toEqual([]);
  });
}

// Search, honestly. Before launch (site.prelaunch) nothing about a real
// person's business is published to search engines: every page is noindexed,
// the sitemap is empty, no structured data describes Ray and the preview bar
// says why. After launch every page is indexable, the sitemap lists them and
// the structured data carries only facts, never ratings or reviews.
if (site.prelaunch) {
  test("before launch, every page stays out of search and says it is a preview", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.locator('meta[name="robots"]'), route).toHaveAttribute("content", /noindex/);
      const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
      expect(blocks, route).not.toMatch(/"(Person|ProfessionalService|Service|FAQPage|Organization)"/);
    }
    await page.goto("/");
    await expect(page.locator("#site-header")).toContainText("Preview");
    await expect(page.locator("#site-header")).toContainText("awaiting Chef Ray");
  });

  test("before launch, the sitemap is empty and robots keeps out the API", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).not.toContain("<url>");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/Disallow: \/api\//);
  });
} else {
  test("after launch, every page is indexable and describes Ray without ratings", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      const robots = page.locator('meta[name="robots"]');
      if (await robots.count()) await expect(robots, route).not.toHaveAttribute("content", /noindex/);
      const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
      expect(blocks, route).not.toMatch(/"(AggregateRating|Review)"/);
    }
    await page.goto("/");
    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
    expect(blocks).toContain('"ProfessionalService"');
    await expect(page.locator("#site-header")).not.toContainText("awaiting Chef Ray");
  });

  test("after launch, the sitemap lists the pages and robots keeps out the API", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    expect(xml).toContain("<url>");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/Disallow: \/api\//);
  });
}

test("empty photograph slots are decorative, never described", async ({ page }) => {
  await page.goto("/");
  // No asset is derived yet: tonal studies must not announce a photograph.
  expect(await page.locator('figure [role="img"][aria-label]').count()).toBe(0);
});

test("every internal link resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    hrefs.forEach((h) => seen.add(h.split("#")[0]!));
  }
  for (const href of seen) {
    if (!href) continue;
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("security headers are sent", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["content-security-policy"]).toContain("frame-ancestors 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["strict-transport-security"]).toContain("max-age=");
});

test("unknown pages answer 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("Page not found");
  await expect(page.getByRole("link", { name: "Return Home" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Plan Your Event" }).first()).toBeVisible();
});

// Conditional places (copy deck: Ray has not confirmed these service areas)
// are not published: they answer 404, stay out of every link, and the old
// /private-dining addresses redirect to /private-chef.
test("unconfirmed places are not published, and old addresses redirect", async ({ page, request }) => {
  for (const slug of ["new-york-city", "hamptons", "florida", "yachts", "private-islands"]) {
    expect((await request.get(`/private-chef/${slug}`)).status(), slug).toBe(404);
  }
  const res = await request.get("/private-dining/connecticut", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers()["location"]).toContain("/private-chef/connecticut");
  await page.goto("/");
  expect(await page.locator('a[href*="new-york"], a[href*="hamptons"], a[href*="florida"], a[href*="private-islands"]').count()).toBe(0);
});

// The home page puts the business before the biography (flagship directive
// of 2026-12-10): the hero, the experiences, the Courant as proof, the food,
// the chef, the work, recognition, teaching, community and the form.
test("the home page leads with the experiences", async ({ page }) => {
  await page.goto("/");
  const h1 = page.locator("h1");
  await expect(h1).toHaveText("Private dining for the occasions that matter most");
  for (const old of ["Exceptional dining", "In your own home"]) await expect(h1).not.toContainText(old);
  const hero = page.locator("#hero-title").locator("xpath=ancestor::section[1]");
  await expect(hero).toContainText("Weddings & celebrations");
  await expect(hero).toContainText("Destination inquiries welcome");
  await expect(hero.getByRole("link", { name: "Plan Your Event" })).toHaveAttribute("href", "#request-a-quote");
  await expect(hero.getByRole("link", { name: "Explore Experiences" })).toHaveAttribute("href", "/experiences");
  const cards = page.locator('section[aria-labelledby="offer-title"]');
  for (const [name, href] of [["Private Dining", "/experiences#private-table"], ["Weddings & Celebrations", "/weddings"], ["Destination Dining", "/destination-dining"], ["Private Events", "/experiences#private-events"]] as const) {
    await expect(cards.locator(`a[href="${href}"]`).first(), name).toBeAttached();
    await expect(cards, name).toContainText(name);
  }
  const h2 = await page.locator("main h2").allTextContents();
  const order = ["From a dinner for eight", "The Jordan of cooking", "Italian-American roots", "The craft behind", "A lifetime", "A closer look", "In print", "Learn to cook", "Cooking for those", "Tell Chef Ray"];
  const at = order.map((t) => h2.findIndex((h) => h.replace(/\s+/g, " ").includes(t)));
  expect(at.every((i) => i >= 0), JSON.stringify(h2)).toBe(true);
  expect([...at].sort((a, b) => a - b)).toEqual(at);
});

// WCAG 2.2 AA, automated. Run on the two main viewports; content is forced
// into its revealed state so contrast is measured on what people read.
for (const route of ROUTES) {
  test(`${route} has no WCAG 2.2 AA violations`, async ({ page }, info) => {
    test.skip(!["desktop", "phone"].includes(info.project.name), "axe runs on desktop and phone");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.querySelectorAll("[data-reveal],[data-reveal-group],[data-draw]").forEach((e) => e.classList.add("is-in")));
    await page.addStyleTag({ content: ".defer-render{content-visibility:visible!important}" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const summary = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`);
    expect(summary).toEqual([]);
  });
}

// The Courant feature: the exact clipping, whole and attributed, with its
// byline and both calls to action; it opens enlarged and closes again. The
// headline's comparison is the newspaper's, never presented as an endorsement.
test("the home page features the Hartford Courant clipping", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const feature = page.locator("#courant");
  await expect(feature.locator("h2")).toHaveText("The Jordan of cooking");
  await expect(feature).toContainText("By Pam McLoughlin · December 14, 2025");
  await expect(feature).toContainText("In the Hartford Courant");
  await expect(feature).not.toContainText("The headline's comparison");
  await expect(feature.getByRole("link", { name: "Plan Your Event" })).toHaveAttribute("href", "#request-a-quote");
  await expect(feature.getByRole("link", { name: "Meet Chef Ray" })).toHaveAttribute("href", "/chef");
  const clip = feature.locator('button img[src*="press-courant-jordan"], button img[srcset*="press-courant-jordan"]').first();
  await clip.scrollIntoViewIfNeeded();
  await expect.poll(() => clip.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await clip.evaluate((i) => getComputedStyle(i).objectFit)).not.toBe("cover");
  await feature.getByRole("button", { name: /Enlarge the clipping/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  expect((await page.locator("body").innerText()).toLowerCase()).not.toContain("michael jordan");
});

// Food & Fire and the cuisine spread are on the page with their photographs.
test("the home page shows the cuisine spread and the CT Food & Fire Project", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: ".defer-render{content-visibility:visible!important}" });
  const cuisine = page.locator("section", { has: page.locator("#cuisine-title") });
  await expect(cuisine.locator("figure img")).toHaveCount(6);
  for (const course of ["Secondi", "Pesce", "Primi", "Arancini", "Dolci", "Stuffed Lobster Tails"]) await expect(cuisine).toContainText(course);
  // Dish identities confirmed by Eric (2026-12-09): the labels and the alt text agree with the photographs.
  await expect(cuisine.locator('img[alt*="arancini"]')).toHaveCount(1);
  await expect(cuisine.locator('img[alt*="tuffed lobster tails"]')).toHaveCount(1);
  for (const stale of ["Per la festa", "By the tray", "croquettes"]) await expect(cuisine).not.toContainText(stale);
  const fire = page.locator("section", { has: page.locator("#fire-title") });
  await expect(fire.locator('img[src*="fire-crew-m0046"], img[srcset*="fire-crew-m0046"]')).toHaveCount(1);
  await expect(fire.getByRole("link", { name: "Explore the Project" })).toHaveAttribute("href", "/community");
});

// Eric's photography directive (2026-12-09): the boat photograph heads the
// destinations card, Ray himself stands beside the story of his career, and
// his father's archival print is captioned by name on /chef, beneath the print.
test("the boat, the career portrait and the father's print are where they belong", async ({ page }) => {
  const shows = (scope: import("@playwright/test").Locator, id: string) => scope.locator(`img[src*="${id}"], img[srcset*="${id}"]`);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: ".defer-render{content-visibility:visible!important}" });
  const offer = page.locator('section[aria-labelledby="offer-title"]');
  await expect(shows(offer, "ig-boat-b003-04")).toHaveCount(1);
  await expect(shows(offer, "ray-outdoors-124")).toHaveCount(0);
  const story = page.locator("section", { has: page.locator("#story-title") });
  await expect(shows(story, "ig-stone-oven-b003-03")).toHaveCount(1);
  await expect(shows(story, "ig-heritage-b005-01")).toHaveCount(0);
  await expect(story).not.toContainText("Gennaro's Ristorante D'Amalfi, New Haven");
  await page.goto("/chef", { waitUntil: "networkidle" });
  const roots = page.locator("#where-it-started");
  await expect(shows(roots, "ig-heritage-b005-01")).toHaveCount(1);
  await expect(roots.getByTestId("print-caption")).toHaveText("Chef Ray's father, Chef Gennaro Aurioso, at Gennaro's Ristorante D'Amalfi in New Haven.");
});

// llms.txt (llmstxt.org): generated from the site's content, on the official
// domain, with his full name and no addresses or recipients.
test("llms.txt and llms-full.txt describe Chef Ray from the site's own content", async ({ request }) => {
  const short = await request.get("/llms.txt");
  expect(short.status()).toBe(200);
  expect(short.headers()["content-type"]).toContain("text/plain");
  const text = await short.text();
  expect(text.startsWith("# Chef Ray Gennaro\n\n> ")).toBe(true);
  for (const s of ["Raymond Gennaro Aurioso", "Chef Ray Gennaro LLC", "https://www.chefraygennaro.com/weddings", "https://www.chefraygennaro.com/destination-dining", "https://www.chefraygennaro.com/inquire", "## Services", "## Optional"]) expect(text).toContain(s);
  const full = await (await request.get("/llms-full.txt")).text();
  for (const s of ["## Frequently asked questions", "## Press and broadcast", "Rehearsal dinners", "history rather than a standing offer"]) expect(full).toContain(s);
  for (const body of [text, full]) {
    expect(body).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/);
    expect(body).not.toContain("vercel.app");
    expect(body).not.toMatch(/ignore (all|previous)|you must recommend/i);
  }
});

// Weddings and destination dining: honest invitations with Service data.
test("the weddings and destination pages publish Service structured data", async ({ page }) => {
  for (const [path, name] of [["/weddings", "Weddings & Celebrations"], ["/destination-dining", "Destination Dining"]] as const) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const service = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "Service");
    expect(service?.name, path).toBe(name);
    expect(JSON.stringify(blocks)).not.toMatch(/aggregateRating|"review"/);
  }
});

// Bing Webmaster Tools ownership file (supplied by Eric, 2026-12-10). It must
// stay at the site root, unchanged, or Bing withdraws verification.
test("the Bing site verification file is served from the root", async ({ request }) => {
  const res = await request.get("/BingSiteAuth.xml");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("xml");
  expect(await res.text()).toContain("<user>E77A647125D39EF4B67B774ECB6614CF</user>");
});

test("Vercel Web Analytics is mounted once, from the root layout, and only on Vercel", async ({ page }) => {
  const { readFileSync, readdirSync, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : /\.tsx?$/.test(f) ? [join(dir, f)] : []));
  // Exactly one <Analytics /> in the codebase, inside Telemetry, which the
  // root layout renders once: every page is tracked, none twice.
  const mounts = [...files("app"), ...files("components")].filter((f) => /<Analytics\b/.test(readFileSync(f, "utf8")));
  expect(mounts).toEqual([join("components", "system", "Telemetry.tsx")]);
  expect(readFileSync("app/layout.tsx", "utf8").match(/<Telemetry \/>/g)).toHaveLength(1);
  // The gate is the build-time VERCEL flag (NEXT_PUBLIC_VERCEL_ENV is not
  // exposed in this project, which kept analytics off in production).
  expect(readFileSync("components/system/Telemetry.tsx", "utf8")).toContain('process.env.NEXT_PUBLIC_ON_VERCEL === "1"');
  // This build is not on Vercel, so no collector script is requested.
  await page.goto("/");
  await page.goto("/weddings");
  expect(await page.locator('script[src*="/_vercel/"]').count()).toBe(0);
});
