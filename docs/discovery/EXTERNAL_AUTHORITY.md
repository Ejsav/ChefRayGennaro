# External authority and off-site identity: Chef Ray Gennaro

Observed on **2026-12-11**. Machine-readable companion: `docs/discovery/entity-observations.json`.

## Method and limits

- Off-site observations were made through a **web search index** on 2026-12-11. The search tool returns titles, URLs and short summaries of indexed pages. It does not prove that a page is live today or that a summary quotes the page exactly.
- Direct page fetches were possible only for `www.chefraygennaro.com`. Google, Facebook, Yelp, MapQuest, Edible Nutmeg, Consiglio's, the old domain and the news hosts could not be opened from this cloud session. The session's network allowlist refused them, the same limit recorded in `docs/EXECUTIVE.md` §1. Everything marked *indexed* below was seen in search results, not on the page itself.
- Personal phone numbers, email addresses and street addresses that appeared in search results are **deliberately not reproduced** here. Where they matter, this file says only whether one is listed.
- Nothing here has been added to `content/research.ts`. New facts need Eric's review before they go into copy.

## 1. Google Business Profile assessment

**Finding: no Google Business Profile (Maps listing) was found for "Chef Ray Gennaro", "Chef Ray's Gourmet" or "Chef Ray Gennaro LLC".** Search turned up no Google Maps URL, `g.page` or `maps.app.goo.gl` short link, CID or Place ID. Google Maps could not be queried directly from this session.

So a profile may still exist. It could be unverified, live under another name, or simply not in the search index. **This is unresolved, not proof of absence.**

| Question | Answer (2026-12-11) |
|---|---|
| Does a listing exist? | Not found in search. Undetermined. |
| Verified identity? | Unknown. |
| Name / category | Unknown. |
| Website on the listing | Unknown. Note that every third-party listing that *was* found points to the old domain `chefraysgourmet.com` (§2), so a Google listing built from the same aggregator data would probably point there too. |
| Reviews visible? | No Google reviews found. Yelp and MapQuest show 1 or 2 five-star reviews (§2). |
| Service-area business? | Unknown on Google. Yelp shows the business as "Serving Wallingford and the Surrounding Area", which is a service-area presentation. |
| Place ID | **Not found. None is recorded here, and none should be guessed.** |

### Activation requirements for a reviews integration (owner action)

A Google reviews widget or a `Place ID`-based integration on the site **cannot be built until the owner has a verified profile and supplies its Place ID.**

1. **Owner:** sign in at <https://business.google.com/> with the account that will own the business. Search for "Chef Ray Gennaro" and "Chef Ray's Gourmet" there first. If an unclaimed or unverified listing exists (possibly Wallingford-based), **claim it rather than create a duplicate**.
2. **Owner:** complete Google's verification, whichever of video, phone, postcard or other method Google offers.
3. **Owner:** find the Place ID with Google's **Place ID Finder**: <https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder>. Search the business name and copy the `Place ID` shown. Background: <https://developers.google.com/maps/documentation/places/web-service/place-id>. Google advises refreshing stored Place IDs older than 12 months, because they can go stale.
4. **Owner → Eric:** send the Place ID. Only then can a repo-side integration be considered. Under the honesty rules (`components/seo/JsonLd.tsx`: "No ratings or reviews, ever, unless they are real and verifiable"), any rating shown or marked up must come live from Google, and the site's own JSON-LD must never self-declare an `aggregateRating`.

### Recommended GBP optimizations (all owner actions)

