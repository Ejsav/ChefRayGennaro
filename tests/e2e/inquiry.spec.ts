import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { chromium, directImages, expect, test, type Locator, type Page } from "./fixtures";
import { parsePhone } from "../../lib/phone";
import { parseRecipients, parseSender } from "../../lib/recipients";

// The inquiry (lead generation directive of 2026-12-09): one compact form on
// the home page and on /inquire. Required: full name, a phone number that can
// ring, the type of experience, permission to reply. Email is optional.
//
// Locally and in CI no delivery channel is configured, so lib/leads.ts logs
// each lead and the form reports success. The "delivery" group below starts
// a second server wired to a local stand-in for Resend and a webhook, so real
// deliveries (several recipients, Reply-To, acknowledgments, retries,
// partial and failed delivery, duplicates) are checked end to end.

const PHONE = "(203) 555-2368";
const formOf = (page: Page, placement: "home" | "page") => page.locator(`form[data-placement="${placement}"]`);

async function fillRequired(f: Locator, o: { name?: string; phone?: string; service?: string; consent?: boolean } = {}) {
  await f.getByLabel("Full Name").fill(o.name ?? "Jordan Lee");
  await f.getByLabel("Phone Number").fill(o.phone ?? PHONE);
  if (o.service !== "") await f.getByLabel("Type of Experience").selectOption(o.service ?? "dinner");
  if (o.consent !== false) await f.getByText("Chef Ray may contact me by phone, text or email about this inquiry.").click();
}
const submit = (f: Locator) => f.getByRole("button", { name: "Request My Quote" }).click();
const capture = (page: Page) => {
  const posted: Record<string, unknown>[] = [];
  page.on("request", (r) => { if (r.url().endsWith("/api/inquire") && r.method() === "POST") posted.push(r.postDataJSON()); });
  return posted;
};

// ── Incident of 2026-12-09: real browsers, real autofill ─────────────
// The hidden anti-spam field was named "company". Chrome's address autofill
// (and Safari's, and password managers) filled it, and the form then showed
// "Inquiry sent" without sending anything. These tests drive Chrome's own
// autofill engine through the DevTools protocol, so the regression is caught
// the way a visitor would meet it.

for (const [path, placement] of [["/", "home"], ["/inquire", "page"]] as const) {
  test(`Chrome autofill with a saved company fills only visible fields, and the ${placement} form really sends`, async ({}, info) => {
    test.skip(info.project.name !== "desktop", "one browser engine run is enough");
    // Chrome's autofill engine lives in the full browser, not the headless shell.
    // AutofillShowTypePredictions makes it publish how it classified each field.
    const browser = await chromium.launch({
      ...(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : { channel: "chromium" }),
      args: ["--enable-features=AutofillShowTypePredictions", "--show-autofill-type-predictions"],
    });
    try {
      const context = await browser.newContext({ baseURL: info.project.use.baseURL, reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
      await directImages(context);
      const page = await context.newPage();
      const posted = capture(page);
      await page.goto(path, { waitUntil: "networkidle" });
      const f = formOf(page, placement);
      await f.getByLabel("Full Name").focus();
      const predicted = (name: string) => f.locator(`[name=${name}]`).getAttribute("autofill-prediction");
      // Chrome's own classification. The hidden field must be nothing it would ever fill
      // (it was COMPANY_NAME when the field was called "company").
      await expect.poll(() => predicted("name")).toBe("NAME_FULL");
      expect(await predicted("phone")).toMatch(/^PHONE_/);
      expect(await predicted("email")).toBe("EMAIL_ADDRESS");
      expect(await predicted("hp_field")).toBe("UNKNOWN_TYPE");

      // Where the browser supports it, let Chrome fill the form from a saved
      // address that includes a company, exactly as a visitor picking a suggestion would.
      const cdp = await context.newCDPSession(page);
      await cdp.send("Autofill.enable").catch(() => {});
      const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
      const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: `form[data-placement="${placement}"] input[name=name]` });
      const { node } = await cdp.send("DOM.describeNode", { nodeId });
      const filled = new Promise<{ filledFields: { name: string; value: string }[] }>((r) => cdp.on("Autofill.addressFormFilled", r));
      const triggered = await cdp.send("Autofill.trigger", {
        fieldId: node.backendNodeId,
        address: { fields: [
          { name: "NAME_FULL", value: "Jordan Lee" }, { name: "COMPANY_NAME", value: "Lee Events LLC" }, { name: "PHONE_HOME_WHOLE_NUMBER", value: "2035552368" },
          { name: "EMAIL_ADDRESS", value: "jordan@example.com" }, { name: "ADDRESS_HOME_CITY", value: "Guilford" }, { name: "ADDRESS_HOME_LINE1", value: "1 Main St" },
        ] },
      } as never).then(() => true, () => false); // older Chromium (as pinned in CI) fills only cards over the protocol
      if (triggered) {
        const event = await filled;
        expect(event.filledFields.filter((x) => x.value && !["name", "phone", "email", "location"].includes(x.name))).toEqual([]);
      } else {
        info.annotations.push({ type: "note", description: "This Chromium cannot fill addresses over the protocol; classification checked, visible fields filled by hand." });
        await f.getByLabel("Full Name").fill("Jordan Lee");
        await f.getByLabel("Phone Number").fill("2035552368");
        await f.getByLabel("Email Address").fill("jordan@example.com");
        await f.getByLabel("Event Location").fill("Guilford");
      }
      await expect(f.locator("input[name=hp_field]")).toHaveValue("");
      await expect(f.getByLabel("Phone Number")).toHaveValue("2035552368");
      await f.getByLabel("Type of Experience").selectOption("dinner");
      await f.getByText("Chef Ray may contact me by phone, text or email about this inquiry.").click();
      await submit(f);
      await expect(page.getByTestId("inquiry-sent")).toContainText(/RG-[A-Z0-9]{6}/);
      expect(posted).toHaveLength(1);
      expect(posted[0]).toMatchObject({ name: "Jordan Lee", phone: "2035552368", email: "jordan@example.com", location: "Guilford", hp: "", placement });
      expect(posted[0]!.elapsedMs).toBeGreaterThan(0);
    } finally {
      await browser.close();
    }
  });
}

