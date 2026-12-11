# Chef Ray Gennaro: executive record

The one document for the state of the site: what it says and why, where each fact comes from, which photographs are published under whose permission, what is offered today and what is history, and what still depends on someone. Written for the release of 2026-12-08, under Eric's directive of that date ("GOD MODE: definitive digital flagship"). It replaces `docs/RESEARCH_GATES.md` (removed in this release); `docs/FACTS_PENDING.md` remains the earlier, row-by-row classification.

## 1. Decisions already made (not to be asked again)

| Decision | By, when | Where it is recorded |
|---|---|---|
| Ray's supplied photographs may be published on his site; the directive is the owner-supplied publication permission | Eric, 2026-12-08 (directive §02) | `AUTHORIZED` in `content/media.ts`; every research crop's `rightsNote` |
| Ray holds website rights to the Stealth Paradyse Studios photographs | Eric, 2026-12-08 | each Paradyse asset's `rightsNote` |
| Publish the documented record with attribution, rather than hiding sections behind confirmation switches | Eric, 2026-12-08 (directive §09) | `content/research.ts`; the research switches were removed from `lib/site.ts` |
| Merge the tested work to `main` and deploy to the existing Vercel project | Eric, 2026-12-08 (directive §03) | §9 below |
| The site is launched (`site.prelaunch` false outside a local review build) | Eric, 2026-12-08 | `lib/site.ts` |

## 2. Research method and its limits

- **Read in full:** the four Drive folders already ingested (Paradyse Drop, primary master, original professional, research collection with its twelve registry and evidence documents), `docs/ray-master/` (including the research report of 2026-12-06 and its fact register), and the new "additional image collection" folder (`1_p__sXDQVtfOD_mIScKjpbHyBXUoIxql`).
- **The five URLs in the directive, and further coverage:** this environment's network allows only Google Drive, and the request to allow the publishers' hosts was rejected by the environments service. The pages were therefore read through a search index (titles, dates, authors and the passages the index returns), not opened directly. Every source records this in its `read` field (`content/research.ts`). The copy uses only what those passages state; where only a title was available (the Community Access episode), only the title is used.
- **Smallest action to close the gap:** allow `www.nhregister.com`, `patch.com`, `www.legacy.com`, `www.consigliosrestaurant.com`, `music.amazon.co.uk`, `www.courant.com` and `www.yahoo.com` in this repository's cloud environment (Settings → environment → network), then re-read each page against its summary in `content/research.ts`.

## 3. Source database

The machine-readable database is `sources` in `content/research.ts` (id, outlet, title, date, author, URL, kind, how it was read). Summary:

| Id | Source | Date | Supports |
|---|---|---|---|
| courant | Hartford Courant, Pam McLoughlin, "A CT chef is dubbed the Michael Jordan of cooking…" (syndicated copy) | 2025-12-14 | Johnson & Wales graduate; Chef Ray's Gourmet; in-home dinners with his own equipment, up to twenty guests, kitchen left clean; classes at The Kitchen Company (North Haven) and demonstrations at Consiglio's; meals for firefighters |
| register | New Haven Register, "At $1,000 per person, this CT chef will cook for you on a private island" | 2021 | On the line at Gennaro's Ristorante D'Amalfi as a child; Christina's Cafe from his father after college; Waverly Inn (Chester), La Foresta (Killingworth), Consiglio's; private chef around the country; the 2021 island concept (historical) |
| patch | Patch, "New Haven Chef Starts High-End Private Dining Service" | 2021 | Summary of the Register |
| news12 | News 12 Connecticut, Lori Golias, Michelina's Apizza & Ristorante | 2025-03-20 | Ray's menu at Michelina's on State Street: American, Spanish and Italian |
| vinniePenn | The Vinnie Penn Project (iHeart), "L'Ora Italiana: Chef Ray" | 2025-01-31 | Radio appearance |
| communityAccess | Community Access, "Connecticut Food and Fire" | — | Title only |
| edible | Edible Nutmeg, "Fumo Burrata Fritta" (Ray has a contributor page) | — | Published recipe |
| chronicle | The Chronicle (Willimantic), "Made Fresh With Love…" | — | CT Food & Fire Project begun in 2020; a donation fed a whole crew; Willimantic deliveries; aim to reach every department |
| wtnh | WTNH, "Connecticut chef donates meals to fallen firefighter's former station" | — | Three-course dinner to New Haven's Hill Station |
| consiglios | Consiglio's Restaurant, cooking classes | listings 2026; winter 2027 dates as of 2026-12-06 | Demonstrations: four-course dinner, demonstration, recipe booklet, $85 (Consiglio's price); dates; class menus |
| obituary | Gennaro Aurioso obituary (New Haven Register / Legacy; North Haven Funeral Home) | 2013 | Ray's father, Chef Gennaro: born in Amalfi; his restaurants. Used for nothing else |
| stateRecord | Connecticut Secretary of the State | 2021-05-24 | CHEF RAY GENNARO LLC registered |
| rayPosts | Ray's Instagram (@chefraygennaro), via the research collection | 2024–2025 | Biography (Johnson & Wales associate's degree, 1996, in his own account; Chef Ray's Gourmet from 2020); studio visit; Share Your Skills mentoring; services list; the archival print |

## 4. Fact architecture

