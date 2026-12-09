import { expect, test } from "./fixtures";
import { assets } from "../../content/media";
import { semanticFor } from "../../content/media-semantics";

// What the visitor actually sees, checked against the semantic registry
// (content/media-semantics.ts). `npm run media:dupes` checks the page plans;
// this checks the rendered pages, so a component that borrows another
// section's slot, or a fallback that resolves to a photograph already on the
// page, fails here even when the plan looks clean. (The home page once showed
// the same meatball photograph in two sections this way.)

const byFile = new Map<string, (typeof assets)[number]>();
for (const a of assets) {
  // Derivatives are published as /media/<asset id>.<hash>.jpg
  byFile.set(a.id, a);
}

/** The asset ids of every photograph rendered in <main>, in page order. */
async function rendered(page: import("./fixtures").Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
  const srcs = await page.locator("main img").evaluateAll((imgs) =>
    imgs
      .filter((i) => !i.closest("[aria-hidden=true], dialog"))
      .map((i) => decodeURIComponent((i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src)),
  );
  return srcs
    .map((s) => s.match(/\/media\/([a-z0-9-]+)\.[0-9a-f]{8}\.(?:jpg|png|webp)/)?.[1])
    .filter((id): id is string => Boolean(id));
}

test.describe("photographs, as rendered", () => {
  test("the home page never shows one photograph or one subject twice", async ({ page }) => {
    const ids = await rendered(page, "/");
    expect(ids.length).toBeGreaterThan(5);
    const seenOriginal = new Map<string, string>();
    const seenGroup = new Map<string, string>();
    const problems: string[] = [];
    for (const id of ids) {
      const a = byFile.get(id);
      if (!a) { problems.push(`${id}: not in content/media.ts`); continue; }
      const sem = semanticFor(a.source.filename);
      if (!sem) { problems.push(`${id}: not classified in content/media-semantics.ts`); continue; }
      if (seenOriginal.has(sem.code)) problems.push(`${id}: the same photograph (${sem.code}) as ${seenOriginal.get(sem.code)}`);
      if (seenGroup.has(sem.subjectGroup)) problems.push(`${id}: subject "${sem.subjectGroup}" already shown by ${seenGroup.get(sem.subjectGroup)}`);
      seenOriginal.set(sem.code, id);
      seenGroup.set(sem.subjectGroup, id);
    }
    expect(problems).toEqual([]);
  });

  // The film (homepage directive, section 19): silent, pausable, never
  // started for visitors who ask for reduced motion (the poster stays).
  test("the film at the stove is silent, pausable and respects reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });
    const section = page.locator("main section").filter({ hasText: "The craft behind" });
    await section.scrollIntoViewIfNeeded();
    const video = section.locator("video");
    await expect(video).toHaveCount(1);
    expect(await video.evaluate((v) => (v as HTMLVideoElement).muted)).toBe(true);
    await expect(section.getByRole("button", { name: /Pause: Chef Ray at the stove/ })).toBeVisible();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("main section").filter({ hasText: "The craft behind" }).locator("video")).toHaveCount(0);
    await expect(page.locator("main section").filter({ hasText: "The craft behind" }).locator('img[src*="film-kitchen-as3dd-poster"]')).toHaveCount(1);
  });

  test("no portfolio photograph appears twice", async ({ page }) => {
    const ids = await rendered(page, "/gallery");
    expect(new Set(ids).size).toBe(ids.length);
  });
});
