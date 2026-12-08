# Repository audit: 28 November 2026

The first audit of `Ejsav/ChefRayGennaro` after it was duplicated from the ChefEric template. It records what the repository was, what the site does, what was decided for each subsystem, and what changed on branch `claude/busy-mendel-upbi03`.

## 1. Identity and isolation

| Item | Value |
|---|---|
| Working directory / git root | `/home/user/ChefRayGennaro` |
| Remote | `origin` → `https://github.com/Ejsav/ChefRayGennaro` |
| Branches on GitHub | `main`, `claude/busy-gates-xt5vhn`, `claude/compassionate-euler-ipz6gr`, `claude/eric-jokl-rebrand-a4wmzc`, `claude/inspiring-ramanujan-ux4o19` (ChefEric history, carried over in the copy), and this branch |
| Starting commit | `3869093` "Make a miniature dining fork the site's cursor" (`main` = this branch at start; clean tree) |
| History | Identical to ChefEric up to that commit: the repository is a full copy, not a fork with its own history |
| Deployment configuration in the repo | None (`.vercel/` ignored, no `vercel.json`). The README named Vercel project `eric-jokl` and domain `chef.ericjokl.com`, both ChefEric's: removed from instructions |
| CI | GitHub Actions `ci.yml`: guard, audit, type-check, lint, build, Playwright |
| Stack | Next.js 15.5 (App Router), React 19.3, TypeScript 5.9, Tailwind 3.4, GSAP 3.15, Lenis 1.3, Zod 4, Playwright 1.56, Node 22, npm 10 |
| Tools in this environment | Node 22.23, ffmpeg/ffprobe, ImageMagick, Chromium 1243; `sharp` 0.35 |

Not touched: `Ejsav/ChefEric`, `Ejsav/Chef` (and its branch `claude/dreamy-cerf-62w2id`), any Vercel project or domain. No deployment was made. Access in this session is scoped to `Ejsav/ChefRayGennaro` only.

## 2. Baseline (before any change)

| Check | Result |
|---|---|
| `npm ci` | ok (372 packages) |
| Guard, type-check, lint, build | all pass |
| `npm run test:e2e` | **162/162 pass** once Playwright is pointed at the installed Chromium. The first run failed on every browser test because the pinned Playwright 1.56 expects a browser build this sandbox does not have. That is an environment issue, not a code failure; fixed with an optional `PW_CHROMIUM_PATH` in `playwright.config.ts` (unused in CI) |
| Screenshots | 8 representative pages × phone 390, tablet 1024, desktop 1440 (session scratchpad; not committed because they show the ChefEric persona) |

Pre-existing failures: none in code. Introduced failures: see §6 for the post-change run.

## 3. What the inherited site did

A luxury private-chef **template** shown under a fictional persona, "Chef Eric Jokl", with a sales funnel selling the template as a $50/month website plan.

- **Persona pages:** home (hero with a transparent Eric cutout, premise, experiences, sample menus, evening planner, gallery strip, voice, close), `/experiences`, `/menus`, `/chef` (six "chapters"), `/gallery`, `/private-dining` with six place pages, `/questions`, `/inquire` (a step-by-step concierge request), `/invite/[token]` (signed private invitations).
- **Sales funnel:** `/your-site`, `/your-site/start`, `/api/website-inquiry`, `content/offer.ts`, `components/sales/*`, the notice bar, the colophon, footer and mobile-bar links.
- **Demo switch** `site.demo`: chef requests were validated and discarded; persona pages noindexed; JSON-LD described the template.
- **Media:** 32 AI-generated images of Eric's likeness in `public/media/`, keyed by slot id; `content/media.ts` held generation prompts.
- **Systems:** prelude, smooth scroll, reveal and parallax, fork cursor, ambient music, telemetry, lead delivery with idempotency and no silent success, rate limiting, CSP and security headers, axe checks in e2e.

## 4. Subsystem decisions

