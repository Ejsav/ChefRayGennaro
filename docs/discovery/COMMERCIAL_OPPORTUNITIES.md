# Commercial search opportunities

Collected 2026-12-11. Companion files: `keywords.csv` (231 queries) and `geography.json` (24 markets). Every recommendation here is a proposal. Nothing in this document has been applied to the site, and no new page should be built without Eric's and Ray's approval.

## 1. Summary

- **The site is not yet visible for its own name.** Searches for "Chef Ray Gennaro", "chefraygennaro.com", "Chef Ray's Gourmet" and "Raymond Aurioso chef" did not return the site on 2026-12-11. Instead they returned the Edible Nutmeg contributor page, the 2021 Patch article and `solwd.net`, a copy of the Hartford Courant feature. The site launched on 2026-12-08, so this may be indexing lag. Verifying the site in Search Console and Bing Webmaster Tools is the first action. It needs Eric.
- **Third-party copies already shape what answer engines say about Ray.** The Courant copy on `solwd.net` reports per-person private-party prices from 2025 and says Ray travels out of state. The search tool's own summaries repeated those prices when asked about Feast of the Seven Fishes. The site deliberately publishes no price, so the only figures in circulation are third-party ones. Ray needs to decide how to handle this (section 7, item M).
- **Generic "private chef + place" searches belong to marketplaces.** Take a Chef, Cozymeal, Thumbtack, Airbnb Services, Care.com and Yhangry appeared for every Connecticut town and county searched. No independent chef's own site appeared in any of them. Town pages would compete with marketplace pages that exist for nearly every town, and would add near-duplicates to the site. The recommendation is **no town pages**.
- **Ray can win where the marketplaces are thin:** Italian-American heritage, rehearsal and welcome dinners, the Courant feature and his other press, Consiglio's classes, Christmas Eve / Feast of the Seven Fishes (if the evidence holds) and catering trays.
- **Cannibalization exists but is small and fixable.** Three titles say "Private Chef in Connecticut". The home page title comes from the layout default, not from `content/home.ts`. The pricing question has five near-identical answers. Details are in section 5.

## 2. Method and data limitations

**No search-volume data.** This project has no access to Google Keyword Planner, Search Console, Ahrefs, Semrush or Google Trends, and no published volume figure for these queries was found. Every `monthly_volume`, `cpc` and `competition` field in `keywords.csv` is therefore "unavailable". Do not read the priorities as demand rankings. They combine business fit, intent, evidence and observed competition (section 3).

**What was observed.** 48 searches through the WebSearch tool (US results) on 2026-12-11 recorded which domains appeared for representative queries. These are dated observations of one tool's results:

- They are not Google rankings. The tool's engine and its ranking are not disclosed, and results are not geolocated.
- Local packs, map results and AI Overviews could not be observed, because the tool returns organic links only. Those columns say "not observable". Some prompts in the AEO inventory reflect what a person might ask an assistant, but whether Google shows an AI answer for them is unknown.
- Platform figures quoted in competitor snippets (chef counts, per-person averages) are the platforms' own marketing claims. They are recorded as observations, never as market data.
- 73 of the 231 queries were observed directly or through a combined query; the `data_source` column names the query actually run. The rest rely on judgment and are marked "not observed".

**Assessments.** Difficulty, commercial value and priority are labeled assessments, each with a confidence level (high, medium or low). Confidence is low wherever no SERP was observed.

**Facts about Ray.** Every factual claim in this document comes from `content/research.ts`, `lib/site.ts` or `docs/EXECUTIVE.md`, or is marked as a third-party report that the repository does not yet hold.

## 3. Prioritization model

Each opportunity is scored from 0 to 3 on nine factors. The weights reflect what makes a lead worth having for a one-chef business.

