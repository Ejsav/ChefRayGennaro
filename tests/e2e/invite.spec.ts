import { createHmac } from "node:crypto";
import { expect, test } from "@playwright/test";
import { INVITE_SECRET } from "../../playwright.config";

function token(payload: object) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${createHmac("sha256", INVITE_SECRET).update(body).digest("base64url")}`;
}

test("a signed invitation opens, keeps the name out of the page metadata, and is never indexed", async ({ page }) => {
  await page.goto(`/invite/${token({ n: "Mr. and Mrs. Whitman", m: "For June.", x: Date.now() + 864e5 })}`);
  await expect(page.locator("h1")).toContainText("An evening begins");
  await expect(page.getByText("For June.")).toBeVisible();
  expect(await page.title()).not.toContain("Whitman");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: /Tell us about the gathering/ })).toBeVisible();
});

test("expired and tampered invitations close politely", async ({ page }) => {
  await page.goto(`/invite/${token({ n: "Late Guest", x: Date.now() - 1000 })}`);
  await expect(page.locator("h1")).toContainText("no longer available");
  const t = token({ n: "Someone", x: Date.now() + 864e5 });
  await page.goto(`/invite/${t.slice(0, -2)}xx`);
  await expect(page.locator("h1")).toContainText("no longer available");
  await expect(page.getByRole("link", { name: /Plan an evening/ }).first()).toBeVisible();
});
