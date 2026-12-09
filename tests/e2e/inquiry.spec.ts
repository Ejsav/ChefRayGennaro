import { expect, test, type Page } from "./fixtures";

// The inquiry in three stages (copy and conversion pass, 2026-12-09):
// the event, optional details, then contact and consent.
const next = (page: Page) => page.getByRole("button", { name: "Continue" }).click();
const heading = (page: Page) => page.locator("main h2").first();

test("an inquiry takes three stages and is delivered with a reference", async ({ page }) => {
  const posted: Record<string, unknown>[] = [];
  page.on("request", (r) => { if (r.url().endsWith("/api/inquire") && r.method() === "POST") posted.push(r.postDataJSON()); });

  await page.goto("/menus", { waitUntil: "networkidle" });
  await page.goto("/inquire");
  await expect(page.locator("h1")).toContainText("Let's plan");
  await expect(page.locator("h1")).toContainText("your experience.");
  await expect(page.getByText("Chef Ray can discuss menu ideas, availability and pricing with you before anything is confirmed.").first()).toBeVisible();
  await expect(page.getByText("Step 1 of 3")).toBeVisible();
  await expect(heading(page)).toHaveText("Tell us about your event.");
  await expect(page.getByTestId("trust-line")).toHaveText("Submitting an inquiry does not confirm a booking or require payment.");

  // Stage 1: specific errors, then the four answers.
  await next(page);
  await expect(page.getByText("Choose the kind of experience you have in mind.")).toBeVisible();
  await expect(page.getByText("Enter the town or area where the event will take place.")).toBeVisible();
  await expect(page.getByText("Enter an estimated number of guests.")).toBeVisible();
  await page.getByText("Celebration or special occasion", { exact: true }).click();
  await page.getByText("I have a date", { exact: true }).click();
  await next(page);
  await expect(page.getByText("Choose a date that hasn't passed, or select flexible dates.")).toBeVisible();
  await page.getByText("My dates are flexible", { exact: true }).click();
  await page.getByLabel("Where will the event take place?").fill("Guilford");
  await page.getByLabel("How many guests are you expecting?").fill("14");
  await next(page);

  // Stage 2: every field optional; the details reach the summary.
  await expect(page.getByText("Step 2 of 3")).toBeVisible();
  await expect(heading(page)).toHaveText("Help Chef Ray plan the menu.");
  await page.getByLabel("What's the occasion?").fill("My parents' fortieth anniversary.");
  await page.getByText("I'd like guidance", { exact: true }).click();
  await next(page);

  // Stage 3: contact, consent, send.
  await expect(page.getByText("Step 3 of 3")).toBeVisible();
  await expect(heading(page)).toHaveText("Where should Chef Ray reply?");
  await expect(page.getByTestId("inquiry-summary")).toContainText("A celebration in Guilford, flexible dates, for 14 guests.");
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address, such as name@example.com.")).toBeVisible();
  await expect(page.getByText("Please confirm that Chef Ray may contact you about this inquiry.")).toBeVisible();
  await page.getByLabel("Your name").fill("Alex Morgan");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByText("Chef Ray may contact me about this inquiry.").click();
  await page.getByRole("button", { name: "Send My Inquiry" }).click();

  const done = page.getByRole("status");
  // Locally and in CI no channel is configured, so lib/leads.ts logs the
  // lead and reports success; on production without a channel the form
  // prepares a direct message instead and never submits.
  await expect(done).toContainText("Your inquiry is in.");
  await expect(done).toContainText(/RG-[A-Z0-9]{6}/);
  await expect(done).toContainText("does not confirm a booking or require payment");
  expect(posted[0]).toMatchObject({ form: "celebration", location: "Guilford", guests: "14", sourcePage: "/menus", consent: true });
});