test("a hidden field filled by an extension still sends the inquiry: the browser never decides it is spam", async ({ page }) => {
  const posted = capture(page);
  await page.goto("/inquire", { waitUntil: "networkidle" });
  const f = formOf(page, "page");
  await fillRequired(f);
  await f.locator("input[name=hp_field]").evaluate((el: HTMLInputElement) => { el.value = "Filled by an extension"; });
  await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toContainText(/RG-[A-Z0-9]{6}/);
  expect(posted).toHaveLength(1);
  expect(posted[0]).toMatchObject({ hp: "Filled by an extension", name: "Jordan Lee" });
});

test("saved but not yet emailed: the visitor is told it was received and saved, never that it was sent", async ({ page }) => {
  await page.route("/api/inquire", (route) => route.fulfill({ json: { ok: true, ref: "RG-SAVED1", status: "saved", acknowledged: false } }));
  await page.goto("/inquire", { waitUntil: "networkidle" });
  const f = formOf(page, "page");
  await fillRequired(f);
  await submit(f);
  const done = page.getByTestId("inquiry-sent");
  await expect(done).toContainText("Inquiry received");
  await expect(done).toContainText(`Your inquiry is saved, and Chef Ray will contact you at ${PHONE}`);
  await expect(done).not.toContainText("have been sent");
  await expect(done).toContainText("RG-SAVED1");
});

test("a labelled test inquiry is never counted as a conversion", async ({ page }) => {
  await page.goto("/inquire", { waitUntil: "networkidle" });
  const f = formOf(page, "page");
  await fillRequired(f, { name: "TEST Delivery Check" });
  await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  const events = await page.evaluate(() => (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer ?? []);
  expect(events.filter((e) => e.event === "inquiry_delivered")).toHaveLength(0);
  expect(events.filter((e) => e.event === "inquiry_submit")).toHaveLength(1);
});

test("a second inquiry after a refresh is a new inquiry, not a duplicate of the first", async ({ page }) => {
  const posted = capture(page);
  for (const name of ["Jordan Lee", "Alex Morgan"]) {
    await page.goto("/inquire", { waitUntil: "networkidle" });
    const f = formOf(page, "page");
    await fillRequired(f, { name });
    await submit(f);
    await expect(page.getByTestId("inquiry-sent")).toContainText(/RG-[A-Z0-9]{6}/);
  }
  expect(posted.map((p) => p.name)).toEqual(["Jordan Lee", "Alex Morgan"]);
  expect(posted[0]!.submissionId).not.toBe(posted[1]!.submissionId);
  // Nothing typed is kept on the device between visits.
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).not.toMatch(/Jordan|Alex|555/);
});

// ── The forms in the browser ──────────────────────────────────────────

