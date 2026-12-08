# Refinement QA: editorial media excellence (2026-12-08)

Branch `refinement/editorial-media-excellence`, measured against the production baseline `44337de`. Everything below was run in this sandbox on a production build (`next build` + `next start`); nothing here is real-user data.

## Media acceptance gates (directive §23)

| # | Gate | Evidence | Result |
|---|---|---|---|
| 1 | The oil-pour meatball photograph is no longer duplicated on the home page | Production HTML at 44337de rendered `ray-oil-1505` twice (Chef in motion fallback and The food). `tests/e2e/media.spec.ts` maps every rendered image to its original and subject group and fails on any repeat; it was run against the old wiring re-introduced on purpose and failed with "the same photograph (P217)". It passes on this branch. | **Met** |
| 2 | The Chef in motion fallback is independent of the food section | Its own slot, `chef-in-motion-fallback` → `class-reach-107` (Ray at the stove, P159). `scripts/media/dupes.mjs` rule 6 fails if any file outside a section names that section's slot; rule 7 requires this slot to show cooking or teaching and no dish. The e2e test asserts the rendered photograph has no dish family. | **Met** |
| 3 | Celebrations & Gatherings no longer shows cooking-class photography as a celebration | `exp-occasion` → `tent-day-113`: Ray serving from chafing dishes under a tent at an outdoor event (P165). Rule 7 fails if this slot ever takes a class-shoot frame. | **Met** |
| 4 | Cooking With Ray uses semantically correct imagery | `exp-kitchen-lessons` → `class-gathered-134`: a class in progress, participants around the counter, seen from behind (P186). Rule 7 requires a class shoot here. | **Met** |
| 5 | The food section shows genuine culinary diversity | Three dish families, three scales: meatballs (dominant, 4:5), arancini (landscape 5:4), crostini (detail). The fourth family in the clean set, shrimp linguine, carries The Private Table two sections earlier, so it is not repeated. Four to six families need clean exports (`docs/media/CLEAN_EXPORTS.md`). | **Met within the library**; more needs new files |
| 6 | Near-duplicate subjects are gone from prominent consecutive placements | Home page: ten photographs, ten different subject groups, and no two single-image sections in a row from one shoot (rules 2 and 4; rendered check in e2e). Report: `docs/media/DUPLICATION.md`. | **Met** |
| 7 | The gallery no longer implies that several shoots are one evening | "One evening, in N frames" and "to the last espresso" are gone. The page is now "From Ray's kitchen", in four collections, each stating its source (two cooking classes, a studio session, a day outdoors). The studio set is called "One dish, up close", not a sequence, because its file order shows it was not shot in order. | **Met** |
| 8 | No unapproved, watermarked or misleading photograph has been reintroduced | Every placed asset is licensed and approved (`npm run guard` refuses committed derivatives without cleared rights); every placement is classified `use` in the semantic registry (rule 5); no frame from `docs/media/REJECTIONS.md` is placed. | **Met** |
| 9 | Every selected photograph was inspected inside the rendered site | All 36 rendered photographs captured in place at 1440 px and 390 px and reviewed as contact sheets; full pages at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px, with motion on and off. Defects found this way are listed below. | **Met** |
| 10 | The original photography is preserved | Originals stay in `media-work/originals/` (git-ignored, never written to). All 35 originals behind a derivative re-hash to the SHA-256 recorded at derivation; zero mismatches. | **Met** |

The full placement matrix, with source, shoot, rights, authenticity, reasons, composition and the alternatives considered for every placement: `docs/media/PLACEMENT.md`.

## Technical gates (§24)

| Check | Result |
|---|---|
| Identity guard | Holds (190 files). Extended: it now catches the inherited "EJ" favicon (the monogram split across a `<tspan>`), which had shipped to production unnoticed, and refuses any lettered SVG app icon. Proven by restoring the old icon: the guard failed on it. |
| Semantic duplication (`npm run media:dupes`, now part of `npm run check`) | 6 page plans, 39 placements, no violations |
| TypeScript, ESLint, production build | Pass |
| Playwright | 106 passed, 0 failed, 0 skipped (desktop 1440, phone Pixel 7, small phone 320, tablet landscape 1024) |
| Accessibility | axe WCAG 2.2 AA on every page at phone size: no violations (part of the suite) |
| Media integrity | Every placed photograph meets its measured minimum resolution (`PLACEMENT.md`); the tightest is the food dominant frame, 1600 px available against 1574 px needed at 1440 px on a 2× screen |
| Broken links | 13 pages from the sitemap and navigation plus 53 referenced assets: none broken |
| Dependency audit | Production dependencies: 0 vulnerabilities. Development tooling had a critical (`cross-spawn`) and moderate advisories; fixed with a non-breaking `npm audit fix`; now 0 |
| New regression tests | `tests/e2e/media.spec.ts` (rendered repetition, Chef in motion subject, portfolio uniqueness); dupes rules 6 and 7 (slot ownership, semantic fit) |

## Performance (lab, not field)

Playwright with Chrome DevTools throttling, cache disabled, median of three loads. Phone: 390×844 at 3×, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down. Desktop: 1440×900, no throttling. Both builds served locally on the same machine. INP cannot be measured in a lab without real interaction; Total Blocking Time is shown as its usual lab proxy. **No field data was available for this report.** The site mounts Vercel Speed Insights and Analytics (`components/system/Telemetry.tsx`); they report real visitors once enabled for the project in Vercel, which was not verified here.

