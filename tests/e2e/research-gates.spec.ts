import { expect, test } from "./fixtures";
import { assets } from "../../content/media";
import { site } from "../../lib/site";

// The research of 2026-12-08 is built but held back (docs/RESEARCH_GATES.md).
// In any build that can be deployed, none of it may show: no unconfirmed
// sentence, no section, no photograph without approval and rights.

const researchGates = ["heritage", "education", "press", "venues", "community", "catering", "giftCertificates", "foodTruck"] as const;
const unapproved = new Set(assets.filter((a) => !(a.approval === "approved" && (a.rights === "owned" || a.rights === "licensed"))).map((a) => a.id));

test.describe("research gates", () => {
  test("every research switch is off until Eric records Ray's confirmation", () => {
    // Turning one on is a deliberate change to this test, made with the
    // confirmation recorded in docs/FACTS_PENDING.md.
    for (const g of researchGates) expect(site.confirmed[g], g).toBe(false);
    expect(process.env.NEXT_PUBLIC_REVIEW).not.toBe("1");
  });

  test("no unconfirmed copy or section is rendered", async ({ page }) => {
    for (const path of ["/chef", "/experiences", "/gallery"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      const text = (await page.locator("body").innerText()).replace(/\s+/g, " ");
      for (const phrase of ["Johnson & Wales", "Ristorante", "Amalfi", "Courant", "iHeart", "In print and on air", "Where Ray teaches", "Kitchen Company", "Consiglio", "Gift certificates", "Food truck", "firefighters", "Shared by Ray", "Review build", "Pending approval"]) {
        expect(text, `${path} shows "${phrase}"`).not.toContain(phrase);
      }
    }
  });

  test("no photograph without approval and rights is rendered", async ({ page }) => {
    for (const path of ["/", "/chef", "/experiences", "/gallery", "/menus", "/private-chef/connecticut"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      const srcs = await page.locator("img").evaluateAll((imgs) => imgs.map((i) => decodeURIComponent((i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src)));
      const shown = srcs.map((s) => s.match(/\/media\/([a-z0-9-]+)\.[0-9a-f]{8}\./)?.[1]).filter(Boolean) as string[];
      const bad = shown.filter((id) => unapproved.has(id));
      expect(bad, `${path} shows unapproved photographs`).toEqual([]);
    }
  });
});