| Subsystem | Decision | Notes |
|---|---|---|
| Next.js app shell, layout, security headers, CSP | **Retain** | Sound; no change needed |
| Design system (tokens, type, motion, tonal studies) | **Retain**, pending the design-system document | `02_DESIGN_SYSTEM_AND_SECTION_STRUCTURE.md` was not accessible (docs/RESOURCES.md); the current system is the interim |
| Home page sections | **Refactor** (done for identity), **redesign** pending the copy deck | Structure stays until the approved section structure arrives |
| Hero | **Rebuilt** | Art-directed `<picture>` (separate desktop and phone assets), head-level LCP preloads per breakpoint, cutout or full-bleed treatment, phone composition keeps text on dark. Verified end to end with a synthetic test image |
| Navigation, header, mobile bar | **Refactored** | Sales actions removed; one action: request an evening |
| Notice bar | **Rebuilt** as the pre-launch preview bar | Disappears (with its height) at launch |
| `/your-site`, sales form, `/api/website-inquiry`, offer, colophon | **Removed** | Eric's web business does not belong on Ray's site |
| Demo switch `site.demo` | **Replaced** by `site.prelaunch` | Prelaunch = noindex everywhere, empty sitemap, no JSON-LD, preview bar. The inquiry is real in both states |
| Chef inquiry (`/inquire`, `/api/inquire`, `lib/leads.ts`) | **Retain** | Demo branch removed; delivers through the lead system with its guarantees intact. Reference prefix `RG-` |
| Private invitations | **Retain** | Copy updated; needs `INVITE_SECRET` |
| Experiences, menus, places, FAQ, chapters, testimonials | **Retain structure, rewrite content** | Content is template material describing the persona; every claim is listed in `docs/FACTS_PENDING.md` |
| Place pages (`/private-dining/*`) | **Under review** | Depend on Ray's real service area (New York, Hamptons, Palm Beach, yachts, islands, aviation are template placeholders) |
| Media system | **Rebuilt** | Central registry (`content/media.ts`) + resolver (`lib/media.ts`) + generated facts (`content/media.generated.json`). No component builds an image path |
| Eric-likeness imagery, AI prompts, Higgsfield batch, photography guide generator | **Removed** | Not authentic photography of Ray |
| Media tooling | **Built** | `media:ingest`, `media:derive`, `media`, `media:shots` (docs/MEDIA.md) |
| Legal pages | **Rewritten** | For a chef's site; marked for counsel review |
| Ambient music | **Retain**, licence unconfirmed | `CONFIRM` in `lib/site.ts` |
| Fork cursor, prelude, motion | **Retain** | Prelude and seal now read Ray's name and initials |
| Guard | **Inverted** | Now fails on ChefEric persona, monogram, storage keys, sales funnel and demo wording |
| Tests | **Updated** | Sales tests removed; prelaunch, identity and inquiry tests rewritten |

## 5. ChefEric identity: inventory and outcome

| Surface | Before | Now |
|---|---|---|
| Name in UI, metadata, OG card, prelude, footer word | "Eric Jokl" / "Chef Eric Jokl" | Read from `site.name` ("Ray Gennaro") |
| Monogram | E·J seal, `EJ` on every photo caption | Initials from `site.initials` (R·G), marked PENDING until Ray's own mark exists |
| Photographs | 32 AI images of Eric + transparent hero cutout | Removed; slots show tonal studies until Ray's photographs are derived |
| Biography and copy | Persona copy naming Eric | Name replaced; content flagged as pending approval |
| Contact, social, email | env-driven, empty | Unchanged (empty until set) |
| Structured data | Template WebSite by Eric | Ray as Person + ProfessionalService, published only after launch |
| Hard-coded URLs and domains | `ericjokl.com` as builder URL; `chef.ericjokl.com` and `eric-jokl` in docs | Builder URL kept for the footer credit only ("Site by Eric Jokl") |
| Storage keys and references | `ej:*`, `EJ-XXXXXX` | `rg:*`, `RG-XXXXXX` |
| Tests and fixtures | Sales and demo assertions | Rewritten |
| Error and status messages | "Demonstration complete…", "Get this website" | Removed |
| Package name | `chef-eric-jokl-template` | `chef-ray-gennaro` |

Eric remains only as the builder: `builder` in `lib/site.ts`, credited in the footer.

## 6. After the change

| Check | Result |
|---|---|
| Identity guard | holds (125 files) |
| Type-check, lint, build | pass, no warnings |
| End-to-end | **133 passed, 0 failed, 2 skipped** (135 tests; the suite shrank from 162 with the sales pages and their tests) |
| Skipped | The two gallery lightbox tests skip, with a stated reason, while fewer than four photographs are derived. They run unchanged once assets exist |
| `npm run media` | 0/40 slots filled; 4 assets registered (hero desktop + phone from 2601491CR, portraits 2601492CR and 260146CR), none derived |
| Media pipeline | Verified end to end on synthetic files outside the repository: ingest (metadata skipped, sha256, EXIF orientation, damaged and unsupported detection, exact and resized duplicates across collections, contact sheets, register decisions preserved on re-run) → derive (crop, orient, sRGB, metadata stripped) → art-directed hero with per-breakpoint `<head>` preloads, rendered at phone and desktop. All synthetic files were removed afterwards |

Introduced by this work and fixed before commit: none outstanding. Pre-existing code failures: none.

## 7. Second pass (same day)

