# Search, answer-engine and generative-engine discovery

This is the master record for how search engines, answer engines and AI assistants discover chefraygennaro.com: the rules, the architecture, the evidence and the work that is still open. It consolidates the 40 deliverables of the discovery directive of 2026-12-11. The other files in this folder are its appendices.

**The growth plan** (the target of 1,000 organic visitors a month, the channels that can reach it, the order of work and the weekly measurement loop) is `GROWTH.md`.

**Scope of the change.** This work changes the backend and the discovery infrastructure only. The visible design is unchanged: all 34 before/after screenshots (17 routes, desktop and phone) are pixel-identical (§12). It adds one visible component, authentic Google reviews, and that stays off until Ray's verified Business Profile and a restricted key exist (§8).

**What it does not do.** It does not deploy to production, change DNS, change the Business Profile, change the Vercel configuration or firewall, add a paid service, or change model-training crawler permissions. Each of those needs Eric's go-ahead (§16).

---

## 1. Rules that must not drift

1. **`lib/routes.ts` is the list of indexable pages.** It drives the sitemap. When a page is added to the site, add it there too, with its source files. After a content change is committed, run `npm run seo:lastmod` and commit the new `updated` dates. A date changes only when a source file of that page changes. Never set lastmod to the build time, and never touch dates to fake freshness.
2. **Every page's metadata goes through `pageMeta` (`lib/seo.ts`).** A page's own `openGraph` would otherwise replace the root one and drop the share card, site name and locale. (Before this change, 13 production pages had lost them.)
3. **Structured data is built only in `lib/structured-data.ts`, from `content/entity.ts`.** Facts come from `content/research.ts`.
   - Never emit `Review` or `AggregateRating`, a street address or coordinates.
   - `sameAs` lists only Ray's own profiles. Coverage of Ray goes in `subjectOf`.
4. **`app/robots.ts` has one rule for every crawler.** Refusing model-training crawlers is the owner's decision (§5.2). Do not add a refusal on your own.
5. **`chef-ray-gennaro.vercel.app` 308-redirects to www,** except `/api`, so that an inquiry posted there still works (`lib/domains.ts`, `middleware.ts`).
6. **IndexNow submits only pages whose `updated` date changed,** after each production deploy. Its key file in `public/` is public by design. Never use Google's Indexing API: it covers only job postings and livestreams.
7. **Google reviews stay off until both Ray's verified Business Profile and a restricted key exist.**
   - When on, they are shown as Google returns them, attributed to Google.
   - They never become testimonials, quotes or markup.
8. **Never fabricate search data.** That covers volume, difficulty, CPC, ranking position, conversion probability and demand. Where a figure was not measured, say "unavailable".
9. **Analytics events never carry personal data.** Names, emails, phone numbers, event details and free text stay out. Channel, first channel and the landing *path* (with the query string stripped) are the only discovery fields sent.
10. **Every FAQ answer has a stable `id`.** It is the answer's anchor (`/questions#cost`) and its `url` in FAQPage data. Never rename an id: links and answer engines cite it.
11. **Search Console impressions are not search volume.** `npm run seo:gsc -- --write-keywords` fills the `gsc_*` columns of `keywords.csv` and never `monthly_volume`.

---

## 2. Executive assessment (deliverable 1)

**Before this work** (production, 2026-12-11; `baseline-production-2026-12-11.json`), the technical foundation was already sound:
- 16 sitemap URLs, all 200 and self-canonical, each with one h1, a unique title and valid JSON-LD.
- `robots.txt` open to every crawler.
- `llms.txt` and `llms-full.txt` generated from the site's content.

The real defects were narrower:

| # | Defect in production | Effect | Fixed by |
|---|---|---|---|
| 1 | 13 interior pages had no `og:image`, `og:site_name`, `og:type` or `og:locale`. A page's `openGraph` replaced the root object. | Bare link previews on social, messaging and AI surfaces | `openGraphDefaults` merged in `pageMeta` |
| 2 | Sitemap `lastmod` was the build time on every page, with `priority` and `changefreq` present. | Google ignores lastmod that is always "now". The other two fields are ignored. | `lib/routes.ts` with per-route dates from git history |
| 3 | `chef-ray-gennaro.vercel.app` served 200 duplicates of every page. | A duplicate host, mitigated only by canonicals | 308 to www, except `/api` |
| 4 | The 404 page and `/invite/*` inherited the root canonical `/`. | A soft-duplicate signal pointing at the home page | `canonical: null` on both |
| 5 | `robots.txt` carried a non-standard `Host:` line. | Ignored by Google, noise elsewhere | Removed |
| 6 | The JSON-LD described Ray and the business, but did not link pages to entities. It had no portrait, no press `subjectOf` and no page type. | Weaker entity resolution for search and answer engines | The `lib/structured-data.ts` graph (§6) |
| 7 | Nothing told search engines when a page changed. | Slow recrawl by Bing, Yandex, Seznam and Naver | The IndexNow workflow |
| 8 | Inquiries recorded UTM fields and the referrer, but no discovery channel. | Organic, AI-assistant and listing leads could not be told apart | `classifyChannel` (§9) |

