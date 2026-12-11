# Organic growth: the plan to 1,000 visitors a month, and how it is measured

Written 2026-12-11. This is the operating plan on top of the discovery foundation in `README.md`. That file holds the rules; this one holds the target, the channels that can reach it, the order of work and the measurement loop. Every rule in `README.md` §1 still applies. Above all, no search figure is ever estimated or invented.

---

## 1. The target, stated honestly

**Eric's goal:** more than 1,000 people a month arriving from organic discovery, most of them leading to bookings.

**Where the site starts (2026-12-11):**

| Signal | State | Source |
|---|---|---|
| Launch | 2026-12-08, three days ago | `CLAUDE.md` |
| Search for "Chef Ray Gennaro" | The site does not appear yet. Edible Nutmeg's contributor page and a copy of the Courant feature appear instead. | Web search, 2026-12-11 |
| Domain Rating (Ahrefs, free check) | chefraygennaro.com **0**; chefraysgourmet.com **0.5** | `authority-baseline-2026-12-11.json` |
| Who holds "private chef + Connecticut town" | Take a Chef (DR 66), Cozymeal (71), Yhangry (70), Thumbtack (90) | Same file; `COMMERCIAL_OPPORTUNITIES.md` §4 |
| Google Business Profile | None found by the audit. Ray owns any that exists. | `EXTERNAL_AUTHORITY.md` §1 |
| Search Console, Bing Webmaster Tools | Not verified | `README.md` §14 |
| Search volume data | Unavailable. Semrush is connected with no API units, and Ahrefs is on the Free plan (both checked 2026-12-11). | `keywords.csv`, `volume_source` |

**What "most lead to bookings" means in practice.** On any site, most visitors do not inquire. They include people comparing options, readers of the press coverage, class seekers and people looking for a job. So the number to manage is not visitors. It is:

```
booked events = organic visitors × inquiry rate × booking rate
```

Both rates are Ray's own and are measured, not assumed. Each inquiry records its discovery channel (`lib/attribution.ts`), and Ray knows which inquiries booked. This plan therefore steers toward the *right* 1,000 visitors: the ones searching for what Ray actually offers, near where he cooks.

**What will not get there.** Ranking a DR 0 site against marketplaces with DR 66 to 90 on "private chef connecticut" will not happen soon. Publishing a page per town would add near-duplicate doorway pages, which Google's spam policies target, and it would claim service areas Ray has not confirmed. Neither is in this plan.

## 2. Where 1,000 a month can come from

Ordered by expected leverage. No row carries a traffic figure, because none has been measured yet. The weekly report (§4) fills that in.

| # | Channel | Why it can deliver | What unlocks it | Owner | Measured by |
|---|---|---|---|---|---|
| 1 | **Google Maps and the local pack** | "Private chef near me", "caterer New Haven" and "private chef New Haven" are decided largely by relevance, distance and prominence. Domain Rating does not decide them. This is the one lane where a new site is not outgunned by marketplaces. | A verified Business Profile, with Eric added as Manager; the right categories; photos; real reviews | Ray, then Eric | Business Profile insights (Windsor.ai); the `local_listing` channel on inquiries |
| 2 | **Branded search** | The Courant feature, Instagram, the Consiglio's classes, radio and word of mouth all send people to search his name. Today that traffic lands on Edible Nutmeg and a copy of the Courant. | Search Console verification and indexing; off-site bios linking to the site; redirecting chefraysgourmet.com | Eric, Ray | The `branded-entity` cluster in the weekly report |
| 3 | **Occasion and niche queries** | Rehearsal and welcome dinners, Italian-American private chef, cooking classes in New Haven, private chef vs caterer, holidays. Marketplaces cover these thinly. | Shipped in this change (§3) | Done | The `weddings-celebrations`, `italian-american`, `cooking-classes` and `comparisons-how-it-works` clusters |
| 4 | **Pages gated on Ray's answers** | `/catering` (trays, portions, lead times) and `/holiday-dining` (Christmas Eve and the Feast of the Seven Fishes; publish by October 2027) | The Ray intake (§6) | Ray, then a build | The `catering-trays` and `holidays-seasonal` clusters |
| 5 | **Editorial: Ray's recipes and New Haven food** | The only lane that plausibly produces four-figure monthly traffic for a one-chef business. It converts least, but it builds his name. | Ray's real recipes and photos. Nothing AI-written or AI-imaged may stand in for his work (`CLAUDE.md`). | Ray's decision | New clusters in the report's "unmapped" list |
| 6 | **Referral and press** | An Edible Nutmeg contributor page (DR 78) that links to the site; Consiglio's class page naming and linking him; future press | `EXTERNAL_AUTHORITY.md` §6 | Ray, Eric | `referral` inquiries; Ahrefs DR once it is checked again |
| 7 | **AI assistants** | ChatGPT, Perplexity, Gemini and Copilot answer "who is a private chef in New Haven" from consistent sources. Every FAQ answer now has its own URL. | Consistent off-site facts; the GEO protocol in `README.md` §7 | Eric | The `ai_assistant` channel; the monthly GEO run |

