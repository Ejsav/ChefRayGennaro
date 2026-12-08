import { expect, test, type Page } from "@playwright/test";

// The inquiry follows the copy deck's exact prompt order (13. INQUIRE).
const next = (page: Page) => page.getByRole("button", { name: "Continue" }).click();
const heading = (page: Page) => page.locator("h2").first();

test("an inquiry follows the deck's order and is delivered with a reference", async ({ page }) => {
  await page.goto("/inquire");
  await expect(page.locator("h1")).toContainText("Tell us about");
  await expect(heading(page)).toHaveText("First, who's reaching out?");
  await page.getByText("I'm hosting", { exact: true }).click(); // auto-advances
  await expect(heading(page)).toHaveText("What are you thinking about?");
  await page.getByText("A celebration", { exact: true }).click();
  await expect(heading(page)).toHaveText("Where would it happen?");
  await next(page);
  await expect(page.getByText("Please complete this field.")).toBeVisible();
  await page.locator('[data-field="location"]').fill("Guilford");
  await next(page);
  await expect(heading(page)).toHaveText("Do you have a date in mind?");
  await page.getByText("Exact date", { exact: true }).click();
  await next(page);
  await expect(page.getByText("Select a future date, or choose flexible dates.")).toBeVisible();
  await page.getByText("Flexible dates", { exact: true }).click();
  await next(page);
  await expect(heading(page)).toHaveText("How many people would gather?");
  await page.locator('[data-field="guests"]').fill("About 14");
  await next(page);
  await expect(heading(page)).toHaveText("Tell us a little about the occasion.");
  await page.locator('[data-field="occasion"]').fill("My parents' fortieth anniversary.");
  await next(page);
  await expect(heading(page)).toHaveText("Any food preferences or dietary needs we should know?");
  await next(page);
  await expect(heading(page)).toHaveText("Is there a budget range you'd like us to keep in mind?");
  await page.getByText("I'd like guidance").click();
  await next(page);
  await expect(heading(page)).toHaveText("Who can we get back to?");
  await page.locator('[data-field="name"]').fill("Alex Morgan");
  await page.locator('[data-field="email"]').fill("alex@");
  await next(page);
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.locator('[data-field="email"]').fill("alex@example.com");
  await next(page);
  await expect(heading(page)).toHaveText("Anything else?");
  await next(page);
  await expect(heading(page)).toHaveText("Here's what you told us.");
  await expect(page.locator("p.font-display.italic").first()).toContainText("A celebration in Guilford, dates flexible, for About 14");
  await expect(page.getByText("No payment is collected through this form.")).toBeVisible();
  await page.getByRole("button", { name: "Send my inquiry" }).click();
  await expect(page.getByText("Please complete this field.")).toBeVisible(); // consent
  await page.getByText("I agree to be contacted about this inquiry").click();
  await page.getByRole("button", { name: "Send my inquiry" }).click();
  const done = page.getByRole("status");
  // Locally and in CI no channel is configured, so lib/leads.ts logs the
  // lead and reports success; on production it would fail loudly instead.
  await expect(done).toContainText("Your inquiry is in.");
  await expect(done).toContainText(/RG-[A-Z0-9]{6}/);
  await expect(done).toContainText("does not confirm availability or a booking");
});

test("a collaboration takes the fast path", async ({ page }) => {
  await page.goto("/inquire");
  await page.getByText("I'm asking about a collaboration").click();
  await expect(heading(page)).toHaveText("What's the opportunity?");
  await expect(page.getByText(/\/ 04/)).toBeVisible();
  await page.locator('[data-field="organisation"]').fill("A food festival");
  await page.locator('[data-field="project"]').fill("A cooking demonstration on the main stage.");
  await next(page);
  await page.locator('[data-field="name"]').fill("Sam Lee");
  await page.locator('[data-field="email"]').fill("sam@example.com");
  await next(page);
  await expect(page.getByRole("button", { name: "Send collaboration inquiry" })).toBeVisible();
});

test("experience, menu and place links pre-fill the inquiry", async ({ page }) => {
  await page.goto("/inquire?experience=cooking-with-ray");
  await page.getByText("I'm hosting", { exact: true }).click();
  await expect(page.locator('input[value="lesson"]')).toBeChecked();
  await page.goto("/inquire?menu=sunday-new-haven");
  await page.getByText("I'm hosting", { exact: true }).click();
  await expect(page.locator('input[value="dinner"]')).toBeChecked();
  await page.goto("/inquire?experience=dinner&location=connecticut");
  await page.getByText("I'm hosting", { exact: true }).click();
  await expect(heading(page)).toHaveText("What are you thinking about?");
  await next(page);
  await expect(page.locator('[data-field="location"]')).toHaveValue("Connecticut");
});

test("the API rejects incomplete requests and requires consent", async ({ request }) => {
  const res = await request.post("/api/inquire", { data: { name: "x" } });
  expect(res.status()).toBe(422);
  const body = await res.json();
  expect(body.errors.email).toBe("Enter a valid email address.");
  const noConsent = await request.post("/api/inquire", {
    data: { role: "host", form: "dinner", location: "Guilford", dateMode: "flexible", guests: "8", name: "Alex Morgan", email: "alex@example.com" },
  });
  expect(noConsent.status()).toBe(422);
  expect((await noConsent.json()).errors.consent).toBeTruthy();
});

test("the API refuses a past date", async ({ request }) => {
  const res = await request.post("/api/inquire", {
    data: { role: "host", form: "dinner", location: "Guilford", dateMode: "exact", date: "2020-01-01", guests: "8", name: "Alex Morgan", email: "alex@example.com", consent: true },
  });
  expect(res.status()).toBe(422);
  expect((await res.json()).errors.date).toBe("Select a future date, or choose flexible dates.");
});
