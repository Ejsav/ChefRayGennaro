# Google Business Profile, Maps and reviews

Status on 2026-12-11. Built in the repository; switched off; blocked on Ray's verified listing.

## 1. Business Profile assessment

**Does a listing exist?** It is not determined. The web search index shows no Google Business Profile, Maps URL or Place ID for *Chef Ray Gennaro*, *Chef Ray's Gourmet* or *Chef Ray Gennaro LLC*. This session cannot open Google Maps, so that is not proof that none exists. See EXTERNAL_AUTHORITY.md §1. Nothing was guessed and no identifier is recorded.

**What is known off-site** (EXTERNAL_AUTHORITY.md, entity-observations.json):

| Signal | Observation | Consequence |
|---|---|---|
| Location | Yelp, MapQuest and a business directory place *Chef Ray's Gourmet* in Wallingford. One Facebook page says Monmouth County, NJ. The site says New Haven. | Name, address and phone are inconsistent: listings disagree on the location. Ray should settle on one public base (the site says New Haven). Then align every listing to it, or remove the listing. |
| Website links | Facebook, Threads and MapQuest point to `chefraysgourmet.com`. No listing links to www.chefraygennaro.com. | The new site gets no help from the listings Ray already has. |
| Claims | The Threads bio offers "on land or at sea throughout the US" and gives per-person prices. | This contradicts the site, which publishes no prices and has `site.confirmed.travel/water` false. |

**Recommended configuration** (all owner actions; nothing here was changed):

1. **Claim or create** the profile at business.google.com and verify it. Set it up as a **service-area business** with the address hidden. Ray cooks at clients' homes and has no premises, so Google's guidelines call for the address to be hidden.
2. **Name:** *Chef Ray Gennaro*, the public name on the site. Google's guidelines forbid adding keywords to the name.
3. **Categories:** choose the closest primary category from Google's list ("Personal chef" if offered), then "Caterer" as a secondary category. Check both in the category picker; do not assume either exists.
4. **Service areas:** Connecticut, or the towns and counties he actually serves (the site claims Connecticut). Add no area he does not serve; nothing beyond Connecticut is confirmed (`site.confirmed`).
5. **Website:** `https://www.chefraygennaro.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`. The tag is how the site tells Business Profile visitors apart (`lib/attribution.ts` → *Google Business Profile* channel); canonical tags keep it out of the index.
6. **Services list:** private dining, weddings and celebrations, private events, cooking classes, catering and trays, in the site's own words.
7. **Photos:** the licensed Stealth Paradyse Studios set (`content/media.ts`), with credits kept.
8. **Reviews:** ask real clients through the profile's own review link. Never offer incentives and never write reviews for anyone.
9. Then **Bing Places**, which can import from Google, and **Apple Business Connect**, with the same name, site and service area.

## 2. Maps integration assessment

- **The Maps JavaScript SDK and an interactive map are not installed and not recommended.** Ray has no premises to show, an embedded map adds script weight and a third-party connection, and Google states that the Maps APIs give no ranking advantage.
- **What is used:** a plain link to the listing (`NEXT_PUBLIC_GBP_URL`) and, once enabled, one server-side Places API (New) *Place Details* request (§3).
- **Structured data:** when `NEXT_PUBLIC_GBP_URL` is set, the business node gains `hasMap` and `sameAs` pointing at the listing (`lib/structured-data.ts`). Coordinates and a street address are never published. The business node carries the locality only (New Haven, CT), which every page already states.
- **No Google content is republished** as structured data, in llms.txt or through any endpoint.

## 3. Google reviews: implementation

| Piece | File |
|---|---|
| Adapter (server-only, typed, mocked in tests) | `lib/google-reviews.ts` |
| Home page section (renders nothing when off) | `components/home/HomeGoogleReviews.tsx`, after *Recognition* in `app/page.tsx` |
| Tests (mocked API: off, fallback, errors, timeout, normalization, refresh floor) | `tests/e2e/discovery.spec.ts` |