## 3. What this change shipped

**Measurement**
- `npm run seo:gsc` (`scripts/seo/gsc.mjs`, rules in `gsc-lib.mjs`). It reads Search Console with read-only access and reports:
  - clicks, impressions, CTR and position against the previous window;
  - every reported query mapped to the 231 tracked keywords in `keywords.csv` and grouped by cluster, with unmapped queries listed as new demand;
  - striking-distance queries (position 4 to 20) and page-one queries with no clicks;
  - per-page performance, sitemap status, and URL Inspection for every sitemap URL (`--inspect`).
  - `--write-keywords` adds measured `gsc_*` columns to `keywords.csv`. It never writes `monthly_volume`, because impressions are not search volume.
- `.github/workflows/search-performance.yml`, every Monday and on demand:
  - the production discovery audit, which fails the run on a critical defect so GitHub emails Eric;
  - then the Search Console report, in the run summary and as a 90-day artifact.
  - It stays green and says "not connected" until the secret exists (§5).
- Search Console verification by meta tag: set `GOOGLE_SITE_VERIFICATION` in Vercel (§5). DNS verification needs no code.

**On-page, from sourced facts only** (`content/research.ts`; nothing about Ray was added)

| Page | Change | Cluster |
|---|---|---|
| `/weddings` | Title now leads with "Rehearsal Dinners & Weddings in Connecticut". A rehearsal-dinner question was added. The page's questions are now FAQPage data. | Weddings |
| `/destination-dining` | Title cut from about 85 to 64 characters. FAQPage data added. | Destination |
| `/private-chef/connecticut` | "Italian-American Private Chef in Connecticut" | Core, Italian-American |
| `/menus` | "Sample Italian-American Private Dining Menus" | Italian-American |
| `/classes` | "Italian Cooking Classes & Demonstrations, New Haven". Upcoming Consiglio's dates are now `Event` data, with the venue by locality only and no price. | Classes |
| `/experiences` | "Private Dining at Home, Weddings & Events" (was 72 characters) | Core |
| `/gallery` | "Portfolio: Food, Events & Classes" no longer competes for "Private Chef in Connecticut" | Cannibalization fix |
| `/press` | "Press: Hartford Courant, News 12 & More" | Branded |
| `/chef` | Meta description names Chef Ray's Gourmet | Branded |
| `/questions` | Two new answers: "Should I hire a private chef or a caterer?" and "Can I book Chef Ray for a holiday?". The equipment and cleanup answers now give the Courant's attributed report. Every answer has its own anchor and URL in the FAQPage data (`/questions#cost`), and a link opens that answer. | Comparisons, pricing, holidays |

**Verification**
- Every public title is 70 characters or fewer and names Chef Ray Gennaro, which `tests/e2e/growth.spec.ts` enforces.
- 31 of 34 full-page screenshots (17 routes at desktop and phone) are pixel-identical to `main`. The other three are /weddings and /questions, which grew by the new answers in the existing design.

## 4. The measurement loop

| Cadence | What | Where |
|---|---|---|
| Weekly (automatic) | Production audit, plus the Search Console report and URL Inspection | GitHub → Actions → Search performance → the run summary |
| Monthly | `npm run seo:gsc -- --write-keywords`, then commit `keywords.csv`. Read the striking-distance list and fix titles and copy for those pages first. | Locally, with credentials |
| Monthly | GEO run (`README.md` §7); the inquiry channel mix from lead records | `geo-queries.csv`; office email "Discovery channel" |
| Monthly, once connected | Business Profile insights: searches, calls, website clicks | Windsor.ai |
| At 90 days | Decide on the editorial lane (§2, row 5) and the gated pages, with measured impressions in hand | This file |