test("@devices the home page takes an inquiry with a phone number and no email", async ({ page }) => {
  const posted = capture(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#hero").getByRole("link", { name: "Plan Your Event" }).click();
  await expect(page).toHaveURL(/#request-a-quote$/);
  const f = formOf(page, "home");
  await expect(f).toBeInViewport();
  await expect(page.locator("#quote-title")).toContainText("Tell Chef Ray what you're planning");
  await expect(f.getByTestId("trust-line")).toHaveText("No payment or booking commitment required.");
  await fillRequired(f);
  await submit(f);
  const done = page.getByTestId("inquiry-sent");
  await expect(done).toContainText("Thank you for your inquiry");
  await expect(done).toContainText(`will contact you at ${PHONE} to discuss your event`);
  await expect(done).toContainText(/RG-[A-Z0-9]{6}/);
  await expect(done).not.toContainText("A copy is on its way");
  expect(posted).toHaveLength(1);
  expect(posted[0]).toMatchObject({ name: "Jordan Lee", phone: PHONE, service: "dinner", placement: "home", sourcePage: "/", consent: true });
  expect(posted[0]!.email ?? "").toBe("");
});

test("the home page takes an inquiry with phone, email and every optional detail", async ({ page }) => {
  const posted = capture(page);
  await page.goto("/#request-a-quote", { waitUntil: "networkidle" });
  const f = formOf(page, "home");
  await fillRequired(f, { service: "celebration" });
  await f.getByLabel("Email Address").fill("jordan@example.com");
  await f.getByLabel("Preferred Date").fill("2031-06-14");
  await f.getByLabel("Estimated Guest Count").fill("18");
  await f.getByLabel("Event Location").fill("Guilford");
  await f.getByLabel("Estimated Budget").fill("Around $2,000");
  await f.getByLabel("Additional Details").fill("Our parents' fortieth anniversary. One guest is vegetarian.");
  await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toContainText("Thank you for your inquiry");
  expect(posted[0]).toMatchObject({ email: "jordan@example.com", date: "2031-06-14", guests: "18", location: "Guilford", budget: "Around $2,000", placement: "home" });
});

test("@devices the Plan Your Event page submits with only the required fields and a flexible date", async ({ page }) => {
  const posted = capture(page);
  await page.goto("/menus", { waitUntil: "networkidle" });
  await page.goto("/inquire");
  await expect(page.locator("h1")).toHaveText("Let's plan your next occasion");
  const f = formOf(page, "page");
  await expect(f.getByText("Leave blank if your date is flexible.")).toBeVisible();
  await fillRequired(f, { service: "catering" });
  await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toContainText("Thank you for your inquiry");
  expect(posted[0]).toMatchObject({ service: "catering", placement: "page", sourcePage: "/menus" });
  expect(posted[0]!.date ?? "").toBe("");
});

test("required fields are named; an invalid phone number is refused inline and on the server", async ({ page, request }) => {
  await page.goto("/inquire");
  const f = formOf(page, "page");
  await submit(f);
  await expect(f.getByText("Enter your full name.")).toBeVisible();
  await expect(f.getByText("Enter a valid phone number, such as (203) 555-0123.")).toBeVisible();
  await expect(f.getByText("Choose the type of experience.")).toBeVisible();
  await expect(f.getByText("Please confirm that Chef Ray may contact you about this inquiry.")).toBeVisible();
  await expect(f.getByText(/Enter a valid email/)).toHaveCount(0); // email is optional
  await expect(f.getByLabel("Full Name")).toBeFocused();

  await f.getByLabel("Phone Number").fill("12345");
  await f.getByLabel("Phone Number").blur();
  await expect(f.getByLabel("Phone Number")).toHaveAttribute("aria-invalid", "true");
  await f.getByLabel("Phone Number").fill("203.555.2368");
  await expect(f.getByLabel("Phone Number")).toHaveAttribute("aria-invalid", "false");
  await f.getByLabel("Email Address").fill("not-an-email");
  await f.getByLabel("Email Address").blur();
  await expect(f.getByText("Enter a valid email address, such as name@example.com, or leave it blank.")).toBeVisible();

  for (const phone of ["12345", "555-0100", "(203) 555-0142", "call me", "000-000-0000", "+1 (911) 555-2368"]) {
    const res = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone, service: "dinner", consent: true } });
    expect(res.status(), phone).toBe(422);
    expect((await res.json()).errors.phone).toBe("Enter a valid phone number, such as (203) 555-0123.");
  }
  const noConsent = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone: PHONE, service: "dinner" } });
  expect((await noConsent.json()).errors.consent).toBe("Please confirm that Chef Ray may contact you about this inquiry.");
  const badEmail = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone: PHONE, email: "a@b", service: "dinner", consent: true } });
  expect((await badEmail.json()).errors.email).toMatch(/valid email/);
  const past = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone: PHONE, service: "dinner", date: "2020-01-01", consent: true } });
  expect((await past.json()).errors.date).toBe("Choose a date that hasn't passed, or leave it blank if you're flexible.");
  const badSource = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone: PHONE, service: "dinner", consent: true, sourcePage: "https://evil.example" } });
  expect(badSource.status()).toBe(422);
  const ok = await request.post("/api/inquire", { data: { name: "Jordan Lee", phone: "+1 203-555-2368", service: "dinner", consent: true } });
  expect(ok.status()).toBe(200);
});

test("phone numbers are read in every everyday shape and normalised", () => {
  for (const raw of ["(203) 555-2368", "203-555-2368", "203.555.2368", "2035552368", "1 203 555 2368", "+1 (203) 555-2368", " 203 555 2368 ", "203–555–2368"]) {
    expect(parsePhone(raw), raw).toMatchObject({ ok: true, e164: "+12035552368", display: "(203) 555-2368" });
  }
  expect(parsePhone("203-555-2368 ext. 12")).toMatchObject({ ok: true, ext: "12" });
  expect(parsePhone("+44 20 7946 0958")).toMatchObject({ ok: true, e164: "+442079460958", country: "intl" });
  for (const bad of ["", "12345", "123-456-7890", "203-155-2368", "555-0100", "203-555-0142", "2222222222", "phone", "+1 203 555 23689"]) {
    expect(parsePhone(bad).ok, bad).toBe(false);
  }
});

test("several recipients are trimmed, checked and de-duplicated", () => {
  expect(parseRecipients(" owner@example.com , chef@example.com,OWNER@example.com;; not-an-address \n Chef Ray <chef@example.com>")).toEqual({
    valid: ["owner@example.com", "chef@example.com"],
    invalid: ["not-an-address"],
  });
  expect(parseRecipients("Owner <owner@example.com>, chef@example.com").valid).toEqual(["Owner <owner@example.com>", "chef@example.com"]);
  expect(parseRecipients("").valid).toEqual([]);
  expect(parseSender("leads@example.com", "Chef Ray Gennaro")).toBe("Chef Ray Gennaro <leads@example.com>");
  expect(parseSender("Website <leads@example.com>", "Chef Ray Gennaro")).toBe("Website <leads@example.com>");
  expect(parseSender("not an address", "Chef Ray Gennaro")).toBeNull();
});

