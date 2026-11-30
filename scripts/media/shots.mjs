#!/usr/bin/env node
// Screenshots for reviewing compositions on the real page: the hero (and any
// other paths given) at phone, tablet and desktop sizes.
//   npm run build && npm start      (in another terminal; or set SHOTS_URL)
//   npm run media:shots -- [/path ...] [--out <dir>]
// Writes media-work/shots/<size>-<page>.png (ignored by git). Set
// PW_CHROMIUM_PATH to use an installed Chromium instead of Playwright's own.
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "@playwright/test";

const root = resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const oi = args.indexOf("--out");
const out = resolve(oi >= 0 ? args.splice(oi, 2)[1] : join(root, "media-work/shots"));
const pages = args.length ? args : ["/"];
const base = process.env.SHOTS_URL || "http://localhost:3000";
const sizes = { phone: [390, 844], tablet: [1024, 768], desktop: [1440, 900] };

mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
for (const [name, [width, height]] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const file = join(out, `${name}-${path === "/" ? "home" : path.slice(1).replace(/\//g, "_")}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  }
  await ctx.close();
}
await browser.close();