**Off-site** (`EXTERNAL_AUTHORITY.md`), the problems are bigger than anything on the site, and only the owner can fix them:
- No Google Business Profile could be found.
- Off-site links still point at the old chefraysgourmet.com.
- Listings disagree on location: Wallingford on Yelp and MapQuest, Monmouth NJ on one Facebook page.
- There are two Facebook pages.
- Branded searches do not yet show the new site, probably because of indexing lag.

**The highest-leverage next moves are owner actions, not code:**
1. Verify Google Search Console and Bing Webmaster Tools, and submit the sitemap.
2. Claim or create the Business Profile.
3. Redirect chefraysgourmet.com.
4. Correct the off-site bios.

---

## 3. Deliverable index

Related deliverables are consolidated wherever one maintained document serves better than several thin ones.

| # | Deliverable | Where |
|---|---|---|
| 1 | Executive engineering assessment | §2 |
| 2 | Existing architecture audit | §4 |
| 3 | Production technical audit | §2; `baseline-production-2026-12-11.json`; `npm run seo:audit` |
| 4 | Canonical URL and route inventory | `lib/routes.ts`; §4.1 |
| 5 | Metadata inventory | `npm run seo:audit -- --json <file>` (title, description, canonical, robots, og, h1, word count, JSON-LD types per page); the baseline JSON |
| 6 | Robots and crawler accessibility audit | §5; `seo:audit` checks 15 crawler tokens against every sitemap path |
| 7 | Crawler policy matrix | `PLATFORMS.md` §2; `platforms.json` |
| 8 | Sitemap and indexing assessment | §5.3 |
| 9 | Search engine platform register | `PLATFORMS.md`; `platforms.json` |
| 10 | AI discovery platform register | `PLATFORMS.md`; `platforms.json` |
| 11 | Commercial keyword database | `keywords.csv` (231 queries; every volume, CPC and competition field "unavailable") |
| 12 | Geographic opportunity database | `geography.json` (24 markets) |
| 13 | Competitive search intelligence | `COMMERCIAL_OPPORTUNITIES.md` §4 |
| 14 | Opportunity prioritization matrix | `COMMERCIAL_OPPORTUNITIES.md` §3 and §7 |
| 15 | Keyword-to-URL mapping | `COMMERCIAL_OPPORTUNITIES.md` §5 |
| 16 | AEO question-to-source mapping | `COMMERCIAL_OPPORTUNITIES.md` §8 (42 questions) |
| 17 | GEO evaluation framework | §7; `geo-queries.csv` |
| 18 | Verified entity registry | `content/entity.ts`; `entity-observations.json` |
| 19 | Factual provenance register | `content/research.ts`; `docs/EXECUTIVE.md` (unchanged; every structured-data fact cites it) |
| 20 | Structured data architecture and inventory | §6 |
| 21 | Machine-readable discovery architecture | §4.2 |
| 22 | Google Business Profile assessment | `GOOGLE.md` §1; `EXTERNAL_AUTHORITY.md` §1 |
| 23 | Google Maps integration assessment | `GOOGLE.md` §2 |
| 24 | Google Reviews implementation | `GOOGLE.md` §3–4; `lib/google-reviews.ts`; `components/home/HomeGoogleReviews.tsx` |
| 25 | Search performance integration | §9.2 |
| 26 | Organic lead attribution architecture | §9.1 |
| 27 | Technical SEO validation tooling | §10 |
| 28 | Monitoring recommendations and implementations | §10.3; `docs/OPERATIONS.md` (Monitoring) |
| 29 | External authority strategy | `EXTERNAL_AUTHORITY.md` §6 |
| 30 | Proposed content opportunities | §15 |
| 31 | Frontend visual preservation report | §12 |
| 32 | Security and privacy assessment | §11 |
| 33 | API credentials and activation requirements | §8; `GOOGLE.md` §4 |
| 34 | API billing and cost | §8.3; `GOOGLE.md` §5 |
| 35 | Testing and QA report | §12 |
| 36 | Implementation change log | §13 |
| 37 | Blockers and external dependencies | §14 |
| 38 | Deployment and rollback | §16 |
| 39 | 30/60/90/180-day roadmap | §17 |
| 40 | Final implementation and acceptance report | §18 |