| Class | What is on the site | Wording rule |
|---|---|---|
| Documented facts | Family restaurants; Christina's Cafe; Waverly Inn, La Foresta, Consiglio's; Michelina's; LLC registration (2021); Consiglio's demonstrations | Stated plainly, sources named on `/chef#timeline`, `/press`, `/classes`, `/community` |
| First-party statements | Johnson & Wales associate's degree in 1996; Chef Ray's Gourmet from 2020; mentoring | Attributed: "Ray dates…" |
| Historical promotions | 2021 private-island concept and its $1,000 headline; historical class and firefighter prices; Courant's guest capacity | Past tense, attributed, never as today's offer |
| Current offerings | Private dinners, celebrations, classes (Consiglio's dates), catering and trays, private lessons, gifts | Inquiry-first; no prices of Ray's own; no purchase or booking flow |
| Inquiry-only | Destination, travel, waterfront, other states; food truck | Asked about through the inquiry; `site.confirmed` switches for travel, water, islands, New York City, the Hamptons and Florida stay false |
| Authorized photographs | §6 | Never captioned beyond what the frame shows |
| Third-party IP | Newspaper scans, the Kitchen Company flyer, branded products, the MELO TV interview, music, the AI-generated folder | Not published (§7) |

### Conflicts, and how each is resolved

| Conflict | Resolution on the site |
|---|---|
| Age at which Ray started (9, 11 or 12 across sources) | "from a young age" |
| Chef Ray's Gourmet 2020 (Ray) vs LLC 2021 (state record) | Both, attributed, in the timeline; not a contradiction (a trading name and an entity) |
| Restaurant spellings (Ray's print vs the obituary and the Courant) | Ray's printed forms: Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe, Ristorante Amalfi |
| Johnson & Wales: one newspaper and Ray's own account; the 2026-12-06 report could not verify independently | Stated as training, with sources; the 1996 date attributed to Ray |
| Michelina's: News 12 describes Ray's menu there; OpenTable calls him a co-founder | Only the News 12 description is used; no ownership claim |
| A Facebook page placing Ray in New Jersey | Not used; every other source places him in Connecticut |
| Island dining: a 2021 concept vs a current offer | History only (the Register entry); destination remains inquiry-only |

## 5. Pages and sections (this release)

New pages: `/press` (coverage, on air, published recipe, fact sheet, press requests), `/classes` (Consiglio's demonstrations with dated listings split into upcoming and earlier at render, rebuilt daily; The Kitchen Company; private lessons; class menus), `/community` (the CT Food & Fire Project, mentoring).

Expanded: `/chef` (heritage with the archival print, training, career, Chef Ray's Gourmet, teaching, community; a sourced career timeline; In print and on air), `/experiences` (Where Ray teaches; Also by arrangement: catering and trays, demonstrations for groups, gifts, food truck, each a working inquiry link), `/menus` (dishes Ray has named, his class menus, the published recipe), home (More of Ray's world: heritage, classes, press, community), the inquiry (new intents: catering, gift, media, media kit, community; a direct-contact fallback through Instagram), navigation (header: Experiences, Classes, Menus, Portfolio, Meet Ray, Press, Inquire; footer adds a Chef Ray column; mobile menu adds Community, Where We Cook, Questions).

Not built: a Journal. There is no authentic long-form content for it yet, and the directive forbids filler and empty pages. The framework is the press and timeline data in `content/research.ts`. An entry should be added only when Ray supplies one.

## 6. Media authorization and placements

- **Authorized and published:** 24 Stealth Paradyse Studios photographs (licensed, Ray holds website rights), the hero cutout, and 16 crops of Ray's own Instagram posts. The research crops: B001-10, B002-06, B002-09, B003-05, B003-08, B003-10, B004-03, B004-04, B004-07, B005-01, B005-08, B005-09, B006-04, plus B001-06 (catering tray), B002-04 (sausage and peppers) and B003-03 (Ray at a stone oven), added in this release.
- **All twelve priority assets are placed:** B004-03 → Experience I (home and `/experiences`); B002-09 → `/chef` III; B005-01 → `/chef` I (uncaptioned; never identified or dated); B003-10 → `/chef` In print and on air and `/press`; B003-05 → `/classes` and `/experiences`; B003-08, B005-09, B002-06, B006-04, B001-10, B004-04, B005-08 → `/gallery` Shared by Ray (B004-07 there too).
- **Art direction:** screenshot crops (≈700 px) never fill a large-format slot (`npm run media:dupes`, rule 8, which this release fixed so it actually reads each asset's collection) and render no wider than their own pixels. Professional photography keeps the hero, the film, the food pass, the portrait and the place page. Per-photo focal points drive every crop.
- **Diversity:** the duplication check runs on every page plan (no photograph or subject group twice on a page; one dish family per home section). The new placements add dish families outside pasta and red sauce (sausage and peppers, a catering tray) and move Ray himself into the private-table and chapter frames. Class imagery is never used for celebrations.
- **Committed derivatives:** every placed asset's derivative is in `public/media/` in the repository, so production needs no private directory.
- Full per-asset registry: `docs/media/REGISTRY.md`; placements by page: `docs/media/DUPLICATION.md`; the research collection: `docs/media/RESEARCH_COLLECTION.md`.

## 7. Excluded material (unchanged by the authorization)

- 151 watermarked "StealthParadyse_" and "Chef Ray Cooking Class" proofs (visible "(c) Stealth Paradyse" notice).
- Hartford Courant print scans (B001-02/03/04), the Kitchen Company flyer (B003-06), collages (B004-02, B004-05R), class and party photographs with identifiable guests (B004-06, B005-10), Ray's biography text (B005-02), the branded olive oil (B004-08).
- The MELO TV interview footage and background music in social clips. (The home-page film `film-kitchen-as3dd`, held back here, was authorized by the homepage directive: §13.)
- *Superseded in part by §13:* the watermarked exports, the Courant clipping and frames with recognizable people are now authorized; they are placed only where they suit the page.
- **The "additional image collection" (`1_p__sXDQVtfOD_mIScKjpbHyBXUoIxql`):** 39 PNGs with generator-style names (for example "candlelit_dinner_beneath_a_private_jet") and one file named `gemini_generated_video_….mp4`. They are AI-generated, so none can stand in for Ray's work. None is used.

## 8. Commercial configuration

| Feature | State |
|---|---|
| Private dinners, celebrations, lessons | Inquiry |
| Classes at Consiglio's | Links out to Consiglio's, which takes bookings; dates from its listing |
| Catering and trays, demonstrations for groups | Inquiry intent `catering` / `cooking-with-ray` |
| Gift certificates | Inquiry intent `gift`; no purchase flow (terms not established) |
| Food truck | Inquiry only, worded as "has appeared among Ray's services" |
| Press requests, media kit | `/press` fact sheet; inquiry intents `media`, `media-kit` |
| Fire departments, sponsors | Inquiry intent `community` |
| Planner or venue | Inquiry role "planner" |
| Payments, availability, prices | None on the site |

## 9. Inquiry delivery

Since the lead-generation release of 2026-12-09 (§15) one form serves the homepage and `/inquire`. It validates on the server (`lib/inquiry-schema.ts`), rate-limits by IP, uses a honeypot, flags link-stuffed text, de-duplicates by submission id, retries once, and reports success only when a channel a person reads accepts the lead (`lib/leads.ts`). Production on Vercel has **no inquiry environment variables** (checked 2026-12-09: none set), so the pages are built in direct mode: the form says so before the first field, sends nothing to the server, and prepares a message for **@chefraygennaro on Instagram** (Ray's own account), copied to the clipboard with a direct-message link. Once a channel is configured and the site redeployed, the same form submits and confirms with a reference. Nothing claims delivery that did not happen.

**Smallest action to switch email delivery on** (done 2026-12-09; see §16), in Vercel project `chef-ray-gennaro` → Settings → Environment Variables (Production):

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | a Resend API key for the verified sending domain |
| `LEADS_FROM_EMAIL` | `leads@` on the sending subdomain named in the directive of 2026-12-09, once Resend shows it verified |
| `LEADS_TO_EMAIL` | the two designated inboxes, comma-separated |
| `NEXT_PUBLIC_CONTACT_EMAIL` | optional: shows an address beside the form |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | optional: a CRM or sheet as a second channel and backup |

Then redeploy and send one labelled test lead; confirm it in **both** inboxes. See `docs/OPERATIONS.md`.

## 10. Remaining dependencies (smallest action each)

1. **Email delivery:** the variables in §9.
2. **Direct reading of the press pages:** allow the hosts in §2.
3. **A custom domain:** none is attached; the site serves at `chef-ray-gennaro.vercel.app` (§16). Procedure: `docs/OPERATIONS.md` → Domains.
4. **Higher-resolution originals** of B004-03, B002-09, B003-05 and B005-01 from Ray's camera roll would let them grow beyond screenshot size (`docs/media/CLEAN_EXPORTS.md`).
5. **The home film:** confirmation of who shot `snapgram.io_as3ddctf5nf1.mp4`, then set its rights and approval.

## 11. Quality gates (release of 2026-12-08)

| Gate | Result |
|---|---|
| `npm run guard` (identity, rights of every committed derivative) | Pass, 224 files |
| `npm run media:dupes` (one photograph and subject per page, rule 8) | Pass: 9 page plans, 55 placements, no violations |
| `tsc`, `eslint`, `next build` (`npm run check`) | Pass |
| Playwright: desktop, phone, small phone, tablet; WCAG 2.2 AA (axe) on every route; inquiry, invite, media, publication | 128 / 128 |
| GitHub Actions `verify` on `5c07141` | Pass |
| Screenshots: 9 pages × 320, 375, 390, 430, 768, 1024, 1440, 1920 px | 72 captures, no horizontal overflow, no broken image. Contact sheets in `docs/qa/release-2026-12-08/` |
| Found in review and fixed | Two unsourced phrases on `/community` ("early in the pandemic", "the kind of meal he cooks for private clients") removed; the publication test read CSS-upper-cased eyebrows case-sensitively |
| Seen once, not reproduced | A React hydration warning (#418) in 2 of 72 loads of the screenshot script; 54 targeted reloads and every "renders cleanly" test (which fail on page errors) were clean |

## 12. Deployment record

Historical: these releases went to `chef-ray-gennaro-mixr`, since retired. Production is `chef-ray-gennaro` (§16).

| | |
|---|---|
| Public URL | https://chef-ray-gennaro-mixr.vercel.app |
| Vercel project | `chef-ray-gennaro-mixr` (`prj_jJA8qdLrlClTrEv8pIDnTbybqtIH`) |
| Branch and merge | `refinement/editorial-media-excellence` at `5c07141` → `main` via Ejsav/ChefRayGennaro#3, merge commit `2aaa3e04bee5572e15f578fc26eed66afa2158c1` |
| Production deployment | `dpl_2NQKiSv3G3zS8VnqepoJZPovnJnb`, READY, built from `2aaa3e0` |
| Verified live | `/`, `/chef` (timeline), `/press`, `/classes` (upcoming and earlier lists), `/community`, `/sitemap.xml` (lists the three new pages); research photographs served from the committed derivatives through Vercel's image service; no `noindex`, no preview or approval notice, structured data present |
| Rollback | `dpl_JDvTtNH3SK1CYp9JmhxXwBpk6bpc` (main `44337de`, the launch of earlier on 2026-12-08), a rollback candidate: Vercel → Deployments → that deployment → Instant Rollback |
| Earlier | `dpl_HmBzA8v3zAnFiqkHF9fdtdaHCfDq` (main `2ed0b69`) |

## 13. Homepage release (homepage directive, 2026-12-08)

### Authorization (section 04), recorded

Eric, creative director, granted full permission and authority to use the photography and visual materials supplied for the site: the full Paradyse Drop including watermarked exports, Instagram photographs, frames with recognizable guests, event, class, historical and family photographs, newspaper imagery, promotional material, collages, branded ingredients and supplied video. Recorded as `FULL_AUTHORIZATION` in `content/media.ts` (on every newly placed asset's `rightsNote`), in `CLAUDE.md` and in `docs/media/REJECTIONS.md`. Conditions kept: photographer watermarks and credits stay in frame (every homepage photograph renders whole at its own proportions: no crop, no parallax); music is excluded (the film is a silent derivative); generated imagery is not used (authentic photography covered every need). The Courant article and layout remain the Hartford Courant's copyright: the clipping is shown whole, attributed and linked to the publisher at Eric's explicit direction. No specific third-party restriction was found on any placed asset.

### What the home page now is

Hero (kept; a link to the Courant feature replaces the caption) → **As featured in the Hartford Courant** (the exact clipping `RG-PRIORITY`, 731×792, on a newsprint ground; headline, subhead, byline, the article's details and a client quote, each as the Courant reported; click to enlarge, capped at native size; "the headline's comparison is the newspaper's") → Ways to book Ray (numerals removed) → **The cuisine** (six courses in a staggered spread: main course M0174, fish M0161, pasta M0179, antipasti M0191, dessert B001-10, lobster tails by the tray B007-01, which supersedes B001-07; captions name the course, alt text describes the photograph; Ray's class-menu dishes from Consiglio's) → At the stove (the film, now silent and published; pause control; reduced motion keeps the poster) → **The chef behind the experience** (the heritage print, lettering kept, never captioned as a person or year; a sourced four-step ladder) → **Beyond the kitchen** (CT Food & Fire Project on an ember ground: P163, Ray and New Haven firefighters with the trays, and P160; only what The Chronicle, WTNH and the Courant report) → **Sharing the craft** (Consiglio's, The Kitchen Company, Share Your Skills; the next Consiglio's date computed daily in Connecticut time, never an invented event) → **Recognition** (News 12, Register, Patch, The Chronicle, WTNH, the Vinnie Penn Project, Community Access, Edible Nutmeg, with the iHeartRadio photograph; the Courant is not repeated) → **Selected work** (buffet M0141, kitchen M0136, banquet room M0138, home plating B002-09) → the close.

Removed: the manifesto, the old food grid (the oil-pour meatball and toast frames no longer lead anything on the home page), the meet-Ray block, "More of Ray's world" and the process section; their components and copy are deleted. Roman numerals are gone from the home page.

### Media reconsidered

| Previously excluded | Decision |
|---|---|
| 151 watermarked Stealth Paradyse exports | Admitted; 7 placed (M0136, M0138, M0141, M0161, M0174, M0179, M0191) for subjects the clean set lacks: plated mains, seafood, antipasti, banquets. The rest unplaced on suitability |
| P163, firefighters (recognizable people) | Placed: it is the CT Food & Fire Project itself |
| Courant print scans | The priority clipping placed; B001-02/03/04 not needed beside it |
| `film-kitchen-as3dd` | Published silent, trimmed to 16 s |
| P166 (tent service) | Not placed: same subject group as the Celebrations card (P165) |
| M0139/M0140 (student athletes in jerseys) | Not placed: apparent minors, and no source for the occasion |
| Generated collection (39 PNGs, one video) | Not used: never documentary, and not needed |
| Branded ingredients, collages, other videos | Not placed: overlays or suitability, not permission |


### Quality gates and deployment (homepage release)

| | |
|---|---|
| `npm run check` (guard 248 files, dupes 67 placements, tsc, eslint, build) | Pass |
| Playwright (desktop, phone, small phone, tablet; axe WCAG 2.2 AA on every route; new Courant, cuisine, Fire and film tests) | 132 / 132 |
| Screenshots, home at 320, 375, 390, 430, 768, 1024, 1440, 1920 px | No overflow, no broken image, no console error or hydration warning. `docs/qa/homepage-2026-12-08/` (before = production `2aaa3e0` rebuilt locally) |
| Found in review and fixed | Class-menu line could not wrap on phones (959 px layout); `content-visibility` placeholders shifted the footer under the long new sections (removed from them); tablet lists cramped; the firefighter frame's earlier hold cleared by section 04 |
| CI `verify` on `69e3d01` | Pass; Vercel preview `dpl_Bvg6sM6gSpPX9Bh8zgghL2HbZH72` verified |
| Merge | Ejsav/ChefRayGennaro#4 → `main`, merge commit `64be12fb8a790aff7e353d885249183a293ed5b4` |
| Production deployment | `dpl_HTLAjzN8ZZdrai4ScuCnAwsbMpA5`, READY, aliased to https://chef-ray-gennaro-mixr.vercel.app |
| Verified live | Home: every new section, the next class date, structured data, no robots header; the clipping, a cuisine photograph through the image service and the silent film all 200 from production; `/chef`, `/press`, `/community`, `/classes`, `/experiences`, `/menus`, `/gallery`, `/inquire` all 200 with their own headings and photographs |
| Rollback | `dpl_2NQKiSv3G3zS8VnqepoJZPovnJnb` (main `2aaa3e0`): Vercel → Deployments → Instant Rollback |

## 14. Copy and conversion pass (directive of 2026-12-09)

**Inquiry.** The eleven-step Concierge (who, what, where, when, how many, occasion, food, budget, contact, notes, review) is now three stages: (1) the event: experience, date or flexible window, town, guest estimate; (2) optional details: occasion, food and dietary needs, budget, who is planning, notes; (3) contact, a summary with edit links, consent and send. Press, community, education and collaboration requests take a two-stage path (`?intent=media|community|education|collaboration`, or "Use the shorter form"). Experience, menu, place and invitation links still pre-fill; a sample menu shows as a removable line and travels with the lead (`menu`), and so does the page the visitor came from (`sourcePage`, from `?from=` or the last page in the session; paths only, validated on the server). Every error names the field and the fix. The draft on the device keeps only the shape of the event (no name, contact, dietary or free text) for seven days; the privacy page says so.

**Analytics** (`lib/analytics.ts` → Vercel Analytics on Vercel, Plausible when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set, otherwise the `dataLayer`). Events: `inquiry_start`, `inquiry_stage_complete` (stage, index, form), `inquiry_validation_error` (stage, field names only), `inquiry_submit`, `inquiry_delivered`, `inquiry_delivery_failed` (HTTP status), `inquiry_direct_compose`, and click events `cta:*`, `contact:instagram`, `contact:email`, `out:*` (class registration with Consiglio's). No value a visitor typed is sent; a test checks that names, email, phone, town and dietary text never reach the `dataLayer`. Funnel: start rate = `inquiry_start` ÷ `/inquire` views; completion = `inquiry_delivered` ÷ `inquiry_start`; delivery rate = `inquiry_delivered` ÷ `inquiry_submit`; per service via `form`; direct contact via `contact:*` and `inquiry_direct_compose`. No baselines exist yet.

**Copy.** Every page and shared component rewritten for clarity and conversion, with the photography and layouts unchanged: one primary action, **Request a Quote**, in the header, mobile bar and every close; navigation Experiences · Menus · Meet the Chef · Portfolio · Classes, with Press, Community, Where We Cook and FAQs in the mobile menu and footer; a new hero ("Exceptional dining. In your own home."); a "How it works" section and the pricing model beside the inquiry, on Experiences and on Menus; a rewritten FAQ covering cost, inclusions, booking, menus, allergies, kitchens, equipment, cleanup, catering, area, lead time, classes and gifts, without promising any inclusion. Research-process wording ("as Ray posted it", "as the Courant reported", "Ray dates his associate's degree to 1996", "Dishes Ray has named") is gone from the visitor's view; sources stay as citations and links, and a test keeps the phrases out.

**Minimum to switch delivery on:** §9.

**Release.** PR [Ejsav/ChefRayGennaro#5](https://github.com/Ejsav/ChefRayGennaro/pull/5), merged to `main` at `0f956cab6979fe249e19154cc8425a751dc35c0b`; production deployment `dpl_AXLThCU4NEdtUw9M6KwPhAGoweue` (alias `chef-ray-gennaro-mixr.vercel.app`), rollback target `dpl_HTLAjzN8ZZdrai4ScuCnAwsbMpA5`. Verified live on 2026-12-09: `/` serves the new hero and "Request a Quote"; `/inquire` renders in direct mode (`data-mode="direct"`, the notice up front, Instagram link), because production has no delivery channel configured. Gates: `npm run check` and Playwright 137/137.

## 15. Lead generation and phone-first inquiry (directive of 2026-12-09)

**Form.** One component (`components/inquiry/InquiryForm.tsx`, fields in `components/inquiry/fields.tsx`) on the homepage (`#request-a-quote`, "Let's plan your next occasion.") and on `/inquire`, posting to one route. Required: Full Name, Phone Number, Type of Experience, permission to be contacted about this inquiry (no marketing consent, no subscription, no promotional texts or calls). Optional: Email Address, Preferred Date (blank = flexible), Estimated Guest Count, Event Location, Estimated Budget, Additional Details; press, community and partnership requests ask for an organization and require a short description instead. Button "Request My Quote"; "No payment or booking commitment required." Complexity: eleven screens (until 2026-12-08) → three stages (2026-12-09 morning) → one form of four required inputs; a typical inquiry was timed at about 18.5 s in a test.

**Phone first.** `lib/phone.ts` accepts US formats (`203-555-0123`, `(203) 555 0123`, `+1 203…`, `203.555.0123 x12`) and `+` international numbers, rejects impossible ones (area or exchange starting 0/1, N11 area codes, 555-01xx, repeated digits), stores E.164 and keeps what was typed. Email is optional throughout: schema, API, emails, acknowledgment, webhook row, analytics and tests.

**CTAs.** Hero primary "Request a Quote" (solid) scrolls to the homepage form; Courant feature, Experiences ("Request a Quote", "Request Catering" with catering pre-selected), cuisine, the lesson section ("Request a Private Lesson", lesson pre-selected) and the header all lead to it; secondary actions Explore All Experiences, View Sample Menus, Meet Chef Ray, View His Work. The phone sticky bar targets the homepage form and hides while the form is on screen. Links from other pages keep their service, menu and originating page (`?service=`, `?menu=`, `?from=`), changeable in the form.

**Delivery.** All recipients in `LEADS_TO_EMAIL` (comma-separated; trimmed, validated, de-duplicated) receive one email with a call button, every field or "Not provided", and origin (form, originating page, landing page, referrer, UTM, first visit); Reply-To only when the visitor gave an email. The visitor gets a copy only when they gave an email, and its failure never fails the request. Outcomes: delivered, partial (one channel), failed (503, logged as `[leads:undelivered]`), unconfigured (503). Verified against a local stand-in for the Resend API in the end-to-end suite (two recipients after de-duplication, invalid entry skipped, acknowledgment, provider failure, retry, webhook backup, duplicate submission). **Not verified:** real delivery to the inboxes, because production has no credentials and the sending domain's verification has not been confirmed.

**Analytics** (no typed values ever sent): `inquiry_start`, `inquiry_validation_error` (field names), `inquiry_submit`, `inquiry_delivered` (once, with `delivery`, `email_given`), `inquiry_delivery_failed`, `inquiry_direct_compose`, each with `placement` home or page; clicks `cta:hero-quote`, `cta:home-quote-*`, `cta:mobile-bar`, `contact:instagram`.

**Privacy page** updated 2026-12-09: phone and service required, email optional, used only to reply, no marketing, no promotional texts or automated calls; nothing typed is stored on the device.


## 16. Production recovery, lead reliability and domains (directive of 2026-12-09)

**Production** is Vercel project `chef-ray-gennaro` (`prj_wYHeCNJwFoZM1vbI2QEKjRYWwkEK`) at https://chef-ray-gennaro.vercel.app. The earlier project `chef-ray-gennaro-mixr` is retired, not deleted.

**Root cause of the missing emails.** The anti-spam hidden field was named `company`; browsers and password managers autofilled it from a saved address, and the form then showed "Thank you" without sending a request. Reproduced on production with Chrome's own autofill (0 requests, success shown, on both forms). Fixed in Ejsav/ChefRayGennaro#9: field renamed `hp_field` (Chrome classifies it `UNKNOWN_TYPE`), no client-side fake success, the server flags rather than drops (it sets aside only a filled hidden field submitted in under 2.5 s).

**Releases.** #8 (Resend message id and recipient count in the logs), #9 (the fix), #10 (lead records before delivery, recovery, cron, CSV export, test-lead flag), #11 (legacy redirect, domain configuration, operations docs).

| | |
|---|---|
| Production deployment | `dpl_39zrqB5vBCUAVVViDkTgYJhXJ74V`, READY, main `325770a` |
| Rollback | `dpl_5z2EDX2zrb3kwjQWdsiSRH85ifYr` (main `e4af4c1`), then `dpl_8RzZcVxh6g2Bog3yQq7tDMq53BZo` (main `4e50cad`) |
| Legacy | `chef-ray-gennaro-mixr.vercel.app` answers 308 to the official address with path and query (verified live); `/api/inquire` there is served by the official route (verified: official 405 on GET, `x-matched-path: /api/inquire`); other `/api/*` 404; preview builds skipped (verified: the #11 preview was cancelled by the ignore step) |

**Acceptance on production, 2026-12-09 11:04 UTC**, a real browser using Chrome's own autofill with a saved company (the incident scenario); the hidden field stayed empty each time:

| Ref | Form | Result (Resend accepted; inbox receipt not observed from here) |
|---|---|---|
| RG-DX32PE | Homepage, desktop, phone only | office email `01a25a7a-4420-79d8-9e1c-4e686ec1f7cb`, 2 recipients |
| RG-C6BT9K | `/inquire`, phone (Pixel 7), with email | office `01a25a7a-57b5-79ec-bf7d-d7ea19f50553`, 2 recipients; acknowledgment `01a25a7a-57ea-7e0b-b5e0-ab3a50589823` |
| RG-EMZMBK | Homepage, second submission | office `01a25a7a-6858-73b5-aa8e-6ae480c9cc9b`, 2 recipients |

Eric confirmed receiving an earlier test email in his inbox on 2026-12-09.

**Lead records.** Built and deployed; dormant until a private Vercel Blob store is connected (one dashboard step, `docs/OPERATIONS.md` → Lead records), which this project's access could not do. Until then delivery works as before. `CRON_SECRET` is configured (sensitive); the cron route refuses calls without it (verified 401).

**Google Sheet.** Not automated: writing to a sheet needs a Google credential, which the directive rules out creating. The CSV export and a ready webhook interface cover it (`docs/OPERATIONS.md`).

**Email authentication.** Audited from the Vercel DNS zone: organizational DMARC `p=none` with reports to the domain's own mailbox already covers the sending subdomain; DKIM and return path align. No DNS record was changed.

**Regression coverage** (`tests/e2e/`): real autofill on each form (protocol fill where the browser supports it, Chrome's field classification everywhere); an extension-filled hidden field still delivers; a second inquiry after refresh; flagged delivery for the hidden field and the legacy `company`; bot set-aside; stage logs carry no personal data; two recipients, de-duplication, invalid entry skipped; acknowledgment only with an email; provider failure, retry, webhook backup, partial delivery; duplicate submission; every channel refused → saved and pending; storage down + refused → 503 and `[leads:undelivered]`; storage down + email up → delivered; stored record shape and test flag; outage → cron 401 → recovery delivers once with the same keys → retry is a duplicate; "saved" copy; test lead not counted; legacy redirect keeps path and query; legacy inquiry passes through; legacy API 404; official host untouched. Suite: 183 passed, 18 skipped (desktop, tablet, phone).

## 17. Photography, culinary accuracy and homepage refinement (directive of 2026-12-09)

**Boat photograph (Experience IV, Destinations & Unusual Settings).** `ig-boat-b003-04` replaces `ray-outdoors-124` (which stays in the portfolio). Source: Ray's own Instagram post of 2024-07-19 (date and the Branford, Connecticut location tag are shown in the repeat screenshot B004-10), crop `RG-B003-04__chef-waterfront-portrait.png` from the research collection (Drive `1cOrBIlty3Br19cKgEXoRQIYAtGf4qJC7`, sha256 `2d46e3a6…`, ingested as M0275). Only a 400×498 screenshot crop exists; no camera original is on file in any collection, so it is sharp at card size and soft on high-density screens. Re-encoded only; the crop is the source's own. Copy implies no paid service on board: the post's "on land or at sea" offer is history (§1 of the directive).

**Culinary labels (homepage cuisine).** `dish-croquettes-m0191` is now **Arancini** ("Golden Italian rice balls") and `ig-lobster-tails-b007-01` **Stuffed Lobster Tails** ("Golden crumb stuffing, lemon and herbs"), both identified by Eric (2026-12-09). No filling, cheese, sauce, origin or stuffing is named beyond what the photographs show. Secondi, Pesce, Primi and Dolci keep course names with notes limited to what is visible; no meat, species or sauce is named. No "signature", "specialty" or "favorite" label anywhere.

**A lifetime in the kitchen.** The homepage photograph is now Ray himself, `ig-stone-oven-b003-03`: bare-headed in his chef's jacket before a stone oven. Chosen over the Paradyse headshots (`ray-portrait-2601492`, `ray-portrait-260146`), which share the hero's shoot and composition (dark kitchen, cap, jacket) and fail the duplication rule, and over `ray-laughing-100` (cap again, no kitchen). Trade-off: 605×639, so it is set small, as the section always was. Caption: "Chef Ray Gennaro"; the restaurant caption is gone from the homepage.

**Father's photograph (/chef I).** `ig-heritage-b005-01` stays on /chef, captioned beneath the print so its lettering stays clear: "Chef Ray's father, Chef Gennaro Aurioso, at Gennaro's Ristorante D'Amalfi in New Haven." Identification: Eric, 2026-12-09. Name as the obituary gives it ("Gennaro A. Aurioso"); restaurant name and city as the New Haven Register gives them (`content/research.ts`). No date is given or implied.

**Photographic audit.** Every displayed photograph on every page (49 distinct, 12 pages) was opened and compared with its caption, alt text, registry entry and section:

| Page › place | Photograph | Discrepancy | Correction |
|---|---|---|---|
| Home and /experiences › The Private Table | `ig-private-table-b004-03` | Caption "Linguine and shrimp" over Ray finishing bowls of soup at a set table (the caption belonged to the earlier photograph) | "Finishing at the table"; content alt matched to the photograph |
| /gallery › Plated dishes | `dish-linguine-115` | "Linguine": the strands read round, the shape is not established | "Pasta and shrimp"; alt "Long pasta with seared shrimp…" |
| Home › Selected work | `event-room-m0138` | "A banquet room, set for service" over a room mid-meal | "A banquet room, mid-meal" |
| /chef › Some things are better shared | `class-knife-106` | Caption "At the stove"; Ray faces the class from behind a counter | "Facing the class" |
| Home › The cuisine | `dish-croquettes-m0191`, `ig-lobster-tails-b007-01` | "Antipasti", "Per la festa": generic | Arancini; Stuffed Lobster Tails |
| Home › Experience IV | `ray-outdoors-124` | Not the boat photograph | `ig-boat-b003-04` |
| Home › A lifetime in the kitchen | `ig-heritage-b005-01` | Archival print of Ray's father in the section about Ray | `ig-stone-oven-b003-03`; print captioned on /chef |

Checked and consistent: the hero, the Courant clipping, the four experience cards, the cuisine spread, the film poster, Food & Fire, classes, iHeartRadio, selected work, sample-menu photographs (meatballs as the "Sunday" menu's own secondo; sausage and peppers), the portfolio (fried burrata as Ray named it; octopus, seafood platter, lobster with pasta, short pasta, strawberry desserts as seen), /classes, /community and /private-chef/connecticut.

**Unverified identities kept general:** the Secondi meat, the Pesce species, the pasta shape in `dish-linguine-115`, the filling of the arancini, the stuffing of the lobster tails, the cheese in the meatball topping, the soup at the private table, and the stone-oven venue and date.

## 18. Flagship positioning and commercial architecture (directive of 2026-12-10)

**Hero.** "Exceptional dining. In your own home." is replaced. Directions considered:

| Direction | Verdict |
|---|---|
| Private dining for the occasions that matter most | **Chosen.** Names the business in two words, signals caliber without a luxury adjective, and covers a dinner at home, a wedding weekend and a destination without limiting him to residences or to Connecticut. Reads as one sentence on a phone. |
| A private chef for the occasions that matter most | Close second. "Private chef" is already in the eyebrow, so the heading can carry the service instead. |
| Italian-rooted private dining, wherever your table is | Strong on cuisine, weaker on occasion and scale. Cuisine moved to its own section heading. |
| Private dining and celebrations, wherever you gather | Accurate but list-like. |
| From a dinner for eight to a wedding weekend | Used for the Experiences heading, where it sets the range. |

Supporting line (customer-first): "Menus written around your guests and cooked wherever you gather, from an intimate dinner at home to a wedding weekend, an estate celebration or a table by the water." Eyebrow: Private chef · Weddings & celebrations · Destination dining. Base line: Based in New Haven, Connecticut · Destination inquiries welcome. In the first screen a visitor sees who he is, what the business does, its register, that unusual inquiries are welcome and the one action (Plan Your Event).

**Primary conversion.** "Request a Quote" becomes **Plan Your Event** sitewide (header, hero, mobile bar, closes, 404, invite, inquiry page), with contextual variants on service pages (Discuss Your Wedding, Discuss a Destination, Plan a Private Dinner, Plan a Celebration, Plan a Private Event). "Quote" framed a transaction; "Plan" frames the conversation the inquiry actually starts and suits planners and assistants. The form's submit button reads **Send My Inquiry** (it read "Request My Quote"). The form, its anchor (`#request-a-quote`), its fields, validation, consent, spam and duplicate protection, delivery, storage and recovery are unchanged.

**Homepage order (commercial before biographical).** Hero · Experiences (four cards: Private Dining, Weddings & Celebrations, Destination Dining, Private Events) · Hartford Courant feature as proof · Cuisine · Film · A lifetime in the kitchen · Selected work · In print and on air · Learn to cook · CT Food & Fire · Inquiry form. Section tones rebalanced for the new order.

**Architecture.** Navigation: Experiences, Weddings, Destination Dining, Menus, Portfolio, Meet the Chef, Plan Your Event. Secondary (menu and footer): Cooking Classes, Press, Community, Service Area, FAQs. New pages: `/weddings`, `/destination-dining` (shared `ServiceLanding`, copy in `content/services.ts`, Service JSON-LD). The "Destinations & Unusual Settings" category is renamed **Destination Dining**; "Where we cook" becomes **Service Area**.

**Weddings.** Written as an invitation: rehearsal and welcome dinners, intimate weddings and wedding-weekend meals fit his established celebration work; a larger wedding is discussed openly ("he'll tell you honestly whether, and how, he can help"). No staff, rentals, venues or capacity claimed. No photograph is captioned as a wedding.

**Destination dining.** The boat photograph (`ig-boat-b003-04`) leads. The Register's report (cooked privately for clients around the country; the 2021 private-island concept off Long Island) is attributed and told as "history rather than a standing offer". The 2024 "on land or at sea" post is quoted as his own words, with no promise about a particular boat. `site.confirmed.*` stays false; conditional place pages stay unpublished.

**Intermediaries.** Destination and weddings pages, and the FAQ, invite assistants, house and estate managers, family offices, concierges, planners and charter representatives to inquire directly. No client, celebrity or confidentiality claim is made.

**Geography.** New Haven, Connecticut as home base; service across Connecticut; destination inquiries welcome and considered individually. No other region is named as a service area.

**Identity.** Full name **Raymond Gennaro Aurioso** (Connecticut Secretary of the State record naming him principal of CHEF RAY GENNARO LLC, formed 2021-05-24; his father's obituary naming Raymond Aurioso as son) appears on /chef, the press fact sheet, structured data (`alternateName`, `givenName`, `familyName`) and llms.txt. The brand stays Chef Ray Gennaro. The footer and terms name Chef Ray Gennaro LLC.

**Editorial.** Every page was rewritten to one rule set: headings are single phrases without terminal periods; no em dashes, no colons or semicolons in body copy, no generic luxury adjectives ("Signature dishes" became "From Chef Ray's kitchen"); third person for his history, second person for the customer, no "we" for a team (the legal pages keep "we" for the LLC). Two-line headings read as one sentence to assistive technology (`{" "}` between the lines).

**Search and AI discovery.** Sitemap adds the two new pages. JSON-LD: Person (full name), ProfessionalService (legalName, brand, foundingDate), WebSite, and Service on each new page; no ratings, reviews, prices or addresses. `/llms.txt` and `/llms-full.txt` (llmstxt.org) are generated from the same content modules the pages render, on the official domain, with no recipients, leads or instructions to the reader.

**Limitations.** Weddings at scale, current travel, on-board service and island engagements remain unconfirmed and are presented only as subjects to discuss. Testimonials remain labelled Sample. Ray has not reviewed the new pages; his corrections take precedence.

**Live verification (2026-12-10).** One labelled test inquiry (name beginning `TEST`, stored with `test: true`, excluded from analytics) went from www.chefraygennaro.com/weddings, through "Discuss Your Wedding", to the form in a real phone-sized Chromium session: the service was pre-selected as Wedding or wedding weekend, the API answered 200 `delivered` (reference RG-C5DPJT), the confirmation was shown, and the production log records Resend's acceptance for 2 recipients. Resend accepting the email does not prove it reached an inbox. The test also showed that the phone error message offered an example number the validator rejects. The message now reads "Enter a valid phone number, including the area code."

**Vercel Web Analytics (2026-12-11).** `<Analytics />` (`@vercel/analytics/next`) and `<SpeedInsights />` are rendered once, by `components/system/Telemetry.tsx` in the root layout, so every page and every client-side navigation is counted once. Until this date they were gated on `NEXT_PUBLIC_VERCEL_ENV`, which this project does not expose, so production loaded neither and the dashboard stayed empty although both are enabled for the project. The gate is now `NEXT_PUBLIC_ON_VERCEL`, inlined by `next.config.ts` from the build-time `VERCEL` flag; local and CI builds still render neither. A test keeps it to one mount.
