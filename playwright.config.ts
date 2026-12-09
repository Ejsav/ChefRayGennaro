import { defineConfig, devices } from "@playwright/test";

// End-to-end checks against the production build. Run `npm run build`
// first; the server starts automatically. Reduced motion keeps runs
// deterministic (no smooth scroll, no entrance timing).
// Four widths: desktop runs everything; a modern phone runs the pages, the
// accessibility scan and the inquiry forms; the smallest phone (320px) and a
// tablet in landscape check every page for layout faults, and the tablet
// also submits both inquiry forms (tests tagged @devices).
const PORT = 3200;
export const INVITE_SECRET = "e2e-invite-secret";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    contextOptions: { reducedMotion: "reduce" },
    trace: "retain-on-failure",
    // Optional: point at a pre-installed Chromium when the pinned Playwright's
    // own browser is not installed (e.g. a cloud sandbox). Unset in CI.
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    env: { INVITE_SECRET, LEGACY_REDIRECT_ORIGIN: "https://official.example", LEGACY_API_ORIGIN: `http://127.0.0.1:${PORT}` },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] }, testMatch: /(pages|sales|inquiry)\.spec/ },
    { name: "small-phone", use: { ...devices["Pixel 7"], viewport: { width: 320, height: 640 } }, testMatch: /pages\.spec/, grep: /renders cleanly/ },
    { name: "tablet-landscape", use: { ...devices["Desktop Chrome"], viewport: { width: 1024, height: 768 }, hasTouch: true }, testMatch: /(pages|inquiry)\.spec/, grep: /renders cleanly|@devices/ },
  ],
});