test("@devices service, menu, place and press links pre-fill the form, and the choice can be changed", async ({ page }) => {
  await page.goto("/inquire?experience=cooking-with-ray");
  const f = formOf(page, "page");
  await expect(f.getByLabel("Type of Experience")).toHaveValue("lesson");
  await f.getByLabel("Type of Experience").selectOption("dinner");
  await expect(f.getByLabel("Type of Experience")).toHaveValue("dinner");

  await page.goto("/inquire?experience=dinner&location=connecticut");
  await expect(f.getByLabel("Event Location")).toHaveValue("Connecticut");
  await page.goto("/inquire?experience=gift");
  await expect(f.getByLabel("Type of Experience")).toHaveValue("gift");
  // The flagship services (2026-12-10) arrive pre-selected from their pages.
  for (const [q, v] of [["service=wedding", "wedding"], ["service=destination", "destination"], ["experience=private-events", "event"], ["experience=celebrations", "celebration"]] as const) {
    await page.goto(`/inquire?${q}`);
    await expect(f.getByLabel("Type of Experience"), q).toHaveValue(v);
  }

  await page.goto("/inquire?menu=sunday-new-haven");
  await expect(f.getByLabel("Type of Experience")).toHaveValue("dinner");
  const chip = page.getByTestId("menu-prefill");
  await expect(chip).toContainText("Sunday, the New Haven way");
  await chip.getByRole("button", { name: /Remove/ }).click();
  await expect(chip).toHaveCount(0);

  // Press: its own short form; the details become required.
  await page.goto("/inquire?intent=media");
  await expect(f.getByLabel("Type of Experience")).toHaveValue("media");
  await expect(f.getByLabel("Organization")).toBeVisible();
  await expect(f.getByLabel("Preferred Date")).toHaveCount(0);
  await fillRequired(f, { service: "" });
  await submit(f);
  await expect(f.getByText("Briefly describe your request.")).toBeVisible();

  // Home: a link that names a service pre-selects it in the home form.
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Request Catering" }).click();
  await expect(formOf(page, "home").getByLabel("Type of Experience")).toHaveValue("catering");
  await expect(formOf(page, "home")).toBeInViewport();
});

test("a sample menu travels with the lead from the menus page", async ({ page }) => {
  const posted = capture(page);
  await page.goto("/menus");
  await page.getByRole("link", { name: "Request a Menu Like This" }).first().click();
  await page.waitForURL(/\/inquire\?menu=/);
  const f = formOf(page, "page");
  await fillRequired(f, { service: "" });
  await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  expect(posted[0]).toMatchObject({ service: "dinner", menu: expect.any(String), sourcePage: "/menus" });
});

test("a double press sends one request", async ({ page }) => {
  let calls = 0;
  await page.route("/api/inquire", async (route) => {
    calls++;
    await new Promise((r) => setTimeout(r, 600));
    await route.fulfill({ json: { ok: true, ref: "RG-DUP001", status: "delivered", acknowledged: false } });
  });
  await page.goto("/inquire");
  const f = formOf(page, "page");
  await fillRequired(f);
  await f.getByRole("button", { name: "Request My Quote" }).dblclick();
  await expect(page.getByTestId("inquiry-sent")).toContainText("RG-DUP001");
  expect(calls).toBe(1);
});

test("a failed delivery says so and offers the direct route; a retry is counted once", async ({ page }) => {
  let attempt = 0;
  const ids: unknown[] = [];
  await page.route("/api/inquire", (route) => {
    ids.push(route.request().postDataJSON().submissionId);
    return ++attempt === 1
      ? route.fulfill({ status: 503, json: { ok: false, status: "failed" } })
      : route.fulfill({ json: { ok: true, ref: "RG-RETRY1", status: "delivered", acknowledged: false } });
  });
  await page.goto("/inquire?experience=dinner&location=connecticut", { waitUntil: "networkidle" });
  const f = formOf(page, "page");
  await fillRequired(f, { service: "" });
  await submit(f);
  const alert = page.getByTestId("inquiry-failed");
  await expect(alert).toContainText("Your inquiry wasn't sent");
  await expect(alert).not.toContainText("Thank you");
  await expect(page.getByTestId("direct-contact").getByRole("link", { name: /Message @chefraygennaro/ })).toHaveAttribute("href", /ig\.me\/m\/chefraygennaro/);
  await expect(page.getByLabel("Your message")).toHaveValue(/A private dinner in Connecticut\./);
  await expect(page.getByLabel("Your message")).toHaveValue(/\(203\) 555-2368/);
  await alert.getByRole("button", { name: "Try Again" }).click();
  await expect(page.getByTestId("inquiry-sent")).toContainText("RG-RETRY1");
  expect(ids[0]).toBe(ids[1]); // the same submission, so the server can recognise the retry
  const layer = await page.evaluate(() => ((window as unknown as { dataLayer?: { event: string }[] }).dataLayer ?? []).map((e) => e.event));
  expect(layer.filter((e) => e === "inquiry_delivered")).toHaveLength(1);
  expect(layer.filter((e) => e === "inquiry_delivery_failed")).toHaveLength(1);
});