**Leading indicators, in order** (milestones, not promises):
1. All 16 sitemap URLs pass URL Inspection.
2. The site is the first result for "Chef Ray Gennaro".
3. The Business Profile is verified, with its first ten genuine reviews.
4. Impressions rise for the non-branded clusters.
5. The first inquiry arrives with channel `organic_search` or `local_listing`.
6. Organic and local inquiries book at a rate Ray can see.

No date is promised for 1,000 a month. The weekly report shows the real trend within weeks of Search Console being connected.

## 5. Setup that only Eric can do

**A. Verify Search Console** (one of these):
- **Domain property (recommended):** Search Console → Add property → Domain → `chefraygennaro.com`, then add the TXT record it gives at the DNS host. This is a DNS change, Eric's call.
- **URL-prefix property:** add `https://www.chefraygennaro.com/`, choose "HTML tag", copy only the `content` value into a Vercel production variable `GOOGLE_SITE_VERIFICATION`, redeploy, then click Verify.

Then submit `https://www.chefraygennaro.com/sitemap.xml`, and import the property into Bing Webmaster Tools.

**B. Connect the weekly report**
1. Google Cloud console → a project → enable **Google Search Console API**.
2. IAM → Service accounts → create one → Keys → add a JSON key.
3. Search Console → Settings → Users and permissions → add the service account's email with **Full** permission.
4. GitHub → the repository → Settings → Secrets and variables → Actions:
   - secret `GSC_SERVICE_ACCOUNT_JSON` = the whole JSON file;
   - for a URL-prefix property only, variable `GSC_PROPERTY` = `https://www.chefraygennaro.com/`.
5. Actions → Search performance → Run workflow.

GitHub pauses scheduled workflows in a repository with no activity for 60 days, and emails before it does. Any push resumes it.

**C. Windsor.ai** (conversational access to the same data): connect Search Console after step A. Connect the Business Profile once Ray has added Eric as a Manager (§6).

**D. Real volume data** (optional; any one): an Ahrefs plan above Free, Semrush API units, or Google Keyword Planner, which is free with a Google Ads account. Until then, `monthly_volume` stays "unavailable".

## 6. What only Ray can do

**The Business Profile.** Ray owns it, and Eric does not need his password.
1. Ray creates or claims the profile as a **service-area business** with the address hidden.
   - Primary category: the closest Google offers to "Personal chef". Secondary: "Caterer".
   - Service areas: the Connecticut towns he actually serves.
2. Ray adds Eric: Business Profile → Menu → Business Profile settings → **People and access** → Add → Eric's email → **Manager**.
   - Managers can edit, post, add photos and reply to reviews.
   - Only owners can add or remove people or delete the profile.
   - Some features unlock seven days after Eric accepts.
3. Website link on the profile: `https://www.chefraygennaro.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`, so those inquiries read as `local_listing`.
4. Eric sets `NEXT_PUBLIC_GBP_URL` to the profile's Maps link. That adds `hasMap` and `sameAs` to the business's structured data and a "Read on Google" link (`GOOGLE.md`).
5. Ray asks past clients for Google reviews: a plain request, with no incentive and no filtering.

**The Ray intake.** Each answer unlocks a page or a fix. Send it as is:

> Ray, a few quick answers so the website can start pulling in clients from Google. Short answers are fine.
> 1. Catering trays: which dishes and sizes, how many people each tray feeds, pickup or delivery (and where), how much notice you need, and whether we can publish prices or keep them by quote.
> 2. Holidays: do you take Christmas Eve or Feast of the Seven Fishes dinners or trays? If so, in which format, and what's the last day to order?
> 3. Is "up to twenty guests" a real limit for an in-home dinner, or can you do more?
> 4. The Waverly Inn: Chester or Cheshire? And are you still at La Foresta in any role?
> 5. Fairfield County (Greenwich, Westport, Darien): do you want that work? Any past events there we may mention (no client names)?
> 6. Pricing: (a) publish a "from" price, (b) say press figures were past events and current pricing is by proposal, or (c) keep it by proposal only?
> 7. Can we ask three or four past clients for a short quote we can publish with their first name and town?
> 8. Would you share a few of your own recipes and photos for a recipe section? Only your real dishes.
> 9. Does your Google Business Profile exist? If yes, add me as a Manager. If no, let's set it up together.

## 7. What not to do

- Publish town pages, buy links, or post reviews from anyone but real clients.
- Mark up ratings or reviews on the site (`README.md` §1).
- Put an estimated volume, a ranking promise or a conversion rate in any document or page.
- Let AI-generated text or images stand in for Ray's recipes, food or story.
- Submit pages to Google's Indexing API: it covers only job postings and livestreams.