test("the draft keeps only the shape of the event, never contact or dietary details", async ({ page }) => {
  await page.goto("/inquire");
  await page.getByText("Private dinner", { exact: true }).click();
  await page.getByText("Just exploring", { exact: true }).click();
  await page.getByLabel("Where will the event take place?").fill("Madison");
  await page.getByLabel("How many guests are you expecting?").fill("6");
  await next(page);
  await page.getByLabel("Food preferences or dietary needs").fill("Shellfish allergy");
  await next(page);
  await page.getByLabel("Your name").fill("Jordan Lee");
  await page.getByLabel("Email").fill("jordan@example.com");
  const draft = await page.evaluate(() => localStorage.getItem("rg:inquiry-draft") ?? "");
  expect(draft).toContain("Madison");
  expect(draft).not.toMatch(/Jordan|jordan@example\.com|Shellfish/);

  await page.reload();
  await expect(page.getByText("Welcome back")).toBeVisible();
  await expect(page.getByText("Contact details and dietary notes are never saved.")).toBeVisible();
  await page.getByRole("button", { name: "Start over" }).click();
  expect(await page.evaluate(() => localStorage.getItem("rg:inquiry-draft"))).toBeNull();
});

test("press, community and collaboration requests take a two-stage path", async ({ page }) => {
  await page.goto("/inquire");
  await page.getByRole("button", { name: "Use the shorter form" }).click();
  await expect(heading(page)).toHaveText("Tell us about the project.");
  await expect(page.getByText("Step 1 of 2")).toBeVisible();
  await page.getByLabel("Organization or project").fill("A food festival");
  await page.getByLabel("What do you have in mind?").fill("A cooking demonstration on the main stage.");
  await next(page);
  await expect(page.getByText("Step 2 of 2")).toBeVisible();
  await expect(page.getByLabel("Contact name")).toBeVisible();

  await page.goto("/inquire?intent=media");
  await expect(heading(page)).toHaveText("Tell us about the project.");
  await expect(page.getByLabel("What do you have in mind?")).toHaveValue("A press or media request");
});

test("experience, menu and place links pre-fill the inquiry, with a way to change", async ({ page }) => {
  await page.goto("/inquire?experience=cooking-with-ray");
  await expect(page.locator('input[value="lesson"]')).toBeChecked();
  await page.goto("/inquire?experience=dinner&location=connecticut");
  await expect(page.locator('input[value="dinner"]')).toBeChecked();
  await expect(page.locator('[data-field="location"]')).toHaveValue("Connecticut");

  await page.goto("/inquire?menu=sunday-new-haven");
  await expect(page.locator('input[value="dinner"]')).toBeChecked();
  const chip = page.getByTestId("menu-prefill");
  await expect(chip).toContainText("Sunday, the New Haven way");
  await page.getByText("Celebration or special occasion", { exact: true }).click();
  await page.getByText("My dates are flexible", { exact: true }).click();
  await page.getByLabel("Where will the event take place?").fill("Hamden");
  await page.getByLabel("How many guests are you expecting?").fill("20");
  await next(page);
  await next(page);
  await expect(page.getByTestId("inquiry-summary")).toContainText("A celebration in Hamden");
  await page.getByRole("button", { name: "Edit your event" }).click();
  await chip.getByRole("button", { name: /Change/ }).click();
  await expect(chip).toHaveCount(0);
});

test("a sample menu travels with the lead", async ({ page }) => {
  let body: Record<string, unknown> | null = null;
  await page.route("/api/inquire", async (route) => { body = route.request().postDataJSON(); await route.fulfill({ json: { ok: true, ref: "RG-TEST01" } }); });
  await page.goto("/menus");
  await page.getByRole("link", { name: "Request a Menu Like This" }).first().click();
  await page.waitForURL(/\/inquire\?menu=/);
  await page.getByText("My dates are flexible", { exact: true }).click();
  await page.getByLabel("Where will the event take place?").fill("Branford");
  await page.getByLabel("How many guests are you expecting?").fill("10");
  await next(page);
  await next(page);
  await page.getByLabel("Your name").fill("Sam Rivera");
  await page.getByLabel("Email").fill("sam@example.com");
  await page.getByText("Chef Ray may contact me about this inquiry.").click();
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByRole("status")).toContainText("RG-TEST01");
  expect(body).toMatchObject({ form: "dinner", menu: expect.any(String), sourcePage: "/menus" });
});