test("the form can be completed with the keyboard alone", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "keyboard path on desktop");
  const posted = capture(page);
  await page.goto("/inquire");
  const f = formOf(page, "page");
  await f.getByLabel("Full Name").focus();
  const at = () => page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.field ?? document.activeElement?.tagName);
  await page.keyboard.type("Riley Chen");
  await page.keyboard.press("Tab"); expect(await at()).toBe("phone");
  await page.keyboard.type("203 555 2368");
  await page.keyboard.press("Tab"); expect(await at()).toBe("email");
  await page.keyboard.press("Tab"); expect(await at()).toBe("service");
  await page.keyboard.press("ArrowDown");
  await expect(f.getByLabel("Type of Experience")).not.toHaveValue("");
  for (const field of ["date", "guests", "location", "budget", "details", "consent"]) {
    await page.keyboard.press("Tab");
    // The native date control steps through month, day and year first.
    for (let i = 0; i < 3 && field !== "date" && (await at()) === "date"; i++) await page.keyboard.press("Tab");
    expect(await at()).toBe(field);
  }
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab"); // the Privacy page link in the consent line
  expect(await page.evaluate(() => document.activeElement?.getAttribute("href"))).toBe("/privacy");
  await page.keyboard.press("Tab");
  expect(await at()).toBe("BUTTON");
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  await expect(page.getByTestId("inquiry-sent").locator("h3")).toBeFocused();
  expect(posted[0]).toMatchObject({ name: "Riley Chen", phone: "203 555 2368", consent: true });
});

test("analytics separate the two forms and never carry personal details", async ({ page }) => {
  await page.goto("/#request-a-quote", { waitUntil: "networkidle" });
  const home = formOf(page, "home");
  await fillRequired(home, { name: "Taylor Quinn" });
  await home.getByLabel("Email Address").fill("taylor@example.com");
  await home.getByLabel("Estimated Budget").fill("$3,500");
  await home.getByLabel("Event Location").fill("Madison");
  await home.getByLabel("Additional Details").fill("Peanut allergy at the table.");
  await submit(home);
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  const events = await page.evaluate(() => (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer ?? []);
  const named = (n: string) => events.filter((e) => e.event === n);
  expect(named("inquiry_start")[0]).toMatchObject({ placement: "home" });
  expect(named("inquiry_submit")[0]).toMatchObject({ placement: "home", service: "dinner" });
  expect(named("inquiry_delivered")).toHaveLength(1);
  expect(named("inquiry_delivered")[0]).toMatchObject({ placement: "home", email_given: true });
  const layer = JSON.stringify(events);
  expect(layer).not.toMatch(/Taylor|taylor@example|555|2368|3,500|Madison|Peanut/);

  await page.goto("/inquire");
  const pageForm = formOf(page, "page");
  await submit(pageForm);
  await fillRequired(pageForm);
  await submit(pageForm);
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  const second = await page.evaluate(() => (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer ?? []);
  expect(second.find((e) => e.event === "inquiry_validation_error")).toMatchObject({ placement: "page", fields: "name,phone,service,consent" });
  expect(second.find((e) => e.event === "inquiry_delivered")).toMatchObject({ placement: "page", email_given: false });
});

test("on phones the sticky bar leads to the home form and steps aside while it is on screen", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "phones only");
  await page.goto("/", { waitUntil: "networkidle" });
  const bar = page.locator("#mobile-bar");
  await page.evaluate(() => window.scrollTo(0, innerHeight * 1.5));
  await expect(bar).toHaveAttribute("aria-hidden", "false");
  await expect(bar.getByRole("link", { name: "Plan Your Event" })).toHaveAttribute("href", "#request-a-quote");
  await page.locator("#request-a-quote form").scrollIntoViewIfNeeded();
  await expect(bar).toHaveAttribute("aria-hidden", "true");
  // The menu keeps the primary action too.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Plan Your Event" })).toBeVisible();
});

test("a typical inquiry takes well under a minute at an ordinary typing pace", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "timed once, on desktop");
  await page.route("/api/inquire", (route) => route.fulfill({ json: { ok: true, ref: "RG-TIMED1", status: "delivered", acknowledged: false } }));
  await page.goto("/inquire");
  const f = formOf(page, "page");
  // About 40 words a minute (300 ms a keystroke) and a pause before each field.
  const think = () => page.waitForTimeout(1200);
  const type = async (label: string, text: string) => { await think(); await f.getByLabel(label).click(); await page.keyboard.type(text, { delay: 300 }); };
  const t0 = Date.now();
  await type("Full Name", "Jordan Lee");
  await type("Phone Number", "203 555 2368");
  await think(); await f.getByLabel("Type of Experience").selectOption("dinner");
  await type("Estimated Guest Count", "12");
  await type("Event Location", "Guilford");
  await think(); await f.getByText("Chef Ray may contact me by phone, text or email about this inquiry.").click();
  await think(); await submit(f);
  await expect(page.getByTestId("inquiry-sent")).toBeVisible();
  const seconds = (Date.now() - t0) / 1000;
  test.info().annotations.push({ type: "typical inquiry (s)", description: seconds.toFixed(1) });
  console.log(`[timing] typical inquiry at ~40 wpm with pauses: ${seconds.toFixed(1)} s`);
  expect(seconds).toBeLessThan(60);
});

// ── Real delivery, against a local stand-in for Resend and a webhook ──────

type Hit = { path: string; key: string | undefined; body: Record<string, unknown> };