---

## 4. Architecture

The site is Next.js 15 (app router) on Vercel. Pages are static or ISR (the home page revalidates daily). Crawlers receive full HTML without JavaScript.

### 4.1 Routes and canonicals

- **`lib/routes.ts`** lists 15 static routes. Each has an `updated` date and the source files that determine it.
  - `publicRoutes()` adds one `/private-chef/[place]` page per published place (today, Connecticut), making 16 URLs.
  - `app/sitemap.ts` maps this list to `<loc>` and `<lastmod>`, with no `priority` or `changefreq`.
- **Canonical origin:** `https://www.chefraygennaro.com` (`site.url`). Every indexable page names itself as canonical.
  - The 404 page and `/invite/*` name no canonical.
  - `/invite/*` and `/api/*` are noindex and disallowed.
- **Host redirects** (`middleware.ts`):
  - the apex → www is handled by Vercel;
  - legacy domains → www, via `LEGACY_HOSTS`;
  - `chef-ray-gennaro.vercel.app` → www, 308 with path and query kept, except `/api/`.
  - Preview deployments are behind Vercel Authentication, and Vercel sends `X-Robots-Tag: noindex` on them.

### 4.2 What machines read

| Surface | Source | Notes |
|---|---|---|
| `/robots.txt` | `app/robots.ts` | One group for `*`: allow `/`; disallow `/api/` and `/invite/`; sitemap. |
| `/sitemap.xml` | `app/sitemap.ts` ← `lib/routes.ts` | Only canonical, indexable URLs, with true per-page dates. |
| JSON-LD on every page | `components/seo/JsonLd.tsx`, `Breadcrumbs.tsx` ← `lib/structured-data.ts` ← `content/entity.ts` | One `@graph`. See §6. |
| FAQ markup | `components/seo/FaqJsonLd.tsx` | Valid markup. Google no longer shows FAQ rich results for most sites. It is kept because other engines and assistants read it. |
| Open Graph and Twitter | `lib/seo.ts` (`pageMeta`, `openGraphDefaults`, `shareCard`) | Every page carries the share card, site name, type and locale. |
| `/llms.txt`, `/llms-full.txt` | `lib/llms.ts` | Generated from the same content modules as the pages, so it cannot drift from them. Not a ranking signal for any major engine. It is kept as a cheap, accurate summary for assistants that do read it. |
| IndexNow key | `public/db9f6a2e6dc1acc333329577edb31d19.txt` | Public by design. It proves ownership to IndexNow and nothing else. |

---

## 5. Crawlers, robots and indexing

### 5.1 Application level: verified open

`npm run seo:audit` parses the live `robots.txt` and checks every sitemap path against 15 user-agent tokens: Googlebot, Bingbot, Applebot, DuckDuckBot, YandexBot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended and CCBot. All are allowed.

### 5.2 Model-training crawlers: the owner's decision

GPTBot, Google-Extended, Applebot-Extended, ClaudeBot and CCBot are allowed today. Refusing them is a business decision with trade-offs (`PLATFORMS.md` §4):
- Google-Extended also governs grounding in Gemini.
- Refusing training crawlers does not remove the site from search.

**The change was not made.** Decide, then change `app/robots.ts` deliberately.

### 5.3 Infrastructure level: not verifiable from here

The Vercel firewall configuration could not be read with the available permissions. A request sent with a crawler's user-agent proves only that nothing blocks *that string*. It does not prove the real crawler, arriving from its own network, gets through.

Vercel's managed "AI Bots" ruleset is inactive by default. That is unverified here: confirm it in **Vercel → Firewall**. The proof that a genuine crawler visited is only in Search Console (Crawl stats), Bing Webmaster Tools and Vercel's logs.

### 5.4 Sitemap and indexing

- Production had build-time lastmods. The branch emits real dates (2026-12-10 for every page today, which is when their sources last changed).
- On the first production deploy after merge, IndexNow submits all 16 URLs once, because every `updated` value is new to it. Afterwards it submits only changed pages.
- **Google does not use IndexNow.** For Google:
  - submit the sitemap in Search Console once it is verified;
  - use URL Inspection for priority pages.
- Indexing is not guaranteed by any of this. Nothing here establishes that Google has indexed a page.

---

## 6. Structured data (deliverable 20)

One `@graph` per page, with stable `@id`s (`lib/structured-data.ts`):