test("a failed delivery says so and offers the direct route, never a false success", async ({ page }) => {
  await page.route("/api/inquire", (route) => route.fulfill({ status: 503, json: { ok: false } }));
  await page.goto("/inquire?experience=dinner&location=connecticut");
  await page.getByText("My dates are flexible", { exact: true }).click();
  await page.getByLabel("How many guests are you expecting?").fill("8");
  await next(page);
  await next(page);
  await page.getByLabel("Your name").fill("Alex Morgan");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByText("Chef Ray may contact me about this inquiry.").click();
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  const alert = page.locator("main [role=alert]");
  await expect(alert).toContainText("Your inquiry wasn't sent.");
  await expect(alert).not.toContainText("is in");
  await expect(page.getByTestId("direct-contact").getByRole("link", { name: /Message @chefraygennaro/ })).toHaveAttribute("href", /ig\.me\/m\/chefraygennaro/);
  await expect(page.getByLabel("Your message")).toHaveValue(/A private dinner in Connecticut/);
});

test("analytics events carry no personal or dietary details", async ({ page }) => {
  await page.route("/api/inquire", (route) => route.fulfill({ json: { ok: true, ref: "RG-TEST02" } }));
  await page.goto("/inquire?experience=dinner&location=connecticut");
  await page.getByText("My dates are flexible", { exact: true }).click();
  await page.getByLabel("How many guests are you expecting?").fill("8");
  await next(page);
  await page.getByLabel("Food preferences or dietary needs").fill("Peanut allergy");
  await next(page);
  await page.getByLabel("Your name").fill("Taylor Quinn");
  await page.getByLabel("Email").fill("taylor@example.com");
  await page.getByLabel("Phone").fill("2035550100");
  await page.getByText("Chef Ray may contact me about this inquiry.").click();
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByRole("status")).toContainText("RG-TEST02");
  const layer = JSON.stringify(await page.evaluate(() => (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []));
  for (const event of ["inquiry_start", "inquiry_stage_complete", "inquiry_submit", "inquiry_delivered"]) expect(layer).toContain(event);
  expect(layer).not.toMatch(/Taylor|taylor@example|2035550100|Peanut|Connecticut/);
});

test("the API rejects incomplete requests with specific messages and requires consent", async ({ request }) => {
  const res = await request.post("/api/inquire", { data: { name: "x" } });
  expect(res.status()).toBe(422);
  const body = await res.json();
  expect(body.errors.email).toBe("Enter a valid email address, such as name@example.com.");
  const noConsent = await request.post("/api/inquire", {
    data: { role: "host", form: "dinner", location: "Guilford", dateMode: "flexible", guests: "8", name: "Alex Morgan", email: "alex@example.com" },
  });
  expect(noConsent.status()).toBe(422);
  expect((await noConsent.json()).errors.consent).toBe("Please confirm that Chef Ray may contact you about this inquiry.");
  const badSource = await request.post("/api/inquire", {
    data: { role: "host", form: "dinner", location: "Guilford", dateMode: "flexible", guests: "8", name: "Alex Morgan", email: "alex@example.com", consent: true, sourcePage: "https://evil.example" },
  });
  expect(badSource.status()).toBe(422);
});

test("the API refuses a past date", async ({ request }) => {
  const res = await request.post("/api/inquire", {
    data: { role: "host", form: "dinner", location: "Guilford", dateMode: "exact", date: "2020-01-01", guests: "8", name: "Alex Morgan", email: "alex@example.com", consent: true },
  });
  expect(res.status()).toBe(422);
  expect((await res.json()).errors.date).toBe("Choose a date that hasn't passed, or select flexible dates.");
});