| Page | LCP ms (before → after) | CLS | TBT ms | Transfer KB |
|---|---|---|---|---|
| Phone, home | 1120 → 1132 | 0 → 0 | 173 → 194 | 332 → 322 |
| Phone, portfolio | 1128 → 1108 | 0 → 0 | 126 → 191 | 550 → 468 |
| Phone, experiences | 956 → 968 | 0 → 0 | 196 → 151 | 341 → 319 |
| Desktop, home | 184 → 208 | 0 → 0 | 0 → 3 | 407 → 422 |
| Desktop, portfolio | 180 → 172 | 0 → 0 | 0 → 0 | 597 → 681 |
| Desktop, experiences | 184 → 164 | 0 → 0 | 0 → 0 | 400 → 389 |

Every page stays well inside "good" (LCP ≤ 2.5 s, CLS ≤ 0.1). Differences of a few tens of milliseconds are within run-to-run noise. The desktop portfolio transfers more because it now shows 16 photographs instead of 12, and the teaching collection opens with two large frames.

## Visual QA: defects found and fixed

| Defect | Where | Fix |
|---|---|---|
| The production favicon was the ChefEric "EJ" monogram | every page | Replaced by Ray's own logo (`app/icon.png`, `app/apple-icon.png`), resized only; guard extended |
| Placeholder R·G seals repeated in header, footer, menu cards and invitations | site-wide | Header: the wordmark alone. Footer and invitations: Ray's logo as a heritage mark. Menu cards: removed |
| Wordmark collided with the navigation at 1024 px (0 px gap) | header | Full navigation from 1280 px; below that, the menu button. Minimum gap now 180 px |
| The portfolio was not in the navigation | header, footer | Added: "Portfolio" / "From Ray's Kitchen" |
| Half-empty last row in a portfolio collection | /gallery, desktop | Rows are now balanced: every row fills the width, and scale varies between collections |
| The phone contact sheet scrambled the order of a set | /gallery, phone | A set of one subject uses a grid that reads across |
| Straight apostrophe set loose in the display face ("Ray 's") | /gallery title | Typographic apostrophe |
| The second experience card, peeking into view on phones, stayed invisible with motion on | home, phone | The rail reveals as one piece |
| Menu photograph labels duplicated the portfolio's name | /menus | Distinct labels |
| Stale alt text and labels after re-casting photographs | experiences, /chef, /menus | Rewritten to describe what each photograph shows |

Hero (2601491 portrait, §12): reviewed at all eight widths; unchanged, as directed. On phones it uses its own head-and-chest crop, so the face stays large and the embroidered name readable.

## Not done, and why

| Item | Status |
|---|---|
| Inquiry delivery | **Blocked.** Neither Vercel project has environment variables, so `/inquire` cannot deliver and, by design, never claims success. Needed: `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL` (optionally `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET`), and for display `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM`. See `docs/OPERATIONS.md`. Credentials were not requested or handled here. |
| Four to six dish families; a home-kitchen photograph for The Private Table | **Needs clean exports**: `docs/media/CLEAN_EXPORTS.md` |
| Chef in motion film | Derived and ready, but its rights are unconfirmed; the still photograph stands in |
| Facts still open (family restaurant, restaurant history, current availability, privacy review, music licence, the logo's own words) | `docs/FACTS_PENDING.md` |
| Footer line "Travel considered by arrangement." | Kept from the approved deck. It invites a request and claims no service; travel pages stay gated |

## Steering update of 2026-12-08: research collection and gated content

The new Drive collection (`docs/media/RESEARCH_COLLECTION.md`) and its twelve research documents were reconciled before the media and content architecture was treated as complete.

| Check | Result |
|---|---|
| Higher-resolution originals for the twelve priority crops | None in Drive. ORB matching against every photograph in the master folders found no equivalent: originals must come from Ray's phone |
| Crops registered | 13 (12 priority, plus B006-04 fried burrata), all `rights: "unknown"`, `approval: "pending"`; ingest 269 → 282 records, none lost; sha256 of every file matches its batch registry |
| Screenshot crops in large-format slots | None. `npm run media:dupes` rule 8 forbids it; measured in the review build, the largest rendered crop is 578 CSS px (portfolio) against about 700 px of source |
| Lightbox | Never enlarges a photograph beyond its own pixels |
| Proposed art direction (4 slots) | Checked as if live: no repeated photograph or subject on any page |
| Gated copy and sections | Built, all eight switches off (superseded 2026-12-08: switches removed, see `docs/EXECUTIVE.md`) |
| Deployable build | Shows none of it: `tests/e2e/research-gates.spec.ts` (now `publication.spec.ts`) checked the switches, 15 phrases on /chef, /experiences and /gallery, and every image on six pages against approval and rights |
| Review build | `NEXT_PUBLIC_REVIEW=1`, local only (refused on Vercel and in CI), noindexed, *Review build · Not for publication* bar, pending photographs tagged |
| Defect found in review and fixed | The chapter caption overlaid the archival print's own lettering: assets can now be marked `uncaptioned` |
| `npm run check` | Pass |
| Playwright (desktop, phone, small phone, tablet) | 109 / 109 |
