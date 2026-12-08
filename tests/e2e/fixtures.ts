// Shared test fixture. Every spec imports `test` and `expect` from here.
//
// Why: in the self-hosted image optimiser of Next 15.5 (`next start`, which
// these tests run against), a browser that hangs up while /_next/image is
// still resizing leaves that request pending forever, and every later request
// for the same photograph at the same width waits on it. Playwright closes
// pages mid-load constantly, so pages full of photographs (the portfolio)
// then never reach network idle. Reproduced in isolation in December 2026:
// open /gallery, close it after 300 ms, open it again; it never goes idle.
//
// Production never runs that optimiser: Vercel resizes images with its own
// service. So in tests each optimiser request is answered by the static
// derivative it names (/media/<id>.<hash>.jpg, the same file the optimiser
// would have resized). The markup under test is unchanged: `src` and
// `srcset` still point at /_next/image, and the layout keeps its intrinsic
// width and height.
import { test as base, type BrowserContext } from "@playwright/test";

export * from "@playwright/test";

/** Answer optimiser requests with the derivative they name. Applied to the
 *  default context below; a spec that opens its own context calls it too. */
export function directImages(context: BrowserContext) {
  return context.route(/\/_next\/image\?/, (route) => {
    const url = new URL(route.request().url());
    const src = url.searchParams.get("url");
    return src?.startsWith("/") ? route.continue({ url: url.origin + src }) : route.continue();
  });
}

export const test = base.extend({
  context: async ({ context }, provide) => {
    await directImages(context);
    await provide(context);
  },
});