| # | Action | Notes |
|---|---|---|
| 1 | **Business name:** "Chef Ray Gennaro", the real-world brand used on the site, press and Instagram | Google forbids keyword-stuffed names, so not "Chef Ray Gennaro Private Chef New Haven". |
| 2 | **Primary category:** type "personal chef" in the category box and pick the closest category Google offers. Secondary: "Caterer", plus a cooking-class category if offered | Google publishes no fixed list. Categories are chosen from suggestions and cannot be invented (<https://support.google.com/business/answer/7249669>). Whether a "Personal chef" category exists today could not be verified from here. |
| 3 | **Service-area configuration, no public address:** set the profile as a service-area business, hide the street address and list service areas such as New Haven County and Connecticut towns. Google allows up to 20 areas and suggests staying within about 2 hours' drive | <https://support.google.com/business/answer/9157481>, <https://support.google.com/business/answer/2853879>. Never show a home address. The verification address stays private. |
| 4 | **Website URL:** `https://www.chefraygennaro.com/`, the official origin in `lib/site.ts` | Not the old `chefraysgourmet.com`, not `*.vercel.app`, not a link-in-bio page. |
| 5 | **Services list:** private dinners; weddings and celebrations; private events; catering and trays; cooking classes and private lessons | Mirror the site's offer catalogue. No prices, because the site publishes none for private dining. Add no "on the water", islands or other states while `site.confirmed.*` are false. Services help: <https://support.google.com/business/answer/9455399>. |
| 6 | **Description:** adapt `site.description` from `lib/site.ts` | Keep it to claims with sources, as `content/research.ts` requires. |
| 7 | **Photos:** authentic photographs only, the same rights rule as `content/media.ts` | No AI imagery. Keep watermarks and credits. |
| 8 | **Posts:** Consiglio's class dates, with links to `/classes`; CT Food & Fire Project deliveries, with links to `/community` | Dated items only, as the site does. |
| 9 | **Review-request link:** from the GBP dashboard ("Ask for reviews"), share the short review link with real past clients | Never incentivize, gate or write reviews (§8). |
| 10 | **Inquiry path:** booking or website button → `https://www.chefraygennaro.com/inquire` | The inquiry is the only booking channel (`lib/leads.ts`). |

## 2. Listings inventory (observed 2026-12-11)

| Platform | URL | Name used | Website listed | Phone listed | Consistent with the official identity? | Notes |
|---|---|---|---|---|---|---|
| Official site | https://www.chefraygennaro.com/ | Chef Ray Gennaro | (itself; apex `chefraygennaro.com` answers 308 to `www`) | none shown | **Yes** | Fetched directly. Title "Chef Ray Gennaro \| Private Chef & Dining in Connecticut". Links out to Instagram only. |
| Instagram | https://www.instagram.com/chefraygennaro/ | Chef Ray Gennaro (handle) | **Not determined** (profile not indexed or fetchable) | n/a | Handle consistent | The site's `sameAs` and primary social link. The bio link should be checked by the owner: the Threads profile, which usually mirrors Instagram, links to the old domain. |
| Threads | https://www.threads.com/@chefraygennaro | "Chef Ray Gennaro🌍🇮🇹" | **`chefraysgourmet.com/project`** (old domain) | n/a | **No** | Indexed. The bio offers a "(Elite) Private Chef Experience on land or at sea throughout the US" and "all-inclusive party packages starting at $42 plus tax per person" in CT. Those are scope and price claims the site does not make (`site.confirmed.water/travel = false`; no published prices). About 591 to 593 followers. Recent post dated 2026-04-25. |
| Facebook page A | https://www.facebook.com/Chef-Ray-Gennaro-1992763714331107/ | Chef Ray Gennaro | `chefraysgourmet.com` (per index) | phone shown in index (not reproduced) | **Partial** | Indexed. About 7,500 likes. Describes home and office delivery throughout CT. Photo post "Portobello Amalfi" indexed. |
| Facebook page B | https://www.facebook.com/p/Chef-Ray-Gennaro-100048855318188/ | Chef Ray Gennaro | **`chefraysgourmet.com`** | not determined | **No (location)** | Indexed. About 8,300 followers. Bio: "Founder of the #ctfoodandfireproject". **Location listed as Monmouth County, New Jersey.** This matches the NJ page already noted in `docs/EXECUTIVE.md` §4. 24 to 26 reviews, "100% recommend", per index snapshots. **Two Facebook pages exist for one person.** |
| Yelp | business page URL **not surfaced** (seen in Yelp search pages, e.g. https://www.yelp.com/search?cflt=catering&find_loc=Wallingford%2C+CT+06492) | **Chef Ray's Gourmet** | not determined | not determined | **Partial** | Indexed. Categories: caterers, personal chef, prepared meals, buffet catering. 5.0 from 1 or 2 reviews, depending on the snapshot. "Serving Wallingford and the Surrounding Area". **City Wallingford, not New Haven.** |
| MapQuest | https://www.mapquest.com/us/connecticut/chef-rays-gourmet-543191486 | Chef Ray's Gourmet | **`chefraysgourmet.com`** | yes (not reproduced) | **Partial** | Indexed. Wallingford, CT street address (not reproduced). Shows placeholder "open 24 hours". One 5.0 review (2024). MapQuest data usually comes from aggregators, so the same record probably feeds other directories. |
| Old website | https://www.chefraysgourmet.com/ | Chef Ray's Gourmet | n/a | not determined | **No (competing domain)** | Indexed, title "Gourmet Meals & Catering in Your Home". It describes in-home cooking, meal delivery and catering in CT, and has a `/project` page. Its status (live, redirecting or parked) **could not be checked**, because the host is blocked from this session. |
| Edible Nutmeg contributor page | https://ediblenutmeg.ediblecommunities.com/author/chef-ray-gennaro/ (also indexed: `/chef-ray-gennaro`) | Chef Ray Gennaro | none of Ray's own (the social icons are the magazine's) | no | **Partial (stale bio)** | Indexed. Recipe "Fumo Burrata Fritta" dated **2019-05-10**. The bio is dated: it names him Executive Chef and Culinary Director at La Foresta, says "Waverly Inn in Cheshire" (Patch and the Register say "Chester") and names the "North Miami Beach campus" of Johnson & Wales. **Two URLs are indexed. `JsonLd.tsx` `sameAs` uses `/chef-ray-gennaro`, so confirm which one is canonical.** |
| Consiglio's Restaurant | https://www.consigliosrestaurant.com/cooking-classes | "Chef Ray Gennaro" | no link to the official site seen | n/a (restaurant's own) | **Yes** | Indexed. Dated class pages from 2022 to 2026. Pages for **Oct 8, Nov 5, Nov 12, Nov 19, Dec 3, Dec 10 and Dec 17, 2026** are indexed. **2026-12-17 is upcoming and is not in `classesPage.dates`** (see §5). $85, four courses, 165 Wooster St. |
| OpenTable (Michelina's on State) | https://www.opentable.com/r/michelinas-new-haven | "Chef Ray Gennaro" | n/a | n/a | n/a | Indexed. Says the restaurant was "established in July 2020 by owner Cheryl Maselli and Chef Ray Gennaro". This is the co-founder wording already excluded in `docs/EXECUTIVE.md` §4. |
| CT Secretary of the State | (business search; no public URL captured) | CHEF RAY GENNARO LLC | n/a | n/a | Yes (per the 2026-12-06 report) | Not re-checked. A third-party aggregator (city-data.com) lists the LLC among active entities with a **Wallingford** street address, which is not reproduced. |
| GitHub (this repo) | https://github.com/Ejsav/ChefRayGennaro | ChefRayGennaro | none (`homepage` empty) | n/a | **Stale** | Indexed for "Chef Ray Gennaro LLC". The search index describes it as "pre-launch and not yet public", from `README.md` "## Status: pre-launch". The site launched on 2026-12-08. |
| LinkedIn | not found | n/a | n/a | n/a | n/a | The only "Chef Ray" profile found is in the San Francisco Bay Area and is unrelated. |
| TikTok | not found | n/a | n/a | n/a | n/a | `@chef.rays` and other "Chef Ray" accounts are unrelated. |
| YouTube | not found | n/a | n/a | n/a | n/a | n/a |
| Linktree / link-in-bio | not found | n/a | n/a | n/a | n/a | n/a |
| Bing Places | not determined | n/a | n/a | n/a | n/a | Not queryable from here. |
| Apple Maps / Business Connect | not determined | n/a | n/a | n/a | n/a | Not queryable from here. |
| The Knot / WeddingWire / Zola | not found | n/a | n/a | n/a | n/a | The only CT "Ray's Catering" on WeddingWire (Jewett City) is a different business. |
| Thumbtack | not found | n/a | n/a | n/a | n/a | The New Haven personal-chef results show other chefs. |
| Take a Chef | not found | n/a | n/a | n/a | n/a | "Chef Ray" profiles there (Gonzalez, Chapa, Caudillo, D.) are other people. |
| The Bash, Nextdoor, BBB | not found | n/a | n/a | n/a | n/a | n/a |

## 3. NAP and identity inconsistencies (most important first)

1. **Website split: the old domain `chefraysgourmet.com` is what the off-site world links to.** Facebook (both pages), Threads (`/project`) and MapQuest all point to it. **No third-party listing found links to `www.chefraygennaro.com`.** This is the single biggest authority leak.
2. **Location: Wallingford vs New Haven vs New Jersey.** The site says "Based in New Haven, Connecticut". Yelp, MapQuest and the LLC's aggregator record say Wallingford, CT. Facebook page B says Monmouth County, New Jersey. Google and other engines treat these as competing signals.
3. **Name: "Chef Ray Gennaro" vs "Chef Ray's Gourmet".** Directory listings (Yelp, MapQuest) use the trading name only. The site, press and social accounts use "Chef Ray Gennaro". This is defensible, since `site.brand` is "Chef Ray's Gourmet", but the listings never mention "Chef Ray Gennaro", so engines may not join them.
4. **Duplicate Facebook pages**, one of them showing NJ.
5. **Offer scope and prices in social bios** ("on land or at sea throughout the US", "from $42 plus tax per person") contradict the site's inquiry-only scope and its no-published-prices rule. The Courant (2025) also reported private-party rates. The site treats such figures as history, but the bios present them as current.
6. **Stale bios:** Edible Nutmeg (La Foresta, "Waverly Inn in Cheshire") and the GitHub README ("pre-launch").
7. **Phone:** a phone number is listed on MapQuest (and in the index for Facebook page A). Whether it matches the number Ray uses today was **not checked**. The site publishes no phone. Owner to confirm one consistent number across listings, or none.
8. **Possible date discrepancy:** one search summary dates the Courant/Yahoo piece **2025-12-12**, while `content/research.ts` records **2025-12-14**. Unverified; re-check on the page.

## 4. Entity ambiguity

| Entity | Why it could be confused | Risk |
|---|---|---|
| **Gennaro A. Aurioso** (Ray's late father, chef, owner of Ristorante Amalfi / Gennaro's / Amalfi Grille / Christina's Cafe) | Same surname, same city, same trade. "Chef Gennaro" in older sources means the father. | **High** for knowledge panels and AI answers. Keep "son of" phrasing precise and never merge the two. |
| **Gennaro's Pizza**, Howard Ave, New Haven | Shares "Gennaro" and the city in Maps and directories | Medium. Unrelated as far as the record shows. |
| **Gennaro Contaldo** (UK TV chef) and NJ restaurants "Gennaro's" (Spotswood, Hamilton, "Chef Gennaro's Cucina" Montclair/West Caldwell) | Dominate generic "Chef Gennaro" searches | Medium. The NJ results may reinforce the wrong NJ location on Facebook page B. |
| **"Ray's Catering"** (Groton, Plainfield, Jewett City, CT) | A similar trading name in Connecticut | Medium for reviews and directories. A different business. |
| **"Chef Ray's Kitchen"** (Laurel Springs, NJ, Facebook `ateamcateringservice`) | Similar name, catering and personal chef | Low to medium. |
| **Other "Chef Ray"s** (Take a Chef: Ray Gonzalez, Ray Chapa, Ray Caudillo; TikTok `@chef.rays`; a Pigeon Forge TN personal chef; LinkedIn "Chef Ray" in SF; TS Steakhouse "Chef Ray") | The "Chef Ray" short name | Low, as long as the full name is used. |
| **Historical names and sites** | "Chef Ray's Gourmet" and `chefraysgourmet.com` (older); "Foods and Fireplace" / "Food and Hearth" are garbled spun copies of the CT Food & Fire Project | The old domain is the live risk. Spun scraper copies (e.g. kruakhunyahashland.com) are low quality: **do not cite or link them**. |
| **Earlier repository `Ejsav/Chef`** | Historical, per `CLAUDE.md` | Not investigated (out of scope by rule). |

## 5. Press status (indexed on 2026-12-11)

"Indexed" means the URL appeared in search results on 2026-12-11. No page was opened directly. **None of the items found links to `www.chefraygennaro.com`**: the coverage predates the domain or does not link to a site.

| Source (`content/research.ts` id) | URL | Status 2026-12-11 | Links to the official site? |
|---|---|---|---|
| Hartford Courant via Yahoo (`courant`) | https://www.yahoo.com/lifestyle/articles/ct-chef-dubbed-michael-jordan-101500433.html | Indexed. The headline is also carried in a connecticutvisitorguide.com roundup. A syndicated copy was seen on solwd.net, which is not reachable. The courant.com original was not surfaced. | No |
| New Haven Register (`register`) | https://www.nhregister.com/shoreline/article/At-1-000-per-person-this-CT-chef-will-cook-for-16373574.php | **Not re-confirmed.** The original did not surface; the Patch summary did. | No |
| Patch (`patch`) | https://patch.com/connecticut/newhaven/new-haven-chef-starts-high-end-private-dining-service | Indexed | No |
| News 12 CT (`news12`) | https://connecticut.news12.com/one-viral-instagram-post-helps-michelinas-apizza-ristorante-in-new-haven-take-off | Indexed. A mirror is also indexed at bronx.news12.com/2025/03/20/…, confirming 2025-03-20. | No |
| WTNH (`wtnh`) | https://www.wtnh.com/news/connecticut/new-haven/connecticut-chef-donates-meals-to-fallen-firefighters-former-station/ | Indexed. Date not determined. | No |
| The Chronicle (`chronicle`) | https://www.thechronicle.com/news/made-fresh-with-love-special-food-deliveries-to-fire-departments/article_fb973864-14fa-4fe1-9f29-a93370a30239.html | Indexed | No |
| iHeart, Vinnie Penn Project (`vinniePenn`) | https://www.iheart.com/podcast/463-the-vinnie-penn-project-28222677/episode/lora-italiana-chef-ray-263080723/ | Indexed. 2025-01-31, 14 min. Also an IMDb Pro entry: https://pro.imdb.com/title/tt52288796 | No |
| Community Access (`communityAccess`) | research.ts holds an Amazon Music URL | **New detail:** the show is an iHeart podcast (https://www.iheart.com/podcast/1211-community-access-26936016/). A search summary dates a Chef Ray Gennaro episode **2025-12-16**, describing the CT Food & Fire Project as donating meals to first responders and hospitals. The exact episode URL was not surfaced. **Unverified.** | No |
| Edible Nutmeg (`edible`) | https://ediblenutmeg.ediblecommunities.com/recipes/fumo-burrata-fritta | Indexed. Dated **2019-05-10**, tied to Calabro Cheese's smoked burrata award (see https://ediblenutmeg.ediblecommunities.com/about-us/calabro-cheese-smoked-burrata-wins-best-class) | No |
| Consiglio's (`consiglios`) | https://www.consigliosrestaurant.com/cooking-classes | Indexed. 2026 dated pages through **2026-12-17** | No |

### Additional items not yet in `content/research.ts` (candidates only, for Eric's review)

- **Consiglio's dated pages for autumn and winter 2026:** Oct 8, Nov 5, Nov 12, Nov 19, Dec 3, Dec 10 and **Dec 17, 2026**, each with a URL under `/cooking-classes/6mehexgntarhjwg-…`. `classesPage.dates` jumps from 2026-09-10 to 2027-01-21, so **the 2026-12-17 evening (still upcoming) is missing from `/classes`.** Indexed pages for Aug 13, Aug 27 and July 16 show no year, so do not add them without the page. Verify on Consiglio's before editing.
- **Community Access on iHeart, about 2025-12-16** (above). This may be the same appearance as the "iHeartRadio studio in Hartford, December 2025" photograph.
- **The Vinnie Penn Project on Apple Podcasts, "A Tale of Two Talk Show Hosts, One Chef"** (https://podcasts.apple.com/tw/podcast/a-tale-of-two-talk-show-hosts-one-chef/id1601884764?i=1000775782052&l=en-GB). It appeared in a "Chef Ray" search, but **nothing ties it to Ray**. Lead only.
- **An early local report (about 2020)** on the Food & Fire deliveries to Plainville, North Haven and Wallingford stations. It survives only as a garbled scraper copy, and the original (possibly the Record-Journal) was not found. Do not cite until the original is located.
- **Dough Daddy Cooks review of Michelina's on State** (https://www.doughdaddycooks.com/restaurant-reviews/michelinas-on-state-new-haven-ct-gb65e). It came up beside Ray's name. Whether it mentions him is not confirmed.

## 6. External authority strategy (prioritized)

### Owner actions (Ray, or Eric on Ray's behalf with access)

1. **Point the old domain at the new one.** If `chefraysgourmet.com` is still controlled, 301-redirect it, path by path, to `https://www.chefraygennaro.com/` (`/project` → `/community`). This turns every existing Facebook, Threads and MapQuest link into a link to the official site. *A domain change needs Eric's explicit go-ahead (`CLAUDE.md`).* If the domain has lapsed, note that a third party could register it.
2. **Update every bio link** (Instagram, Threads, both Facebook pages) to `https://www.chefraygennaro.com/`. Align the bio wording with the site: Connecticut-based, destination inquiries welcome, no "at sea throughout the US", no per-person prices.
3. **Fix Facebook:** merge or retire the duplicate page (Facebook's page-merge tool needs similar names and the same admin). Correct the location from Monmouth County, NJ, to Connecticut. Set the website to the official URL.
4. **Claim or create, then verify, the Google Business Profile** as a service-area business with a hidden address (§1). Website: `https://www.chefraygennaro.com/`. Then send Eric the Place ID.
5. **Claim the Yelp listing** (biz.yelp.com). Set the name, website, service area and category to match. Do not ask for Yelp reviews, which Yelp forbids soliciting.
6. **Bing Places** (<https://www.bingplaces.com/>): import from the verified Google profile once it exists, or add and verify manually. Same name, site and service area.
7. **Apple Business Connect** (<https://businessconnect.apple.com/>): claim or add the place card, as a service business with no public address if Apple allows one for this category. Add the website and category.
8. **Data aggregators:** MapQuest and similar directories inherit aggregator records. Once Google, Bing and Yelp are correct, correct or suppress the Wallingford street address on MapQuest ("suggest an edit") if it is a residence.
9. **Ask existing coverage to add a link** where the outlet allows corrections or author bios:
   - **Edible Nutmeg contributor bio:** update to current facts and add the site URL. This is the most realistic one, because it is a contributor profile.
   - **Consiglio's class pages:** ask Consiglio's to link "Chef Ray Gennaro" to `https://www.chefraygennaro.com/classes`.
   - **Michelina's** (michelinasnewhaven.com, OpenTable text): a link, if the relationship supports it, worded as Ray approves.
   - **iHeart show pages** (Vinnie Penn, Community Access): a link in the episode notes.
   - News articles are rarely edited after publication. Ask only for a link in future coverage (§6, press kit).
10. **Genuine directories and associations**, only where Ray actually qualifies:
    - Johnson & Wales alumni network or directory (only if the alumni office confirms his record; the 2026-12-06 report could not verify JWU independently).
    - A local chamber of commerce (e.g. Greater New Haven, or the Wallingford chamber if that is the business's registered town) member directory.
    - The Connecticut Restaurant Association only if he is a member.
    - Wedding vendor directories (The Knot / WeddingWire, Zola) **only if Ray chooses to accept wedding leads there**. These are paid or lead-based marketplaces, not authority links in themselves, and their reviews must be real.
    - CTvisit.com is the state tourism site. A listing would suit the Consiglio's classes, which are an event, more than private dining.
11. **Collect genuine reviews** through the GBP review link, from real clients, after real events.

### Repo actions (for a separate, approved change; not made here)

1. **Add 2026-12-17 to `classesPage.dates`** after verifying the Consiglio's page. Also consider the autumn 2026 dates as past demonstrations.
2. **Confirm the canonical Edible Nutmeg URL** (`/author/chef-ray-gennaro/` vs `/chef-ray-gennaro`) and update `sameAs` in `components/seo/JsonLd.tsx` and the note in `content/research.ts` to match.
3. **Add to `sameAs`** only profiles that are Ray's and consistent: Threads (`https://www.threads.com/@chefraygennaro`), Facebook (the surviving page, after it is fixed), and the GBP URL once verified. Do not add the NJ-located page as it stands.
4. **Update `README.md` "Status: pre-launch"**. It is indexed by search engines and contradicts the launch. Optionally set the GitHub repo `homepage` to `https://www.chefraygennaro.com`.
5. **Record new sources** (Community Access iHeart episode and date; the Edible recipe date 2019-05-10; the Courant date check) in `content/research.ts` / `docs/EXECUTIVE.md`, only after the pages are read.
6. **Allow the research hosts** in the cloud environment (as in `docs/EXECUTIVE.md` §1) so these observations can be confirmed on the pages themselves. Hosts that failed here: `www.google.com`, `ediblenutmeg.ediblecommunities.com`, `solwd.net`, `chefraysgourmet.com`, `www.chefraysgourmet.com`.
7. **Never add `aggregateRating` or `review`** to JSON-LD from third-party platforms by hand (§8).

## 7. What "consistent" should look like

| Field | Value everywhere |
|---|---|
| Name | **Chef Ray Gennaro** (with "Chef Ray's Gourmet" as an alternate name only where a platform supports one) |
| Website | **https://www.chefraygennaro.com/** |
| Location | New Haven, Connecticut. Service area: Connecticut. Destination inquiries considered individually. No public street address. |
| Description | Adapted from `site.description`: no prices, no "throughout the US" or "at sea" |
| Categories | Personal chef (or closest), caterer, cooking classes |
| Contact | One phone number Ray chooses for business (or none), and the site's inquiry form |

## 8. Things NOT to do

- **No bought links**, link exchanges, guest-post schemes, private blog networks or "SEO directory" packages.
- **No fake, incentivized, gated or self-written reviews** on Google, Yelp, Facebook or anywhere else. No reviews copied from one platform to another. No review markup on the site from them. Testimonials on the site stay labelled *Sample* until real and approved (`CLAUDE.md`).
- **No fake or spam directories** ("Top 10 private chefs" pay-to-list sites, citation farms). Do not cite scraper or spun copies such as kruakhunyahashland.com.
- **No duplicate GBP listings**, no virtual-office or fake addresses, no keyword-stuffed business names.
- **No home address** published on any profile. Use the service-area setting.
- **No claims beyond the sources** on any profile: no awards, celebrity clients, Michelin or James Beard recognition, or co-ownership of Michelina's, and no current island or "at sea" service while `site.confirmed.*` is false.
- **No AI-generated photographs** on GBP, Yelp or social as evidence of Ray's work.
- **Do not touch** `Ejsav/ChefEric`, its Vercel project or its domain, or the historical `Ejsav/Chef` (`CLAUDE.md`).
- **No production, domain or Vercel change** (including the old-domain redirect if it is ever routed through this project's Vercel) without Eric's explicit go-ahead in the conversation.

## Sources consulted (all observed 2026-12-11)

Search-index observations: the URLs in §2 and §5. Google documentation: <https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder>, <https://developers.google.com/maps/documentation/places/web-service/place-id>, <https://support.google.com/business/answer/7249669>, <https://support.google.com/business/answer/9157481>, <https://support.google.com/business/answer/2853879>, <https://support.google.com/business/answer/9455399>. Direct fetch: <https://www.chefraygennaro.com/> (apex 308 → www). Bing Places and Apple Business Connect steps are general guidance and were not verified against their current help pages from this session.