test.describe("delivery", () => {
  test.describe.configure({ mode: "serial" });
  let fake: Server | undefined;
  let next: ChildProcess | undefined;
  let base = "";
  let log = "";
  const hits: Hit[] = [];
  const seenKeys = new Map<string, number>();
  let outage = false; // every provider down
  const store = mkdtempSync(join(tmpdir(), "rg-leads-"));
  const stored = (submissionId: string) => JSON.parse(readFileSync(join(store, "leads", `${submissionId}.json`), "utf8"));
  const pending = (submissionId: string) => existsSync(join(store, "pending", submissionId));
  const CRON = "cron-test-secret";

  test.beforeAll(async ({}, info) => {
    test.skip(info.project.name !== "desktop", "delivery runs once, on desktop");
    test.setTimeout(90_000);
    fake = createServer(async (req: IncomingMessage, res) => {
      let raw = "";
      for await (const c of req) raw += c;
      const body = JSON.parse(raw || "{}") as Record<string, unknown>;
      const key = req.headers["idempotency-key"] as string | undefined;
      const path = req.url ?? "";
      hits.push({ path, key, body });
      const text = JSON.stringify(body);
      const n = (seenKeys.get(`${path}${key}`) ?? 0) + 1;
      seenKeys.set(`${path}${key}`, n);
      // Scripted provider behaviour, keyed on the visitor's name.
      let status = outage ? 503 : 200;
      if (path === "/emails" && text.includes("Fail Email")) status = 403;
      if (path === "/hook" && text.includes("Fail Hook")) status = 500;
      if (path === "/emails" && text.includes("Flaky Provider") && n === 1) status = 500;
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(status === 200 ? { id: `fake-${hits.length}` } : { message: status === 403 ? "The domain is not verified." : "Temporary error" }));
    });
    await new Promise<void>((r) => fake!.listen(0, "127.0.0.1", r));
    const fakeUrl = `http://127.0.0.1:${(fake.address() as AddressInfo).port}`;
    const port = 3290;
    base = `http://localhost:${port}`;
    next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
      detached: true, // its own process group, so afterAll stops the server and its workers
      env: {
        ...process.env,
        RESEND_API_KEY: "re_test_not_a_real_key",
        RESEND_API_URL: fakeUrl,
        LEADS_FROM_EMAIL: "leads@example.com",
        LEADS_STORE_DIR: store,
        CRON_SECRET: CRON,
        LEADS_TO_EMAIL: " owner@example.com , chef@example.com,OWNER@example.com, not-an-address ",
        LEADS_WEBHOOK_URL: `${fakeUrl}/hook`,
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    next.stdout!.on("data", (d) => (log += d));
    next.stderr!.on("data", (d) => (log += d));
    for (let i = 0; i < 120; i++) {
      try { if ((await fetch(base)).ok) return; } catch {}
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`delivery server did not start:\n${log}`);
  });

  test.afterAll(async () => {
    if (next?.pid) { try { process.kill(-next.pid, "SIGTERM"); } catch {} }
    await new Promise<void>((r) => (fake ? fake.close(() => r()) : r()));
    rmSync(store, { recursive: true, force: true });
  });

  const run = Date.now().toString(36);
  const send = (data: Record<string, unknown>) =>
    fetch(`${base}/api/inquire`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: PHONE, service: "dinner", consent: true, placement: "home", sourcePage: "/", ...data, submissionId: `${data.submissionId}-${run}` }),
    });
  const since = (n: number) => hits.slice(n);

  test("a phone-only inquiry reaches every recipient once, with no Reply-To and no acknowledgment", async () => {
    const n = hits.length;
    const res = await send({ name: "Jordan Lee", submissionId: "t-phone-only", attribution: { session: { ts: 1, landing: "/?utm_source=instagram&utm_medium=social&utm_campaign=spring", source: "instagram", medium: "social", campaign: "spring", referrer: "https://www.instagram.com/" } } });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, status: "delivered", acknowledged: false });
    const mails = since(n).filter((h) => h.path === "/emails");
    expect(mails).toHaveLength(1);
    const lead = mails[0]!.body;
    expect(lead.to).toEqual(["owner@example.com", "chef@example.com"]);
    expect(lead.from).toBe("Chef Ray Gennaro <leads@example.com>");
    expect(lead).not.toHaveProperty("reply_to");
    expect(lead.subject).toMatch(/^New quote request: Private dinner · Jordan Lee · RG-[A-Z0-9]{6}$/);
    expect(lead.html).toContain('href="tel:+12035552368"');
    expect(lead.text).toContain("Email: Not provided (reply by phone)");
    expect(lead.text).toContain("Preferred date: Not provided (flexible or undecided)");
    expect(lead.text).toContain("Form: Homepage form");
    expect(lead.text).toContain("source: instagram · medium: social · campaign: spring");
    expect(lead.text).toContain("Referrer (this visit): https://www.instagram.com/");
    const hook = since(n).find((h) => h.path === "/hook")!.body;
    expect(hook).toMatchObject({ name: "Jordan Lee", phone: "+12035552368", email: null, service: "dinner", placement: "home", utmSource: "instagram", utmCampaign: "spring" });
    expect(log).toContain("not email addresses; they were skipped");
    // The owners' evidence: the provider's id and a recipient count, never the addresses themselves.
    const ref = String(lead.subject).match(/RG-[A-Z0-9]{6}/)![0];
    await expect.poll(() => log, { timeout: 5_000 }).toMatch(new RegExp(`\\[leads\\] ${ref}: email accepted by Resend \\(id fake-\\d+\\) for 2 recipients`));
    expect(log).not.toMatch(/accepted[^\n]*@/);
  });

  test("with an email: Reply-To is the visitor, an acknowledgment goes to them, and their text is escaped", async () => {
    const n = hits.length;
    const res = await send({ name: "Jane Smith", email: "jane@example.com", details: "<script>alert(1)</script> & a nut allergy", submissionId: "t-with-email" });
    expect(await res.json()).toMatchObject({ ok: true, status: "delivered", acknowledged: true });
    const mails = since(n).filter((h) => h.path === "/emails");
    expect(mails).toHaveLength(2);
    const lead = mails.find((m) => m.key === `lead-t-with-email-${run}`)!.body;
    const ack = mails.find((m) => m.key === `ack-t-with-email-${run}`)!.body;
    expect(lead.reply_to).toBe("jane@example.com");
    expect(lead.html).toContain('href="mailto:jane@example.com');
    expect(lead.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt; &amp; a nut allergy");
    expect(lead.html).not.toContain("<script>alert");
    expect(ack.to).toEqual(["jane@example.com"]);
    expect(ack.reply_to).toEqual(["owner@example.com", "chef@example.com"]);
    expect(ack.subject).toMatch(/^Your inquiry to Chef Ray Gennaro · RG-/);
    expect(ack.text).toContain(`Chef Ray will be in touch at ${PHONE}`);
  });

  test("a temporary provider error is retried once with the same idempotency key", async () => {
    const n = hits.length;
    const res = await send({ name: "Flaky Provider", submissionId: "t-flaky" });
    expect(await res.json()).toMatchObject({ ok: true, status: "delivered" });
    const tries = since(n).filter((h) => h.path === "/emails");
    expect(tries).toHaveLength(2);
    expect(tries.every((t) => t.key === `lead-t-flaky-${run}`)).toBe(true);
  });

  test("lead email refused but the webhook kept it: the visitor is told it arrived; the failure is logged", async () => {
    const res = await send({ name: "Fail Email", email: "fail@example.com", submissionId: "t-partial" });
    expect(res.status).toBe(200);
    // The lead is safe in the webhook, so the visitor's acknowledgment still goes out.
    expect(await res.json()).toMatchObject({ ok: true, status: "partial", acknowledged: true });
    expect(log).toContain("email failed (provider-auth)");
    expect(log).not.toContain("The domain is not verified"); // provider text can quote addresses; only a category is logged
  });

  test("every channel refused: the inquiry is saved, the visitor is told so, and it waits for recovery", async () => {
    const res = await send({ name: "Fail Email Fail Hook", submissionId: "t-failed-1234" });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ ok: true, status: "saved", acknowledged: false });
    const s = stored(`t-failed-1234-${run}`);
    expect(s).toMatchObject({ ref: body.ref, delivery: { state: "pending" } });
    expect(s.delivery.notification.at(-1)).toMatchObject({ outcome: "failed", failure: "provider-auth", recipients: 2 });
    expect(pending(`t-failed-1234-${run}`)).toBe(true);
    // The lead is safe in storage, so its contents are not written to the log.
    expect(log).not.toContain("Fail Email Fail Hook");
    expect(log).not.toContain("re_test_not_a_real_key");
    // This one can never succeed (its name scripts a refusal); stop recovery retrying it so later counts stay exact.
    rmSync(join(store, "pending", `t-failed-1234-${run}`), { force: true });
  });

  test("storage down and every channel refused: a plain failure, and the server log keeps the last copy", async () => {
    writeFileSync(join(store, ".fail"), "");
    try {
      const res = await send({ name: "Fail Email Fail Hook Offline", submissionId: "t-offline-1234" });
      expect(res.status).toBe(503);
      const body = await res.json();
      expect(body).toMatchObject({ ok: false, status: "failed" });
      expect(body.error).toContain("Your inquiry wasn't sent.");
      await expect.poll(() => log, { timeout: 5_000 }).toContain("[leads:undelivered]");
      expect(log).toContain("storage unavailable (other); delivering without a stored copy");
      expect(log).toContain("Fail Email Fail Hook Offline");
    } finally {
      rmSync(join(store, ".fail"), { force: true });
    }
  });

  test("storage down but email works: the inquiry is still delivered", async () => {
    writeFileSync(join(store, ".fail"), "");
    try {
      const res = await send({ name: "Casey Storage", submissionId: "t-nostore-1234" });
      expect(await res.json()).toMatchObject({ ok: true, status: "delivered" });
    } finally {
      rmSync(join(store, ".fail"), { force: true });
    }
  });

  test("an inquiry is stored before delivery, with the provider's id and the recipient count", async () => {
    const res = await send({ name: "Drew Park", email: "drew@example.com", submissionId: "t-stored-1234" });
    const { ref } = await res.json();
    const s = stored(`t-stored-1234-${run}`);
    expect(s).toMatchObject({ schema: 1, ref, test: false, submission: { name: "Drew Park", phone: "+12035552368", email: "drew@example.com", placement: "home" }, delivery: { state: "delivered" } });
    expect(s.delivery.notification[0]).toMatchObject({ outcome: "accepted", recipients: 2, messageId: expect.stringMatching(/^fake-/) });
    expect(s.delivery.acknowledgment[0]).toMatchObject({ outcome: "accepted", recipients: 1 });
    expect(pending(`t-stored-1234-${run}`)).toBe(false);
    const t = await (await send({ name: "TEST Delivery Check", submissionId: "t-test-1234" })).json();
    expect(stored(`t-test-1234-${run}`)).toMatchObject({ ref: t.ref, test: true });
  });

  test("an outage delays an inquiry but never loses it: the recovery job delivers it once", async () => {
    expect((await fetch(`${base}/api/cron/leads`)).status).toBe(401);
    expect((await fetch(`${base}/api/cron/leads`, { headers: { authorization: "Bearer wrong" } })).status).toBe(401);
    outage = true;
    const n = hits.length;
    let saved: { ref: string };
    try {
      saved = await (await send({ name: "Robin Outage", email: "robin@example.com", submissionId: "t-outage-1234" })).json();
      expect(saved).toMatchObject({ ok: true, status: "saved" });
    } finally {
      outage = false;
    }
    expect(pending(`t-outage-1234-${run}`)).toBe(true);
    const k = hits.length;
    const sweep = await (await fetch(`${base}/api/cron/leads`, { headers: { authorization: `Bearer ${CRON}` } })).json();
    expect(sweep.ok).toBe(true);
    expect(sweep.notified).toBeGreaterThanOrEqual(1);
    const mails = since(k).filter((h) => h.path === "/emails" && h.key?.includes("t-outage-1234"));
    expect(mails.map((m) => m.key)).toEqual([`lead-t-outage-1234-${run}`, `ack-t-outage-1234-${run}`]);
    expect(mails[0]!.body.subject).toContain(saved!.ref); // the same reference the visitor was given
    expect(stored(`t-outage-1234-${run}`).delivery.state).toBe("delivered");
    expect(pending(`t-outage-1234-${run}`)).toBe(false);
    // Nothing left: a second sweep sends nothing, and the visitor's retry is answered as a duplicate.
    const m = hits.length;
    await fetch(`${base}/api/cron/leads`, { headers: { authorization: `Bearer ${CRON}` } });
    const again = await (await send({ name: "Robin Outage", email: "robin@example.com", submissionId: "t-outage-1234" })).json();
    expect(again).toMatchObject({ ref: saved!.ref, duplicate: true });
    expect(since(m).filter((h) => h.key?.includes("t-outage-1234"))).toHaveLength(0);
    // During the outage the provider was tried (and retried once) with the same key, so no copy can double up.
    expect(new Set(since(n).filter((h) => h.path === "/emails").filter((h) => h.key?.includes("t-outage-1234")).map((h) => h.key))).toEqual(new Set([`lead-t-outage-1234-${run}`, `ack-t-outage-1234-${run}`]));
  });

  test("a repeated or simultaneous submission is delivered once", async () => {
    const n = hits.length;
    const [a, b] = await Promise.all([send({ name: "Sam Rivera", submissionId: "t-dup" }), send({ name: "Sam Rivera", submissionId: "t-dup" })]);
    const [ja, jb] = [await a.json(), await b.json()];
    expect(ja.ref).toBe(jb.ref);
    const again = await (await send({ name: "Sam Rivera", submissionId: "t-dup" })).json();
    expect(again).toMatchObject({ ref: ja.ref, duplicate: true });
    expect(since(n).filter((h) => h.path === "/emails")).toHaveLength(1);
    expect(since(n).filter((h) => h.path === "/hook")).toHaveLength(1);
  });
  test("a filled hidden field never loses an inquiry: it is delivered, flagged and explained", async () => {
    for (const [field, id] of [["hp", "t-hp"], ["company", "t-legacy-company"]] as const) {
      const n = hits.length;
      const res = await send({ name: "Pat Quinn", submissionId: id, [field]: "Quinn Catering LLC", elapsedMs: 41_000 });
      expect(await res.json()).toMatchObject({ ok: true, status: "delivered" });
      const mail = since(n).find((h) => h.path === "/emails")!.body;
      expect(mail.subject).toMatch(/^\[Possible spam\] New quote request: Private dinner · Pat Quinn · RG-/);
      expect(mail.text).toContain("Flagged as possible spam (still delivered; check before discarding): the hidden anti-spam field was filled");
      expect(since(n).find((h) => h.path === "/hook")!.body).toMatchObject({ possibleSpam: true, name: "Pat Quinn" });
    }
  });

  test("only a filled hidden field submitted faster than a person could is set aside, and that is logged", async () => {
    const n = hits.length;
    const res = await send({ name: "Bot Bot", submissionId: "t-bot", hp: "x", elapsedMs: 300 });
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(since(n)).toHaveLength(0);
    await expect.poll(() => log, { timeout: 5_000 }).toContain(`[leads] ${body.ref}: set aside as automated (hidden field filled, submitted in 300 ms); not delivered`);
  });

  test("every stage is logged with the reference and no personal details", async () => {
    const res = await send({ name: "Morgan Hale", email: "morgan@example.com", submissionId: "t-log", location: "Madison" });
    const { ref } = await res.json();
    await expect.poll(() => log, { timeout: 5_000 }).toContain(`[leads] ${ref}: outcome delivered channels=email,webhook acknowledged=true`);
    const lines = log.split("\n").filter((l) => l.includes(ref));
    expect(lines.join("\n")).toContain(`[leads] ${ref}: received form=home service=dinner email=yes`);
    expect(lines.join("\n")).not.toMatch(/Morgan|Hale|morgan@|Madison|555|2368/);
  });
});