- **Inventory verified.** Complete Drive listings reconcile the historical figures exactly: Paradyse Drop holds 289 photographs and 225 macOS stubs (12.28 GB); the shared folder's 71 photographs are all among them; 218 are additional (docs/RESOURCES.md).
- **First real photograph in the pipeline.** Files under 10 MB do come through the connector. `260145CR-Headshot` (7.6 MB, 4160×6240) was ingested (sha256 `cc24d07a…`), and the hero's desktop and phone assets were derived from it with deliberate crops.
- **New hero treatment, `panel`,** for dark-ground portraits: it stands beside the name and only the frame's edges are feathered. The first attempt used an oval mask that clipped Ray's cheek; it was replaced, because masking the subject alters how he appears.
- **Public repository.** `Ejsav/ChefRayGennaro` is public, so derivatives are git-ignored and the guard fails on any committed photograph without cleared rights. The hero renders locally and in review screenshots, not on any deployment, until the licence is recorded.
- **Content-hashed derivative names** after a stale `next/image` cache served an old test image under a reused URL.
- **Guard gap fixed.** The previous push carried the shared folder's name (which contains "Jokl") in a script comment; the guard had only checked tracked files before the commit. Fixed, and the guard now runs clean on every tracked file.

## 8. Hero candidate 2601491CR (same day)

- Eric supplied `Ray_2601491CR_Hero_Transparent_Lighting.png`: a cutout of candidate 1 with a warm grade, 1365×2048, metadata stripped. Inspected before use: clean alpha mask, no halos, no generative artifacts in the face, embroidery, arms or dish. Its grade cannot yet be compared with the untouched original. Recorded as `edits` on the asset and in the rights register.
- It is now the hero (cutout treatment), shown as delivered: the CSS filter that dimmed cutouts was removed. Only the frame's own cuts (foot and sides) are softened, never the face. The figure stands clear of the hero's foot so the dish stays in view; phones get a separate cap-to-chest crop.
- 260145CR remains registered as the alternative.
- CI: the dependency audit failed on critical Next.js and high Zod advisories (patched: next 15.5.29, zod 4.6.7). The next run reached every step up to the browser install, which failed because `ubuntu-latest` moved to Ubuntu 26.04, unsupported by Playwright 1.56; the runner is pinned to `ubuntu-24.04`.
- Eric chose this image as the home-page hero, with his whole figure seen. Now one asset (`ray-hero`) on every screen: no phone crop, no fades. Only the empty transparent margin is trimmed. The photograph ends at his waist; nothing beyond the frame is generated. Phones give the full figure most of the first screen, with the name just below it.

## 9. Deployment (30 November)

- Vercel project `chefraygennaro` (team `ericjokl32-4410s-projects`) was connected to this repository by Eric on 30 November. Its first production deployment built `main` at `3869093`, the untouched ChefEric copy. Every `*.vercel.app` URL is protected by Vercel login. The October project `chef-ray-gennaro` and the empty `chef-ray-gennaro-mixr` were not touched.
- A preview of this branch was deployed (`dpl_FbS5bgKDxmKfkUsvwZmMrLa2w5ky`, READY).
- At Eric's direction the hero photograph (`ray-hero`) is committed to the public repository before its licence is confirmed; the decision is recorded in `publishBeforeLicence` and the guard accepts that one file. Its rights stay `unknown`. The 260145CR alternatives stay out of git.
- At Eric's direction the branch goes to production through a pull request into `main`. Production remains pre-launch: noindexed, preview bar, login-protected.

## Update, 2026-12-08: the copy deck is implemented

The audit above describes the template as inherited. Since then:

- Every page carries the approved copy deck verbatim (`docs/ray-master/01_WEBSITE_BLUEPRINT/`). The deck overrides earlier drafts, including the "On Location" experience, the template places (Manhattan, Palm Beach, hangars) and the chef "ledger" claims.
- Removed: the prelude, the evening planner (Composer), sample testimonials (Voice), Discretion, Standards and the pinned Archive.
- `/private-dining/*` became `/private-chef/*`, with permanent redirects. Only Connecticut is published. Every other place, and Experience IV, is gated by `site.confirmed` in `lib/site.ts` and answers 404 until Ray confirms it.
- The inquiry asks the deck's ten prompts, adds the collaboration path and a consent step. Delivery still goes through `lib/leads.ts`, which is unchanged: there is no success message without a delivered channel.
- The home film ("Chef in motion") is Ray's own footage, trimmed to exclude guests, with no audio and a pause control.
- Media from the primary Drive folder is reconciled in `docs/media/RECONCILIATION.md`. Facts still awaiting approval are listed in `docs/FACTS_PENDING.md`.