| Factor | Weight | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| Demand evidence (DE) | 1 | none | plausible, no competitor targets it | several competitors have dedicated pages, or third parties already rank for Ray's name | a cited volume figure (none available, so the practical maximum is 2) |
| Business relevance (BR) | 2 | not offered | inquiry-only or unconfirmed | offered, secondary | core, documented offering |
| Transactional intent (TI) | 1 | irrelevant | informational | commercial investigation or navigational | hire or book |
| Geographic feasibility (GF) | 1.5 | unsuitable | destination inquiry only | within Connecticut | home base or documented presence (New Haven, New Haven County) |
| Competitive ease (CD, inverse of difficulty) | 1 | saturated by national brands | marketplace-dominated | mixed or local | thin, or branded |
| Differentiation (DF) | 1 | none | weak | clear (Italian-American roots, press) | unique to Ray (his name, the Courant, Food & Fire, Consiglio's) |
| Booking value (BV) | 1 | none | low (tickets booked by a venue) | a dinner | a multi-guest celebration or event |
| Implementation ease (IC, inverse of cost) | 1 | needs a service confirmation | new page and new facts from Ray | new section, or third parties must act | a change to existing copy or metadata |
| Evidence quality (EQ) | 1.5 | no basis | needs Ray's input | mostly sourced | every claim already in `content/research.ts` |

**Score** = weighted sum, 0 to 33. **P1** ≥ 26, **P2** 20 to 25.5, **P3** < 20.

**Gates and overrides**

- **Skip** whenever BR = 0 or GF = 0, regardless of score. This covers services Ray does not offer and markets that are unconfirmed and outside the state.
- **Gated** whenever EQ ≤ 1. The item keeps its priority, but nothing may be published until the missing evidence or approval exists.
- **Risk override:** an item that corrects misinformation already circulating about Ray moves up one tier.

In `keywords.csv` the same logic is applied by judgment, query by query, without a numeric column.

## 4. Competitive landscape (observed 2026-12-11)

| Type | Who appeared | Where | What their pages do well |
|---|---|---|---|
| Booking marketplaces | Take a Chef, Cozymeal, Yhangry, ChefMaison | Every Connecticut town and county searched, Westchester, the Hamptons, NYC | A programmatic page per town, platform averages ("guests usually book around…"), chef cards with ratings, FAQ blocks on cost and inclusions, and occasion pages (Thanksgiving, New Year's Eve, bachelorette, corporate) |
| Lead and listing marketplaces | Thumbtack, Bark, GigSalad, The Bash, Care.com, Fash, Superpages, BBB | Town pages; cost questions | Cost guides, reviews that describe specific occasions (anniversaries, 50th birthdays, a proposal), "hired N times" counts |
| Airbnb Services | Chef listings on many country domains (airbnb.ca, .co.uk, .gy and others) | Nearly every town; vacation-house queries | Per-guest prices and minimums, instant booking. Many listings are NYC-based chefs who travel to Fairfield County |
| Wedding directories | Zola, The Knot, WeddingWire | Rehearsal dinners, intimate weddings, Italian wedding catering in New Haven | Filters by cuisine and diet, starting prices, reviews |
| Local caterers and restaurants | Sally's Apizza, Frank Pepe's and Pizza Plus (via ezCater), Olmo, Spice Catering, Cafe Laurel, Small Kitchen Big Taste | Trays, intimate weddings, rehearsal dinners | Downloadable tray menus with portions and minimums |
| Editorial | Crain's Currency (Greenwich private chefs), Dan's Papers, Haute Living, CTbites caterer guides, radio-station Seven Fishes guides | Luxury, Hamptons, Seven Fishes, corporate | Authority and named chefs |
| Household staffing | Job boards and agencies | Greenwich, Westchester, Litchfield County, Hamptons | A different intent (employment) that dilutes "personal chef" results |

**Where an individual chef with real press can differentiate**

1. **A verifiable person.** Marketplace pages are anonymous aggregations. Ray has a byline-quality feature in the Hartford Courant (2025-12-14), New Haven Register and Patch coverage (2021), News 12 and WTNH segments, an iHeart radio appearance, an Edible Nutmeg recipe and a Connecticut business record. No competitor page observed for a Connecticut query offered anything comparable.
2. **Heritage.** "Italian private chef Connecticut" is answered by generic Cozymeal "Italian experience" pages. Ray's story (his father's restaurants in New Haven, working the line from a young age) is specific and sourced.
3. **Occasions the marketplaces cover thinly.** Rehearsal and welcome dinners at home, Christmas Eve, and the Feast of the Seven Fishes. The Seven Fishes searches returned fish markets and radio guides, not private chefs, apart from the copy of the Courant article that mentions Ray.
4. **Classes.** Consiglio's demonstrations are already listed by third parties (Allevents, HappeningNext) under Ray's name. Cozymeal's Connecticut Italian classes are mostly in Canton and Hartford, not New Haven.
5. **What the site cannot copy from marketplaces:** published per-person prices, ratings and review counts. Ray has approved no price, and testimonials stay labeled *Sample*. This is the largest single conversion and answer-engine gap (section 7, items J and M).

**Branded and entity observations (2026-12-11)**

- `ediblenutmeg.ediblecommunities.com/chef-ray-gennaro` is the top result for his name. Its bio (as returned by the search tool) says he graduated from Johnson & Wales' North Miami Beach campus, was "Head Chef at the historic Waverly Inn in Cheshire" and is "now the Executive Chef and Culinary Director at La Foresta". The site says the Waverly Inn is in Chester (`content/research.ts`, source `register`) and treats La Foresta as past restaurant work. Ray should confirm the town and ask Edible Nutmeg to update the bio and link to the site. The site already lists that page in `sameAs`.
- The tool dated the courant.com URL of the Courant feature 2025-12-12. `content/research.ts` records 2025-12-14 from the syndicated copy. Check this when the publisher's page can be opened (`docs/EXECUTIVE.md` §2).
- `solwd.net/?p=339270` reproduces the Courant feature. As returned by the tool, it includes facts that are **not** in `content/research.ts`: per-person private-party prices for weekdays and weekends; that Ray "travels out of state… prefers to stick to the East Coast"; a Christmas Eve Feast of the Seven Fishes for a client; a private fishing-lodge event; and his mother's name. None of these should be used on the site until the Courant text is read directly and Ray approves. The prices especially must be treated as history (CLAUDE.md honesty rules).

## 5. Keyword-to-URL mapping for the 16 existing URLs

Titles below are as rendered today. The home page has no `metadata` export, so it uses the layout default. The `seo` block in `content/home.ts` is never read.

| URL | Current title | Primary cluster | Supporting topics | Cannibalization risk | Gap |
|---|---|---|---|---|---|
| `/` | Chef Ray Gennaro \| Private Chef & Dining in Connecticut (layout default) | Branded: Chef Ray Gennaro, Chef Ray's Gourmet | Courant feature, "Michael Jordan of cooking", overview of the four experiences | **High** with `/private-chef/connecticut` and `/gallery` on "private chef Connecticut" | `content/home.ts` `seo` is unused; decide which title is intended |
| `/experiences` | Private Dining, Weddings, Events & Destination Dining \| Chef Ray Gennaro | Private dining at home, in-home chef, dinner party chef | Occasions (anniversary, birthday, date night), private events, lessons, catering block, gift | Medium with `/` (same four experiences) and `/weddings` | Occasions are named only in passing; private events and catering have anchors, not pages |
| `/weddings` | Weddings & Celebrations \| Private Chef Ray Gennaro, Connecticut | Rehearsal dinners, welcome dinners, intimate weddings | Engagement parties, showers, vow renewals, planners | Low; overlaps the Celebrations block on `/experiences` | "Rehearsal dinner" is not in the title. Wedding FAQs carry no FAQPage data (only `/questions` and the place page do) |
| `/destination-dining` | Destination Dining \| Private Chef for Waterfront Homes & Retreats \| Chef Ray Gennaro (about 85 characters, likely truncated) | Destination private chef, vacation house, retreat (inquiry-only) | Planners, house managers, "on land or at sea" history | Medium with `/private-chef` (index), which also targets destination inquiries | Must never imply a confirmed area; the long title dilutes focus |
| `/menus` | Sample Private Dining Menus \| Chef Ray Gennaro, Connecticut | Sample menus, Italian-American dinner at home | Seafood, Sunday dinner, Edible Nutmeg recipe | Low | "Italian-American" is absent from the title |
| `/chef` | Meet Chef Ray Gennaro \| Private Chef from New Haven, Connecticut | Who is Chef Ray Gennaro; Raymond Gennaro Aurioso | Heritage, Johnson & Wales, restaurants, timeline | Low (branded); mild overlap with `/press` on "private chef New Haven" | None significant |
| `/gallery` | Portfolio \| Chef Ray Gennaro, Private Chef in Connecticut | Chef Ray Gennaro photos and portfolio | Plated dishes, events, classes | **High:** the title repeats the money phrase of `/private-chef/connecticut` | Retitle as a portfolio |
| `/classes` | Cooking Classes & Demonstrations in New Haven \| Chef Ray Gennaro | Cooking class New Haven, Italian cooking class New Haven, Consiglio's cooking class | Private lessons at home, The Kitchen Company in North Haven, class menus | Medium with `/experiences#cooking-with-ray` on private lessons | No Event structured data for dated demonstrations; "Italian" absent from the title |
| `/press` | Press & Media \| Chef Ray Gennaro, Private Chef in New Haven, Connecticut | Chef Ray Gennaro Hartford Courant, press, fact sheet | News 12, WTNH, Register, iHeart, Edible Nutmeg | Mild ("Private Chef in New Haven" in the title) | None significant |
| `/community` | The CT Food & Fire Project \| Chef Ray Gennaro | CT Food & Fire Project | Firefighter meals, mentoring | None | None |
| `/private-chef` | Service Area: Connecticut and Destination Inquiries \| Chef Ray Gennaro | Service area (hub) | Links to Connecticut and destination | Medium with `/destination-dining` and `/private-chef/connecticut` | Thin hub with two tiles; keep it as navigation, not a ranking target |
| `/private-chef/connecticut` | Private Chef in Connecticut \| Chef Ray Gennaro, New Haven | **Private chef Connecticut / CT / New Haven; Italian private chef CT; hire a private chef** | Occasions list, planning, pricing FAQ | **High:** competes with `/` and `/gallery` | Few sourced specifics; the pricing FAQ duplicates `/questions` |
| `/questions` | Private Chef FAQs: Pricing, Menus & Booking \| Chef Ray Gennaro | Private chef cost, how it works, allergies, kitchens, cleanup | Weddings, corporate, travel, catering, classes, gifts | **High on pricing:** five near-identical answers (`/questions` cost, the place-page FAQ, `/experiences` intro, `/weddings` FAQ, `/destination-dining` FAQ). Two of them are in FAQPage data | No "private chef vs catering" answer; FAQ items have no anchor ids, so answers cannot be deep-linked |
| `/inquire` | Plan Your Event with Chef Ray Gennaro \| Private Chef Inquiry | Book Chef Ray Gennaro, request a quote | — | None | — |
| `/privacy`, `/terms` | Privacy / Terms \| Chef Ray Gennaro | none | — | None | — |

**Cannibalization fixes (proposals)**

1. **One owner for "private chef Connecticut".** Use `/private-chef/connecticut`. Retitle `/gallery` (for example "Portfolio: Food, Events and Classes \| Chef Ray Gennaro"). Pick one home title, either by wiring `home.seo` in `app/page.tsx` or by deleting it. Lead the home title with the brand and the service mix rather than "in Connecticut" (`content/home.ts` already proposes "Chef Ray Gennaro \| Private Chef for Private Dining, Weddings & Events").
2. **One canonical pricing answer.** Make `/questions` the full answer. The other four places keep a single line plus a link. Consider dropping the place page's pricing question from its FAQPage data so the two FAQPage blocks do not repeat each other.
3. **`/experiences` vs `/private-chef/connecticut`.** `/experiences` covers the service (what a private dinner is); the place page covers the place (a chef for Connecticut). Each should link to the other once, in body copy.
4. **Private lessons.** `/classes` is canonical for every "cooking class" and "cooking lesson" query; `/experiences#cooking-with-ray` keeps its block and links to `/classes`.
5. **Destination.** `/destination-dining` is canonical. `/private-chef` stays a hub and should not repeat destination copy.

## 6. Proposed new pages

Each page is a **proposal that requires Eric's and Ray's approval**. None is to be built from this document.

### 6.1 `/catering` (Catering & trays)

- **Target cluster:** catering trays New Haven, Italian catering New Haven, party trays, holiday trays, family-style catering in Connecticut.
- **Why existing pages do not satisfy it:** catering is a block on `/experiences` and a pre-filled inquiry link. The structured data points the "Catering and trays" Service to an anchor (`/experiences#also-by-arrangement`). Searchers expect a page with tray options, portions and lead times. Sally's Apizza and the ezCater listings provide exactly that.
- **Required facts (from Ray):** the trays offered (dishes and sizes), serving counts, delivery or pickup area, lead time, whether pricing is published, holiday ordering windows, and whether the food truck is current.
- **Sources already available:** `alsoByArrangement` and the FAQ `catering` answer ("catering and trays for homes, holidays and offices"); `/press` fact sheet; `rayPosts`.
- **Status:** proposal; requires Eric/Ray approval. Gated on the required facts.

### 6.2 `/holiday-dining` (Christmas Eve, Feast of the Seven Fishes and holiday tables)

- **Target cluster:** feast of the seven fishes private chef Connecticut, seven fishes catering New Haven, Christmas Eve dinner private chef, holiday party chef.
- **Why existing pages do not satisfy it:** no page mentions Christmas Eve or the Seven Fishes. The observed results were fish markets, radio guides and recipes, with no private chef except the Courant copy that names Ray. Competition is thin and the fit with Italian-American New Haven is natural.
- **Required facts:** read the Courant feature directly and record the Seven Fishes passage in `content/research.ts`; Ray's holiday availability and formats (in-home dinner, trays or both); ordering deadlines. Until the passage is sourced, the page may describe the tradition and an invitation to inquire, but not Ray's past Seven Fishes work.
- **Timing:** too late for 24 December 2026 (13 days away). Publish by early October 2027 so it can be crawled before the season.
- **Status:** proposal; requires Eric/Ray approval. Gated on the Courant passage and Ray's holiday plans.

### 6.3 Considered and not proposed

| Candidate | Why not now |
|---|---|
| Town or county pages (Greenwich, Westport, Darien, New Canaan, Guilford, Madison, Fairfield County, Litchfield County and others) | No town-specific sourced content; the pages would be near-duplicates competing with marketplace town pages. See `geography.json` → `page_policy` |
| `/private-chef/new-haven` | The material is real but already on `/chef` and the Connecticut page; a second page would split the home-base signal. Strengthen the Connecticut page instead |
| `/private-events` or `/corporate` | No executive or corporate engagement is documented. A standalone page would be an invitation with nothing to show. Revisit if Ray supplies examples he may describe |
| Pricing guide | Nothing to say beyond "it depends" until Ray approves figures. It belongs in `/questions` |
| NYC, Hamptons, Florida, water, islands | `site.confirmed` is false. The code exists and stays unpublished |
| Gift experiences | Terms are not established (`docs/EXECUTIVE.md` §8) |

## 7. Top 20 priority opportunities

Scores use the model in section 3: DE, BR, TI, GF, CD, DF, BV, IC, EQ, weighted, out of 33. Rows are ordered by tier (after gates and overrides), then by score.

| # | Opportunity | Queries (examples) | Target URL | Score | Priority | What it takes |
|---|---|---|---|---|---|---|
| A | Get the site indexed and owning its name | chef ray gennaro; chefraygennaro.com; chef ray's gourmet | `/`, `/chef` | 31 | P1 | Eric: verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, request indexing of `/`, `/chef`, `/private-chef/connecticut`. Verification may need DNS or a meta tag, which is a domain change requiring Eric's go-ahead |
| B | Rehearsal and welcome dinners | rehearsal dinner private chef CT; welcome dinner wedding weekend; intimate wedding chef | `/weddings` | 30 | P1 | Put "Rehearsal Dinners" and "Connecticut" in the title and H1 support copy; add FAQPage data for the wedding FAQs. Copy already sourced |
| C | Correct and link the off-site entity | chef ray gennaro; raymond aurioso | off-site | 29 | P1 | Ray or Eric asks Edible Nutmeg to update the bio (Waverly Inn location, current role) and link the site; ask Consiglio's to name and link Ray on its class page; keep the Instagram bio link pointed at the site |
| D | Italian-American positioning | italian private chef connecticut; italian private chef new haven; best italian chef new haven | `/private-chef/connecticut`, `/menus` | 28 | P1 | Add "Italian-American" to the place-page and `/menus` titles and lead copy; use the sourced heritage lines |
| E | Make the Connecticut page the state-level canonical | private chef connecticut / ct / new haven; hire a private chef connecticut | `/private-chef/connecticut` | 27 | P1 | Add an "Around New Haven" passage using sourced facts (classes, Courant, heritage); link from `/experiences` and the home page |
| F | Align Courant-reported practices with the FAQ | do private chefs bring equipment; does a private chef clean up; how many guests | `/questions` | 26.5 | P1 | Where the FAQ says "agreed in your proposal", add the attributed Courant line (own equipment, kitchen left clean). Ray to confirm whether "up to twenty" is a limit |
| G | De-duplicate titles | private chef connecticut | `/gallery`, `/`, `/press` | 26 | P1 | Retitle `/gallery`; wire or delete `home.seo`; shorten the `/destination-dining` title |
| H | Own the class queries | cooking class new haven; italian cooking class new haven; consiglio's cooking class | `/classes` | 26 | P1 | "Italian" in the title; Event data for each dated Consiglio's demonstration (Consiglio's as location and organizer, Ray as performer), from the existing `dates` list |
| I | Private lessons at home | private cooking lesson at home connecticut; private cooking class new haven | `/classes` | 26 | P1 | A clearer H2 and FAQ entry on the existing private-lesson block. The observed results had no in-home provider |
| J | Real testimonials | chef ray gennaro reviews; best private chefs in connecticut | `/`, `/private-chef/connecticut` | 26 | P1, gated | Real, attributed, approved quotes from Ray's clients. The Courant's attributed client quote on `/` is the only one so far. Never invent ratings |
| K | Occasion coverage | anniversary dinner at home; 50th birthday private chef; holiday party chef | `/experiences` | 26 | P1 | One short "Occasions people plan" list on `/experiences`, matching the Connecticut page's list. No claim of past events |
| L | Press as proof | michael jordan of cooking chef; chef ray gennaro hartford courant | `/press`, `/` | 26 | P1 | Already strong. Keep the headline attributed; add the publisher's URL once it can be read (`docs/EXECUTIVE.md` §2) |
| M | A pricing answer Ray controls | how much does a private chef cost in connecticut; how much does chef ray gennaro charge | `/questions` | 25 | P1 (risk override), gated | Ray decides: (a) publish an approved "from" figure; (b) state that press figures describe past events and current pricing is by proposal; or (c) keep the factors-only answer. Today, AI summaries repeat third-party figures from 2025 |
| N | Google Business Profile | private chef near me; private chef new haven | off-site | 25.5 | P2 | Ray's decision: a service-area business profile with the address hidden. Local packs could not be observed, so the benefit is an assessment (medium confidence) |
| O | Holiday and Seven Fishes page | feast of the seven fishes private chef CT; seven fishes catering new haven | `/holiday-dining` (proposed) | 25 | P2, gated | Section 6.2. Deadline October 2027 |
| P | Private events and executive dinners | executive dinner private chef connecticut; corporate dinner chef | `/experiences#private-events` | 23 | P2 | Strengthen the block and FAQ for assistants and family offices. No client claims |
| Q | "Private chef vs catering" | private chef vs catering; private chef vs personal chef | `/questions` | 22.5 | P2 | A neutral answer that explains when each fits and what Ray offers (both private dinners and trays). Vendor blogs own this query |
| R | Community entity | ct food and fire project; chef who cooks for firefighters | `/community` | 22 | P2 | Already sourced; link from `/chef` and the press fact sheet |
| S | Catering and trays page | catering trays new haven; italian party trays | `/catering` (proposed) | 21 | P2, gated | Section 6.1 |
| T | Fairfield County decision | private chef greenwich / westport / darien | `/private-chef/connecticut` | 21 | P2, gated | Ray (via Eric) says whether he wants this market and whether past work there can be described. No page either way until then |

Destination clarity (NYC, Hamptons, travel) scored 21 and is handled in the AEO inventory rather than as a ranking target.

## 8. AEO question inventory

Canonical sources were checked against the content files on 2026-12-11. "Evidence" names the sources in `content/research.ts`. FAQ answers have no anchor ids, so `/questions` links cannot point to a single answer yet.

| # | Question | Intent | Answer needs | Canonical URL (verified) | Evidence | Gap | Confidence | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| 1 | Who is Chef Ray Gennaro? | navigational | Identity, base, what he does, heritage | `/chef` (deck, fullName); `/press` fact sheet | courant, register, stateRecord, obituary | The site is not yet observed in search; a third-party copy ranks first | high | Opportunity A; first paragraph of `/chef` answers in one sentence |
| 2 | What is Chef Ray Gennaro's full name? | informational | Raymond Gennaro Aurioso | `/chef`, `/press` | stateRecord, obituary | None | high | Already in Person `alternateName` |
| 3 | Where is Chef Ray Gennaro based? | informational | New Haven, CT; cooks across Connecticut | `/`, `/private-chef`, `/questions` (area) | site.ts | None | high | — |
| 4 | What does Chef Ray Gennaro offer? | commercial | Private dining, weddings and celebrations, private events, destination inquiries, lessons, catering | `/experiences` | courant, rayPosts | Catering has no page | high | Opportunity S |
| 5 | What is Chef Ray's Gourmet? | navigational | His private dining and catering business (trading name), Chef Ray Gennaro LLC | `/chef` III, `/press` fact sheet | rayPosts, courant, stateRecord | Brand name absent from page titles | medium | Mention "Chef Ray's Gourmet" in the `/chef` meta description |
| 6 | How much does Chef Ray Gennaro charge? | commercial | Current pricing or how it is set | `/questions` (cost) | none in research.ts | **AI summaries repeat 2025 figures from a third-party copy** | high (gap is observed) | Opportunity M |
| 7 | How much does a private chef cost in Connecticut? | commercial | Price drivers, what is included, how quotes work | `/questions`; `/private-chef/connecticut` FAQ | none | Non-numeric; duplicated in five places | medium | Opportunity M; one canonical answer |
| 8 | Who are the best private chefs in Connecticut? | commercial | Third-party proof | `/private-chef/connecticut`; `/press` | courant, register, news12, wtnh | No reviews; no editorial list exists | medium | Opportunities J and C; never self-declare "best" |
| 9 | Is there a private chef in Connecticut who was in the Hartford Courant? | navigational | The feature, date, what it reported | `/` (#courant), `/press` | courant | Date differs between sources (12 vs 14 Dec) | medium | Verify against courant.com |
| 10 | Why is Chef Ray called the "Michael Jordan of cooking"? | informational | The Courant headline, attributed | `/`, `/press` | courant | None | high | Keep "the headline's comparison is the newspaper's" |
| 11 | Does Chef Ray Gennaro cook Italian food? | informational | Italian-American roots, dishes | `/chef`, `/menus` (named dishes), `/` cuisine | register, obituary, consiglios, edible | "Italian-American" absent from key titles | high | Opportunity D |
| 12 | Who was Chef Ray's father? | informational | Chef Gennaro Aurioso, born in Amalfi; his restaurants | `/chef` I | obituary, register | None | high | — |
| 13 | Where did Chef Ray train? | informational | Johnson & Wales, culinary arts | `/chef` II, timeline | courant, rayPosts | Edible Nutmeg names a campus the site does not | medium | Ray confirms; only then mention a campus |
| 14 | What restaurants has Chef Ray worked in? | informational | Gennaro's, Christina's Cafe, Waverly Inn (Chester), La Foresta (Killingworth), Consiglio's; Michelina's menu | `/chef` II, timeline | register, news12 | Edible Nutmeg says Waverly Inn "Cheshire" and calls La Foresta his current role | medium | Opportunity C |
| 15 | Does Chef Ray Gennaro cater weddings? | commercial | Rehearsal, welcome and intimate weddings; larger weddings discussed honestly | `/weddings` FAQ | none specific | Wedding FAQs not in FAQPage data | high | Opportunity B |
| 16 | Can a private chef cook a rehearsal dinner at our home in Connecticut? | transactional | Yes, how to begin | `/weddings` | none specific | "Rehearsal dinner" not in the title | high | Opportunity B |
| 17 | Can Chef Ray cook for an executive dinner or company retreat? | transactional | Yes, formats, planning | `/questions` (corporate), `/experiences#private-events` | none | No documented examples | medium | Opportunity P |
| 18 | Does Chef Ray travel? Does he cook in New York City or the Hamptons? | commercial | Destination inquiries welcome; considered individually; based in CT | `/destination-dining` FAQ; `/questions` (destination) | register (history only) | A Courant copy reportedly says he travels out of state; the site says only "considered individually" | medium | Keep inquiry-only wording; do not name NYC or the Hamptons as served |
| 19 | Does Chef Ray cook on boats or private islands? | informational | 2024 "on land or at sea" post as his words; 2021 island concept as history | `/destination-dining` FAQ, `/press` | register, rayPosts | None | high | — |
| 20 | Was there a $1,000 private-island dinner? | informational | 2021 concept; the price was the Register's headline, not a current rate | `/press`, `/destination-dining` | register, patch | None | high | — |
| 21 | Does Chef Ray teach cooking classes? | transactional | Consiglio's demonstrations; The Kitchen Company; private lessons | `/classes` | consiglios, courant | None | high | Opportunity H |
| 22 | When is Chef Ray's next class at Consiglio's? | transactional | Next dated listing (2027-01-21 on the current list) | `/classes` (filtered daily) | consiglios | No Event data | high | Event structured data |
| 23 | How much is a Consiglio's cooking class? | commercial | $85 per person, Consiglio's listed price; registration through Consiglio's | `/classes` | consiglios | Price is a 2026 listing | medium | Recheck the Consiglio's listing each season |
| 24 | Can I book a private cooking lesson at home? | transactional | Yes, arranged individually | `/classes` (private), `/experiences#cooking-with-ray` | none specific | Two pages answer it | medium | Opportunity I; `/classes` canonical |
| 25 | Does Chef Ray offer catering trays? | transactional | Yes, for homes, holidays and offices | `/questions` (catering), `/experiences` | courant, rayPosts | No menu, portions or lead time | medium | Opportunity S |
| 26 | Does Chef Ray do a Feast of the Seven Fishes? | transactional | Whether he offers it; formats | none | None in research.ts; the Courant copy mentions one for a client | Unsourced on the site | low | Opportunity O |
| 27 | Can I hire Chef Ray for Thanksgiving or Christmas? | transactional | Holiday availability | `/questions` (lead-time mentions holidays) | none | No holiday content | low | Opportunity O |
| 28 | How many guests can Chef Ray cook for? | commercial | Range or limit | `/questions` (guests); `/` Courant details ("cooks for up to twenty") | courant | The FAQ says "from two to a larger celebration"; the Courant says "up to twenty" | medium | Ray confirms; align both |
| 29 | Does Chef Ray bring his own equipment and clean up? | informational | Practice as reported; proposal terms | `/questions` (equipment, cleanup); `/experiences` | courant | The FAQ defers to the proposal while the Courant is specific | high | Opportunity F |
| 30 | Can Chef Ray accommodate allergies? | informational | Discussed before the menu is agreed; no guarantee until then | `/questions` (dietary) | none | None | high | — |
| 31 | What kitchen does a private chef need? | informational | A working kitchen; describe it in the inquiry | `/questions` (kitchen) | none | Thin | medium | Add what to describe (burners, oven, space) |
| 32 | How far in advance should I book a private chef? | informational | As early as possible, especially holidays | `/questions` (lead-time) | none | No notice period approved | medium | — |
| 33 | How do I book Chef Ray Gennaro? | transactional | Inquiry form: name, phone, type of experience; proposal before confirmation | `/inquire`, `/questions` (book) | none | None | high | — |
| 34 | Does Chef Ray work with wedding planners, assistants or estate managers? | commercial | Yes | `/questions` (planners), `/destination-dining` | none | None | high | — |
| 35 | Can I give a dinner with Chef Ray as a gift? | transactional | Arranged through the inquiry | `/questions` (gift) | none | Terms not established | medium | — |
| 36 | What is the CT Food & Fire Project? | informational | Started 2020; meals for Connecticut fire departments | `/community` | chronicle, wtnh, courant | None | high | — |
| 37 | Has Chef Ray been on TV or radio? | informational | News 12, WTNH, The Vinnie Penn Project, Community Access | `/press` | news12, wtnh, vinniePenn, communityAccess | None | high | — |
| 38 | What is Chef Ray's Edible Nutmeg recipe? | informational | Fumo Burrata Fritta | `/press`, `/menus` | edible | None | high | — |
| 39 | Is Chef Ray connected with Michelina's in New Haven? | informational | News 12 featured his menu there | `/chef` II, `/press` | news12 | OpenTable reportedly calls him a co-founder; the site deliberately does not | medium | Keep News 12 wording only |
| 40 | Is a private chef or a caterer better for my party? | commercial | When each fits; that Ray offers both | none | none | No answer on the site | medium | Opportunity Q |
| 41 | What's the difference between a private chef and a personal chef? | informational | Occasion cooking vs recurring meals; Ray cooks for occasions | none | none | No answer; "personal chef" searches mix in meal prep and jobs | low | Optional `/questions` entry |
| 42 | Does Chef Ray serve Greenwich, Westport or Fairfield County? | commercial | "Across Connecticut"; share the town | `/questions` (area), `/private-chef/connecticut` | none | No town named anywhere | medium | Opportunity T; do not list towns until confirmed |

## 9. Decisions needed

| Decision | Who | Blocks |
|---|---|---|
| Verify the domain in Search Console and Bing Webmaster Tools (DNS or meta tag) | Eric | A |
| Pricing stance (publish a figure, an attributed note on press figures, or factors only) | Ray, through Eric | M, and AEO items 6 and 7 |
| Whether "up to twenty" is a current limit | Ray | F, AEO item 28 |
| Waverly Inn town; current role at La Foresta (if any); Johnson & Wales campus | Ray | C, AEO items 13 and 14 |
| Real, approved testimonials | Ray | J |
| Tray menu, portions, area, lead time; whether the food truck is current | Ray | S |
| Holiday formats and availability; read the Courant's Seven Fishes passage | Ray; Eric (network access to the publisher) | O |
| Interest in Fairfield County and Litchfield County, with examples that may be described | Ray | T |
| A Google Business Profile as a service-area business | Ray | N |

## 10. Sources observed (2026-12-11)

Representative URLs returned by the search tool. They are observations, not endorsements, and their figures are their own claims.

- Take a Chef, Connecticut: https://www.takeachef.com/en-us/private-chef/connecticut
- Take a Chef, New Haven: https://www.takeachef.com/en-us/private-chef/new-haven
- Take a Chef, Fairfield County: https://www.takeachef.com/en-us/private-chef/fairfield-county
- Cozymeal, New Haven: https://cozymeal.com/new-haven/personal-chefs
- Cozymeal, Darien: https://www.cozymeal.com/darien/personal-chefs
- Thumbtack, New Haven: https://www.thumbtack.com/ct/new-haven/private-chefs
- Yhangry, Connecticut: https://yhangry.com/f/private-chefs/us-connecticut
- Edible Nutmeg contributor page: https://ediblenutmeg.ediblecommunities.com/chef-ray-gennaro
- Patch (2021): https://patch.com/connecticut/newhaven/new-haven-chef-starts-high-end-private-dining-service
- Copy of the Hartford Courant feature: https://solwd.net/?p=339270
- HappeningNext, Consiglio's class listing: https://happeningnext.com/event/cooking-class-june-4-eid3a0dnr66h9
- Allevents, New Haven cooking: https://allevents.in/new-haven/cooking
- Zola, New Haven wedding catering: https://zola.com/wedding-vendors/search/new-haven-ct--wedding-catering
- Sally's Apizza catering: https://sallysapizza.com/full-menu/catering
- Crain's Currency (Greenwich private chefs): https://www.craincurrency.com/node/1009206
- Danbury radio guide to the Feast of the Seven Fishes: https://danburycountry.com/your-local-guide-to-the-feast-of-the-seven-fishes-in-connecticut/
- Take a Chef, private chef vs catering: https://www.takeachef.com/blog/en/private-chef-vs-catering