**Behaviour**

| Configuration | What the home page shows |
|---|---|
| Nothing set (today) | Nothing. The page is byte-for-byte what it was. |
| `NEXT_PUBLIC_GBP_URL` only | One quiet line, "Read Chef Ray's reviews on Google", linking to the listing. |
| All settings plus `GOOGLE_REVIEWS=on` | The rating and count, the reviews Google returns (at most five), in Google's order and wording, each author named and linked, links to all reviews and to write one, and the line "Reviews and rating: Google Maps". |
| Enabled, but the API fails (any error, quota refusal, 4-second timeout or malformed answer) | The single link again. The page still renders; the error is logged without the key. |

**Rules the code enforces:**
- No review is chosen, filtered, reordered, shortened or edited, and none becomes a site testimonial.
- The count states that Google selected the reviews shown ("From 23 reviews on Google. Shown here: the 5 Google selects.").
- No `Review` or `AggregateRating` structured data is emitted, and a test fails if any appears.
- The key is read only on the server. No route proxies the API, so nobody can spend the quota.

**Visual check:** rendered against a local mock with placeholder reviews, at desktop and phone sizes. It uses the site's own section grammar (eyebrow, display serif, hairline list), is plain HTML with no script, and causes no layout shift. The mock build was a temporary local patch and was never committed.

## 4. Activation requirements (in order)

1. Ray verifies the Business Profile (§1).
2. Find the **Place ID** with Google's Place ID Finder (developers.google.com/maps/documentation/places/web-service/place-id) and the listing's public **Maps URL** (Share → Copy link).
3. In a Google Cloud project Ray or Eric controls, enable **Places API (New)** only and attach billing; that is an owner decision (§5). Create an API key and **restrict it to Places API (New)**. Set a **daily request quota** of about 100/day on Places API (New), plus a billing budget alert.
4. In Vercel (project `chef-ray-gennaro`, Production), set:
   - `NEXT_PUBLIC_GBP_URL`: public, safe to expose.
   - `GOOGLE_PLACE_ID`.
   - `GOOGLE_PLACES_API_KEY`: mark it *Sensitive*; never commit it or paste it in chat.
   - `GOOGLE_REVIEWS=on`.
   - `GOOGLE_REVIEWS_REVALIDATE`: optional, seconds, minimum 300, default 3600.
5. Redeploy, then check: the home page shows the section; `npm run seo:audit` stays clean; view-source has no key.

**Before switching on, re-read the current Google Maps Platform Terms and Places API policies** (attribution and caching):
- *Attribution.* Author photos are not shown today; the site's CSP allows images only from its own origin. If the current policy requires author photos for reviews, add `lh3.googleusercontent.com` to `img-src` in `next.config.ts` and render `authorPhoto`.
- *Caching.* The page refreshes the Places response at most once per `GOOGLE_REVIEWS_REVALIDATE` (Next.js data cache). If the terms do not permit holding review content for that long, lower it, which means more billable calls, or use the link-only mode.

Nothing in this section has been verified against a live account, because none exists for this session.

## 5. Billing and cost

- **Places API (New) is billable.** Place Details with `reviews` and `rating` falls in a higher SKU tier than basic fields.
- Google's monthly free usage and per-1,000 prices change. Check the current Maps Platform pricing page before enabling; no figure is quoted here because none could be verified from this session.
- **Volume is bounded by design.** One request per refresh per deployment region: about 24 a day at the 3,600-second default, about 720 a month, whatever the traffic. Bots and crawlers cannot raise it, because no endpoint calls the API per visitor.
- **Safeguards:** the key is restricted to one API, the daily quota caps requests, the budget sends alerts, and the code floors the refresh interval at 300 seconds.
- **Alternative at no cost:** link-only mode (`NEXT_PUBLIC_GBP_URL` without `GOOGLE_REVIEWS=on`).
