import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = [
  "/", "/experiences", "/menus", "/chef", "/gallery", "/private-dining",
  "/private-dining/new-york-city", "/private-dining/the-hamptons", "/private-dining/palm-beach",
  "/private-dining/yachts", "/private-dining/private-islands", "/private-dining/private-aviation",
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

// Before launch (site.prelaunch) nothing about a real person's business is
// published to search engines: every page is noindexed, the sitemap is empty
// and no structured data describes Ray or his business (breadcrumbs, which
// only describe navigation, are fine). The preview bar says why.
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
  await expect(page.locator("h1")).toContainText("isn’t set");
  await expect(page.getByRole("link", { name: "Back to the home page" })).toBeVisible();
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