| Node | `@id` | Content and source |
|---|---|---|
| `Person` | `/#chef` | Names, given and family name, job title, home locality, alumni with sources, a portrait `ImageObject` (an authorized photograph), `knowsAbout`. `sameAs` lists Ray's own profiles: Instagram and his Edible Nutmeg contributor page. `subjectOf` lists press coverage, as `NewsArticle` for journalism and `CreativeWork` otherwise; `datePublished` appears only where the full date is known. |
| `ProfessionalService` | `/#business` | Name, founder, founding date (state record), **locality-only address** (New Haven, CT, US), area served, an offer catalog of the services the site describes. Gains `hasMap` and `sameAs` for the Business Profile only when `NEXT_PUBLIC_GBP_URL` is set. |
| `WebSite` | `/#website` | Name, publisher, language. |
| Page node | `<url>#webpage` | `ProfilePage` (/chef, main entity Ray), `ContactPage` (/inquire), `CollectionPage` (/press, /gallery), otherwise `WebPage`. `dateModified` comes from `lib/routes.ts`. |
| `BreadcrumbList` | `<url>#breadcrumb` | Every page below the home page. |
| `FAQPage` | — | /questions (each Question with the `url` of its answer), the Connecticut page, /weddings and /destination-dining. |
| `Event` | `/classes#class-<date>` | Each upcoming Consiglio's demonstration (`classEventNodes`): Consiglio's as organizer, Ray as performer, the venue by locality only, no price. A schedule page is not eligible for Google's event experience; the data serves engines and assistants that read it. |

Absent on purpose:
- `Review` and `AggregateRating`: self-serving review markup is against Google's policy.
- Street address, coordinates and `telephone`.
- Prices: historical prices are reported only as history in the copy, never as an offer.

`tests/e2e/discovery.spec.ts` asserts all of this on every route.

---

## 7. GEO evaluation framework (deliverable 17)

**Generative engines cannot be ranked against.** They can only be observed. `geo-queries.csv` holds 30 fixed queries (G01–G30) in six groups:
- brand and identity;
- services;
- location;
- trust and evidence;
- comparison;
- logistics.

**Protocol**, monthly and on the same days each month:
1. Run each query in Google (including AI Overviews where shown), Bing/Copilot, ChatGPT search, Perplexity and Gemini.
2. Use a logged-out or clean session, US-CT location where the product allows it, with no follow-up prompts.
3. Record per engine:
   - whether the site is cited;
   - which URL is cited;
   - whether the answer is factually correct against `content/research.ts`;
   - which third-party sources are cited instead;
   - any wrong claims, verbatim.

**Measures:**
- citation share: the fraction of queries citing chefraygennaro.com;
- accuracy: wrong claims per run;
- the third-party sources assistants prefer, since these are the off-site fixes.

**Limits:** answers vary by session, location and time, so one observation is an anecdote. Use trends over three or more runs. No baseline run was recorded in this change. The first run is roadmap item 30-1.

---

## 8. Google Business Profile, Maps and reviews (deliverables 22–24, 33, 34)

Full detail is in `GOOGLE.md`.

### 8.1 Assessment

- **Business Profile:** none could be found for Ray, by name or business name, on 2026-12-11. Its existence is undetermined; it may exist unverified or under another name.
- **Recommended setup:** a *service-area business* with the address hidden, service areas limited to the Connecticut areas Ray actually serves, the closest primary category Google offers ("Personal chef" if it exists), and "Caterer" as secondary. The details are in `GOOGLE.md` §1.
- **Maps:** no embedded map. A service-area business with a hidden address has nothing honest to pin, and an embed costs performance. The profile link is the integration: `NEXT_PUBLIC_GBP_URL` adds `hasMap` to the structured data and a "Read on Google" link.

### 8.2 Reviews implementation

| Piece | Where | Behaviour |
|---|---|---|
| Adapter | `lib/google-reviews.ts` (server-only) | Places API (New) Place Details, field mask `rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks`, a 4-second timeout, ISR cache (`GOOGLE_REVIEWS_REVALIDATE`, minimum 300 s, default 3600 s). Keeps Google's order and text; drops reviews without author or text; accepts only https links. |
| Component | `components/home/HomeGoogleReviews.tsx` (home page, after Recognition) | **off** (no profile URL): renders nothing. **fallback** (flag off, missing or invalid config, or API error): one link, "Read Chef Ray's reviews on Google". **ok**: rating, count, the up to five reviews Google selects, author links, and "Reviews and rating: Google Maps" attribution. |
| Safety | | The key never reaches the browser. There is no API route, so no open proxy can spend quota. A failure degrades to the link and never breaks the page. No markup is emitted. |

**Configuration (Vercel production environment, all absent today):**

| Variable | Secret? | Value |
|---|---|---|
| `GOOGLE_REVIEWS` | no | `on` |
| `GOOGLE_PLACE_ID` | no | The verified profile's Place ID |
| `GOOGLE_PLACES_API_KEY` | **yes** | A key restricted to the Places API (New) |
| `NEXT_PUBLIC_GBP_URL` | no | The profile's public Maps URL |
| `GOOGLE_REVIEWS_REVALIDATE` | no | Optional, in seconds |

### 8.3 Cost

Places API (New) is billable. Place Details with `reviews` and `rating` falls in a higher SKU tier than basic fields. A one-hour cache keeps calls to roughly 24 a day per cached page and region, not one per visitor.

No price or free-usage figure is quoted, because none could be verified from this session. Check Google's Maps Platform pricing page before enabling.

Billing on the Google Cloud project is the owner's decision. Set a daily quota of about 100 requests and a budget alert (`GOOGLE.md` §4–5).

---

## 9. Measurement and attribution (deliverables 25, 26)

### 9.1 Lead attribution

`lib/attribution.ts` already captured first and last touch: UTM fields, referrer host and landing page, held in session and local storage, never in cookies. This change adds `classifyChannel`:

| Channel | Rule (first match wins) |
|---|---|
| `paid` | `utm_medium` cpc, ppc, paid, paidsearch, paid_social or display |
| `email` | `utm_medium` email or newsletter |
| `ai_assistant` | Referrer or `utm_source` chatgpt.com, openai.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, you.com, meta.ai, poe.com, phind.com or kagi.com |
| `local_listing` | `utm_campaign` or `utm_source` gbp, a source or campaign naming the Business Profile or Google Maps, or referrer maps.google.com (tag the profile's website link `?utm_source=google&utm_medium=organic&utm_campaign=gbp`) |
| `organic_search` | Referrer google, bing, duckduckgo, yahoo, brave search, ecosia, startpage, yandex, baidu or qwant, or `utm_medium` organic |
| `social` | Referrer or source instagram, facebook, threads, tiktok, linkedin, x/twitter, pinterest, youtube, reddit or nextdoor, or `utm_medium` social |
| `referral` | Any other referrer or source |
| `direct` | None of the above |

The channel and first channel appear in the inquiry email ("Discovery channel") and the stored lead record. The `inquiry_delivered` analytics event carries `channel`, `first_channel` and `landing`, a bare path with no query. **No personal data goes to analytics.**

Limits: many AI apps and in-app browsers send no referrer, so some assistant traffic will read as `direct`. ChatGPT search adds `utm_source=chatgpt.com` to its links, which is caught.

### 9.2 Search performance

**Search Console and Bing Webmaster Tools are not yet verified.** Their reports are the only source of impressions, clicks, queries and position. Verification steps:
- **Search Console:** a DNS TXT record (a domain property) needs Eric's go-ahead for the DNS change. The alternative is a URL-prefix property with an HTML-file verification that can be committed.
- **Bing:** its verification file is already live (§13). Import from Search Console once verified.

`npm run seo:gsc` (`scripts/seo/gsc.mjs`) reads the Search Console API with read-only access: totals against the previous window, queries by keyword cluster, striking-distance and unclicked page-one queries, pages, sitemaps and URL Inspection. The weekly `search-performance.yml` workflow runs it once the `GSC_SERVICE_ACCOUNT_JSON` secret exists. Setup: `GROWTH.md` §5.

---

## 10. QA tooling and monitoring (deliverables 27, 28)

| Tool | What it proves |
|---|---|
| `npm run seo:audit` (`scripts/seo/audit.mjs`) | Plain-HTTP crawl of the sitemap, as a crawler sees it. **Critical checks:** robots and the 15 tokens, sitemap format, origin, duplicates, lastmod validity, 200 status with no noindex, canonical equals loc, title, description, one h1, `lang`, JSON-LD parses, no staging hosts in public data, internal links resolve, a real 404, `llms.txt` links resolve. **Advisories:** lengths, og:image, thin pages, alt text, redirects, shared descriptions, identical lastmods. Exit 1 on critical. `--base http://localhost:3000` for a local build; `--json <file>` for the inventory. |
| `npm run seo:lastmod` (`scripts/seo/lastmod.mjs`) | Reports routes whose `updated` date differs from their sources' last commit date (exit 1). `--write` fixes them. |
| `npm run seo:indexnow` (`scripts/seo/indexnow.mjs`) | `--changed <base> <head>`, `--urls`, `--all`, `--dry-run`. Checks the key file is live and each URL answers 200 before submitting to `api.indexnow.org`. |
| `npm run seo:gsc` (`scripts/seo/gsc.mjs`, rules in `gsc-lib.mjs`) | What Google measured: clicks, impressions, clusters, striking distance, index status. Read-only; exits 0 with a notice when not connected. `--inspect`, `--out <file>`, `--write-keywords`. |
| `.github/workflows/search-performance.yml` | Every Monday and on demand: `seo:audit` against production (a critical defect fails the run, and GitHub emails Eric), then `seo:gsc --inspect`. Reports in the run summary and a 90-day artifact. |
| `tests/e2e/growth.spec.ts` (CI) | The report's rules offline; titles of 70 characters or fewer; FAQ anchors and their FAQPage urls; class Event data with no street address or price; verification meta only when configured. |
| `.github/workflows/indexnow.yml` | Runs on a successful production deployment status, plus a manual dispatch. Read-only repository permission; no secrets. |
| `tests/e2e/discovery.spec.ts` (CI) | Sitemap equals the registry; robots; per-route indexability, canonical, og and JSON-LD; the entity graph; the 404 has no canonical; the IndexNow key; the reviews adapter's off, fallback, error and timeout states and normalization; channel classification. |
| `tests/e2e/domains.spec.ts` (CI) | vercel.app → www, 308 with path and query kept; `/api` not redirected. |

**10.3 Monitoring.** The recommended cadence is in `docs/OPERATIONS.md`:
- `seo:audit` against production after each deploy and weekly;
- the Search Console Pages and Crawl stats reports, weekly once verified;
- the GEO run, monthly;
- the inquiry channel mix, monthly.

The weekly `search-performance.yml` run is the scheduled audit. Eric owns its alert: GitHub emails whoever last edited the schedule when a run fails.

---

## 11. Security and privacy (deliverable 32)

- **Secrets:** none were added or committed.
  - The one future secret, `GOOGLE_PLACES_API_KEY`, is read only in a server module. Next.js never inlines a variable without the `NEXT_PUBLIC_` prefix.
  - The IndexNow key is public by protocol.
- **No new endpoints.** No admin endpoint and no proxy: the reviews fetch happens at render time on the server, so visitors cannot trigger API calls.
- **No private location data:** no street address, coordinates or telephone in public data. `seo:audit` and the discovery spec fail on staging hosts leaking into public data.
- **Analytics:** Vercel Web Analytics and Speed Insights, cookieless. The new event fields are a channel enum and a bare path.
- **Previews:** behind Vercel Authentication, with Vercel's noindex header. The local review build refuses to build on Vercel or in CI.
- **The inquiry pipeline (`lib/leads.ts`) is untouched.** `/api/inquire` still works on every host, including vercel.app.

---

## 12. Visual preservation and QA (deliverables 31, 35)

| Check | Result | Where verified |
|---|---|---|
| `npm run check` (guard, duplicate media, TypeScript, ESLint, production build) | Pass, 0 warnings | Local |
| Playwright, desktop, tablet and phone | 221 passed, 18 skipped, 0 failed (205 before; 16 new) | Local; CI on the PR |
| Before/after screenshots, 17 routes × desktop and phone | 34 of 34 pixel-identical (0.000% differing pixels) | Local production build |
| `seo:audit` on the local build | 0 critical; 11 advisories, all lengths of existing copy (left unchanged under §02) | Local |
| `seo:audit` on production (pre-merge) | 0 critical; 13 × "no og:image" (fixed in this branch) | Production |
| Reviews component, mocked Places API | Renders within the existing home design at desktop and phone. Off and fallback states covered by tests. | Local (mock) |

The skipped tests are the suite's existing per-project skips (tablet and phone variants of desktop-only flows).

---

## 13. Change log (deliverable 36)

**New files**
- `lib/routes.ts`
- `lib/structured-data.ts`
- `lib/google-reviews.ts`
- `content/entity.ts`
- `components/home/HomeGoogleReviews.tsx`
- `scripts/seo/audit.mjs`, `lastmod.mjs` and `indexnow.mjs`
- `.github/workflows/indexnow.yml`
- `public/db9f6a2e6dc1acc333329577edb31d19.txt`
- `tests/e2e/discovery.spec.ts`
- this folder

**Changed files**
- `app/sitemap.ts`: from the registry; no priority or changefreq.
- `app/robots.ts`: `Host:` removed; policy comment.
- `lib/domains.ts` and `middleware.ts`: vercel.app → www.
- `app/not-found.tsx` and `app/invite/[token]/page.tsx`: no canonical.
- `lib/seo.ts`: `openGraphDefaults` and `shareCard`.
- `app/terms/page.tsx`: through `pageMeta`.
- `components/seo/JsonLd.tsx` and `Breadcrumbs.tsx`: graph builders and page nodes.
- `app/page.tsx`: home page node and the reviews component, which is off.
- `components/seo/FaqJsonLd.tsx`: comment only.
- `lib/attribution.ts`, `lib/lead-email.ts` and `components/inquiry/InquiryForm.tsx`: the discovery channel.
- `tests/e2e/domains.spec.ts`
- `package.json`: the `seo:*` scripts.
- `README.md`, `CLAUDE.md` and `docs/OPERATIONS.md`.

**Earlier, already live:**
- the Bing verification file ([#17](https://github.com/Ejsav/ChefRayGennaro/pull/17));
- Vercel Web Analytics and Speed Insights ([#18](https://github.com/Ejsav/ChefRayGennaro/pull/18)).

---

## 14. Blockers and external dependencies (deliverable 37)

| Blocker | Owner | Unblocks |
|---|---|---|
| Search Console verification (DNS TXT, or an HTML file) | Eric (DNS go-ahead) | Indexing data, sitemap submission, URL Inspection, crawl stats |
| Bing Webmaster Tools: confirm the site and submit the sitemap | Eric | Bing and Copilot data; IndexNow reporting |
| A Business Profile found, claimed or created, and verified | Ray | Local pack and Maps presence; reviews |
| A Google Cloud project with billing, plus a restricted Places API key | Eric and Ray | The reviews component |
| The chefraysgourmet.com redirect to www (a domain change) | Eric | Transfers off-site link equity and fixes stale links |
| Correct the off-site bios, locations and links (Yelp, MapQuest, both Facebook pages, Threads, Edible Nutmeg) | Ray | Entity consistency for search and assistants |
| A review of the Vercel firewall and bot rules | Eric | Certainty that real crawlers are not challenged |
| The training-crawler decision | Ray and Eric | `robots.ts` policy |

---

## 15. Proposals requiring approval (deliverable 30)

None of these were made: each changes copy or adds pages. The evidence is in `COMMERCIAL_OPPORTUNITIES.md`.

1. **`/catering`** (catering and trays) and **`/holiday-dining`** (Christmas Eve, the Feast of the Seven Fishes and holidays) are the two new pages with distinct demand and real source material. Town pages are not recommended: marketplaces own those results, and thin town pages would hurt.
2. **Home title.** `content/home.ts` has an unwired `home.seo`. Keep the live title, "Chef Ray Gennaro | Private Chef & Dining in Connecticut", because it carries "Connecticut". Delete or wire `home.seo` deliberately.
3. **Length advisories.** Titles over 70 characters, and descriptions outside 70–170, on /press, /private-chef/connecticut, /questions, /inquire and six others. Trim when the copy is next edited.
4. **The pricing answer appears five times.** Consolidate on /questions and link to it.
5. **Facts to check before any copy change** (unverified; nothing changed):
   - a possible Consiglio's class on 2026-12-17 that is absent from the classes dates;
   - Edible Nutmeg's two contributor URLs (the registry uses `/chef-ray-gennaro`);
   - a date discrepancy in one Hartford Courant reference.

---

## 16. Deployment and rollback (deliverable 38)

**Deploy:** merge the PR into `main`. Vercel builds production automatically. **This needs Eric's explicit go-ahead.**

After deploy:
1. Run `npm run seo:audit`. Expect 0 critical and no "no og:image".
2. Check that `curl -sI https://chef-ray-gennaro.vercel.app/chef` returns a 308 to www.
3. Check the IndexNow workflow run in GitHub Actions. Expect a one-time submission of all 16 URLs.
4. Submit a test inquiry from the live site, then confirm it arrives and shows a "Discovery channel" row.

**Rollback:** in Vercel → Deployments, promote the previous production deployment (instant). Or revert the merge commit on `main`.
- No data migration, DNS or environment change is involved, so a rollback is complete on its own.
- IndexNow submissions cannot be recalled, but they are harmless: they only ask engines to recrawl.

**Enabling reviews later:**
1. Set the variables in §8.2 for Production.
2. Redeploy.
3. Disable by setting `GOOGLE_REVIEWS` to anything but `on`. The page then shows the single Google link, and nothing breaks.

---

## 17. Roadmap (deliverable 39)

Ordered by expected leverage. **Nothing here is a ranking promise.**

**30 days**
1. Verify Search Console and Bing. Submit the sitemap. Inspect the home page, /chef and /private-chef/connecticut. Run the first GEO baseline (§7).
2. Find, claim or create the Business Profile (service area, address hidden). Add the tagged website link.
3. Redirect chefraysgourmet.com to www.
4. Correct the off-site listings, and merge or retire the duplicate Facebook page.
5. Decide the training-crawler policy.

**60 days**
1. Turn on Google reviews once the profile is verified and has reviews.
2. Ask past clients for Google reviews: a plain request, no incentives, never filtered.
3. Decide on the `/catering` and `/holiday-dining` proposals. Write them from Ray's own material if approved.
4. Second GEO run. Fix any wrong claims at their third-party sources.

**90 days**
1. Read Search Console queries against `keywords.csv`, and replace the "unavailable" figures with measured impressions.
2. Consolidate the pricing answer. Fix the length advisories.
3. Press: add new coverage to `content/research.ts` as it appears, which flows into `subjectOf`.

**180 days**
1. Review the channel mix from inquiries. Find which sources produce booked events, and reinvest there.
2. Reassess town pages only if Search Console shows real impressions for them.
3. Refresh `PLATFORMS.md`: crawler names and policies change.

---

## 18. Acceptance report (deliverable 40)

Levels: **L** = local build; **CI** = GitHub Actions on the PR; **Prod** = observed on production; **Ext** = external platform. The PR is not merged, so the changes are not yet in production. Nothing here establishes that any engine has indexed or crawled the site.

| Criterion | Status | Evidence |
|---|---|---|
| Production design essentially unchanged | Passed (L) | 34 of 34 screenshots pixel-identical |
| Existing routes functional | Passed (L, CI) | 221 Playwright tests; `seo:audit` 200 on all 16 sitemap URLs |
| No important public content removed | Passed (L) | No copy files changed; identical screenshots |
| No unexpected visual regressions | Passed (L) | As above |
| Inquiry operational | Passed (L, CI) | Inquiry e2e tests pass; `lib/leads.ts` untouched; `/api` excluded from the new redirect (domains spec) |
| Builds | Passed (L) | `npm run check` |
| Type checking | Passed (L) | `tsc` in `npm run check` |
| Linting | Passed (L) | ESLint, 0 warnings |
| Relevant automated tests | Passed (L) | 221 passed, 0 failed. CI result in the PR. |
| Public URLs eligible for indexing | Passed (L); Passed (Prod, pre-change) | 200, no noindex, self-canonical, robots allow, in the sitemap |
| Private and preview environments protected | Passed (Prod) | Previews behind Vercel Authentication with Vercel's noindex; `/api` and `/invite` noindex and disallowed; review build refused on Vercel and CI |
| Canonicals correct | Passed (L) | Audit: canonical equals loc on every page; 404 and invite have none |
| Redirects correct | Passed (L, CI); Blocked (Prod) until deploy | domains spec: vercel.app → www 308, path and query kept, `/api` not redirected |
| Robots reflects deliberate policy | Passed (L) | One documented rule; the training-crawler decision recorded as the owner's |
| Sitemap URLs valid | Passed (L) | Registry equals sitemap; all 200; valid lastmod |
| Structured data accurate and consistent | Passed (L) | Built from `content/entity.ts` and `research.ts`; JSON-LD parses; spec asserts the graph; no Review, rating, address or coordinates |
| Machine-readable info consistent | Passed (L) | `llms.txt` generated from the same content; audit checks its links |
| Crawlers not blocked by the application | Passed (L, Prod) | 15 tokens allowed on every path |
| Infrastructure crawler uncertainty documented | Passed | §5.3; the firewall is not readable here |
| Google reviews authentic and compliant where enabled | N/A (not enabled) | The implementation follows §8.2; the adapter is covered by tests |
| Missing Google credentials don't break the site | Passed (L, CI) | Off and fallback states tested; the home page renders unchanged |
| External API failures don't break the site | Passed (L, CI) | 403, 429, 500 and timeout fall back to the link |
| No credentials exposed | Passed (L) | None added; the reviews key is server-only; guard and review of the diff |
| Analytics collect no unnecessary personal data | Passed (L) | Event fields: channel enums and a bare path |
| No billable infrastructure activated | Passed | No services, keys or subscriptions created |
| Search intelligence accurately sourced | Passed | Sources listed in each appendix; observed dates recorded |
| Unverified metrics identified | Passed | All volume, CPC and competition fields "unavailable"; Business Profile existence "undetermined" |
| Components maintainable | Passed | Single registries (routes, entity); scripts and tests; rules in §1 and `CLAUDE.md` |
| AEO and GEO recommendations evidence-based | Passed | `COMMERCIAL_OPPORTUNITIES.md` §8; the §7 protocol |
| No ranking guarantees | Passed | Stated in §5.4 and §17 |
| Operational documentation exists | Passed | This file; `GOOGLE.md`; `docs/OPERATIONS.md`; `CLAUDE.md` |
| Indexed by Google and Bing | Blocked (Ext) | Search Console and Bing not verified (§14) |
