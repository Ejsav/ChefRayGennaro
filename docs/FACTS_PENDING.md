# Facts awaiting Ray's approval (historical classification)

> **Superseded on 2026-12-08.** Under Eric's directive of that date, the site publishes the documented record with sources and attribution instead of holding it behind `site.confirmed` switches, which were removed. The current register is `docs/EXECUTIVE.md` (facts, sources, conflicts and how each is worded) with the source database in `content/research.ts`. This file stays as the row-by-row evidence trail it was built from; its "held back" and "Released by" columns describe the state before that directive.

The site now carries the approved copy deck word for word (`docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md`). The deck's wording is approved as copy. The facts inside it still need Ray's confirmation, as recorded in `docs/ray-master/04_RESEARCH_AND_APPROVAL/FACT_APPROVAL_REGISTER.csv`.

Eric launched the site on 2026-12-08 (`site.prelaunch: false`) with the rows marked **Open** below still unresolved. Until each is confirmed, the live copy states it conservatively, and claims that name a third party or report press coverage are held back (rows 5 and 6). Last aligned: 2026-12-08, refinement pass.

## Claims the published copy makes

| # | Claim | Where | Register id | Status |
|---|---|---|---|---|
| 1 | Name styled "Chef Ray Gennaro"; short form "Chef Ray" | `lib/site.ts` | (none) | The spelling is evidenced: his jacket in 260145CR is embroidered "Chef Ray Gennaro". |
| 2 | Based in Connecticut, rooted in New Haven | `lib/site.ts` `region`, home hero, Connecticut page | chef-bio | **Open** |
| 3 | Started cooking young in his family's New Haven restaurant | home › Meet Ray; /chef › Where it started | chef-bio | **Open:** confirm the business and the years |
| 4 | Restaurants "in the New Haven area and beyond" | /chef › The kitchen | restaurant-history | **Open:** no employers, roles or years are named, and none may be |
| 5 | Private-island dining experience, reported by Connecticut media in 2021 | Experience IV (unpublished); private-islands page (unpublished) | private-island | **Open, held back:** removed from /chef in the 2026-12-08 refinement (an unconfirmed press report). Restore the deck sentence once Ray confirms it and the coverage can be cited |
| 6 | Italian cooking demonstrations at Consiglio's Restaurant, New Haven | (held back) | classes | **Open, held back, now well evidenced:** three independent traces (2026-12-06 research: Hearst reporting; the 2025-12-14 Hartford Courant feature; Ray's own post of a class in session at Consiglio's, research row R-12). The live copy still says only that Ray teaches hands-on classes and demonstrations. The venue returns, with The Kitchen Company (R-13), once Ray confirms both may be named (`site.confirmed.venues`) |
| 7 | Current private dining, celebrations and lessons | /experiences I–III, home cards | private-dining, classes | **Open:** current availability and format |
| 8 | Travel and unusual settings | Experience IV, NYC, Hamptons, Florida, water and islands pages | yacht-travel, destination-travel | **Gated:** not published (404, no links, no sitemap) until switched on in `site.confirmed` |
| 9 | Four sample menus | /menus | menu-dishes | Concept examples under a permanent disclaimer. Ray to verify or replace each dish |
| 10 | No prices, minimums, deposits or cancellation terms | everywhere | pricing | None are published, and the FAQ says costs are set out in a proposal |
| 11 | Inquiry delivery and confirmation | /inquire, `lib/leads.ts` | inquiry-email, inquiry-db | **Open:** set and test the production channels (`docs/OPERATIONS.md`) |
| 12 | Privacy notice | /privacy | data-privacy | Deck draft. Legal-review notes are shown in preview. **Open:** counsel, retention schedule, privacy contact |
| 13 | Public contact email and Instagram | `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM` | contact-email | Not set, and hidden until provided |
| 14 | Ray's mark | `app/icon.png`, `app/apple-icon.png`, `public/heritage-mark.png` (footer, invitations) | (none) | **Done 2026-12-08:** the placeholder R·G seal is gone; the favicon and the heritage mark are Ray's supplied Chef Ray's Gourmet logo, resized only, on a white disc so it reads on dark grounds |
| 16 | The logo's own words: "Cuisine for Private Parties, Catering & Delivery" | heritage mark (footer at 56 px, invitations) | (none) | **Open:** the supplied file is named *REFERENCE_ONLY*. Ray's own posts advertise catering and statewide delivery (research row R-15), so the words are not unfounded, but the site does not yet offer either. Ray to confirm the logo is current, or supply a clean version |
| 15 | Ambient kitchen music behind the Sound button | `lib/site.ts` `ambience` | music-license | **Open:** confirm a commercial licence, or remove the track |

## Media

| Item | Register id | Status |
|---|---|---|
| Hero (2601491CR photograph, cutout as fallback) | hero-photo | **Approved by Eric, 2026-12-08.** |
| Licence and credit for the professional set (Stealth Paradyse Studios) | photo-license | **Recorded by Eric, 2026-12-08:** Ray holds website rights. The 31 placed photographs are committed. Keep the written licence on file. |
| Recognizable guests | guest-permission | No placed photograph shows an identifiable guest (`docs/media/REJECTIONS.md`). The home film is not published. |
| Soundtracks in social clips | music-license | Every web film is derived with no audio. |
| Instagram clips (`snapgram.io_*`) | (none) | Who filmed them and who holds the rights are unconfirmed (`docs/media/RECONCILIATION.md`). |

## Not on the site, and not to be added until confirmed

Photograph file names suggest collaborations and appearances: Flavors of Sicily, MORE Pasta / More Pasta Lab, Olivia Oil, Abdou Toure, and a shoot dated 21 March 2026. A file name is not a fact. None of these may appear in copy, captions or alt text until Ray confirms what each was and that it may be named. The Kitchen Company is no longer only a file name: the research below documents it (R-13). It stays off the site until Ray confirms it may be named, as does Consiglio's (row 6).

## Research batches B001–B006 (Drive, 2026-12-08)

Source: the collection Eric shared on 2026-12-08 (Drive folder `1rTJo4fIcApnhpClG1RwiQGz956dkzUgl`). It holds 51 crops (50 photographs and one collage reference) cut from 54 screenshots of posts on Ray's Instagram (@chefraygennaro), a media registry and an evidence note per batch. Every note was read in full. The crops are inventoried in `docs/media/RESEARCH_COLLECTION.md`.

How to read the evidence column:

- **Reported:** published by a third party (journalism or a public record). Strongest available, but seen here only as a screenshot unless stated.
- **First-party:** Ray's own posts. They show what Ray says and advertises, not that it is independently true or still current.
- **Historical:** a dated promotion, price, capacity or offer. Never current, whatever the date.

Nothing in this section is on the site. Each row needs Ray's confirmation, and where a third party is named, their permission or a citable source, before it is published. The switches named in the last column exist in `lib/site.ts` (`site.confirmed`); the copy and layout they release are already built and stay dark until flipped (see `docs/RESEARCH_GATES.md`).

### Biography and heritage

| Row | Finding | Evidence | Conflicts and limits | Released by |
|---|---|---|---|---|
| R-01 | Born in New Haven; raised in a family that cooked traditional Italian food | First-party: biography post, 2025-08-10 | Consistent with row 2 and Hearst reporting | `heritage` |
| R-02 | His father, Chef Gennaro, owned and cooked at Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi (East Haven) | First-party (2025-08-10); Reported: the Courant feature names Ristorante Amalfi (East Haven), Gennaro's Restaurant (New Haven), Christina's Cafe and Amalfi Grill; Hearst reporting (2026-12-06 research) names Gennaro's Ristorante D'Amalfi and Christina's Café | Spellings differ: *Grille* / *Grill*; *Gennaro's Restaurant* / *Gennaro's Ristorante D'Amalfi*. Ray to give the names as he wants them printed | `heritage` |
| R-03 | Began working in the family restaurants as a child | Reported: Courant (about age 9 at Ristorante Amalfi; line cook at 11 at Gennaro's); Hearst (line cook at 12) | **Ages conflict (9 / 11 / 12).** Until Ray reconciles them, say only "as a child", as the live copy already does | already live, conservatively (row 3) |
| R-04 | Archival photograph: a chef in whites and toque behind a table of food, lettered "Gennaro's Ristorante d'Amalfi" | First-party: posted with the biography, 2025-08-10 | The post does not say who is pictured or when. Never caption it as Ray, his father or a year until Ray says. Not a current portrait | `heritage` + photo approval |
| R-05 | Graduate of Johnson & Wales University | Reported: Courant, 2025-12-14 ("Johnson and Wales culinary school graduate") | One secondary source, seen as a screenshot. The 2026-12-06 research could not verify it | `education` |
| R-06 | Associate's degree in Culinary Arts, Johnson & Wales, North Miami campus, 1996 | First-party only (2025-08-10) | Campus, degree and year are Ray's own statement. Ray to confirm the exact credential; documentary support preferred | `education` |
| R-07 | Worked at establishments throughout New England | First-party (2025-08-10); Reported: Hearst names Waverly Inn, La Foresta, Consiglio's | Do not name employers, roles or years without Ray (row 4) | (row 4) |
| R-08 | Started Chef Ray's Gourmet, a catering and private dining business, in 2020 | First-party (2025-08-10); Reported: the Courant calls him its owner | The 2026-12-06 research found CHEF RAY GENNARO LLC formed 2021-05-24. Different milestones (a trading name's start; an LLC's formation), not a contradiction. Ray to say which, if either, to print | `heritage` |

### Press and media

| Row | Finding | Evidence | Conflicts and limits | Released by |
|---|---|---|---|---|
| R-09 | Hartford Courant print feature by Pam McLoughlin: "The Jordan of cooking", subhead "Chef Ray makes house calls, never leaves a mess"; continuation dated Sunday 2025-12-14 | Reported, seen only as fragments in Ray's repost of 2025-12-15 | No online URL verified. Do not publish the scans. Cite as text with attribution; link only once a URL is found and the publisher's terms allow it. The headline's basketball analogy is not an award, endorsement or Michael Jordan affiliation | `press` |
| R-10 | Client praise quoted in the feature: Julie Cestaro, Pam Acquarulo, Jason Richetelli | Reported (as above) | Check spellings against a clean copy. Quote only briefly, attributed to the newspaper, with permission as appropriate. Never present as a current or site testimonial | `press` (quotes not built) |
| R-11 | Visit to an iHeartRadio station in Hartford with host @allisonannedemers, 2025-12-09 | First-party: the only post here with a visible year; branded microphone in the photograph | No programme, station, episode or topic is established. Do not invent them or imply endorsement. Find the official episode link | `press` + photo approval |

### Teaching, community and events

| Row | Finding | Evidence | Conflicts and limits | Released by |
|---|---|---|---|---|
| R-12 | Cooking class in session at Consiglio's, New Haven | First-party: post of February 19 (year not shown), tagged #ctfoodandfireproject; Reported: Courant (demonstrations at Consiglio's) | Current relationship to confirm (row 6) | `venues` |
| R-13 | Hands-on classes at The Kitchen Company, North Haven | First-party: posts of March 2 (year not shown) and 2025-09-25; Reported: Courant | A flyer lists a March 27 class at $133 per person: historical (R-26). Attendees in those photographs are identifiable: not for publication | `venues` |
| R-14 | Share Your Skills Mentoring Program: past ConnCAT students at Michelina's on State (Michelina's Apizza & Ristorante) | First-party: post of 2025-11-30 | Confirm the programme's name, the organisation, dates, Ray's role and the venue's relationship. Infer nothing about participants. The collage shows identifiable people: not for publication | `community` |
| R-15 | Meals for firefighters, which began as a donation initiative; a planned meal in Simsbury after a firefighter's death | Reported: Courant | Do not say the planned meal happened, or that an ongoing programme exists, without follow-up | `community` |
| R-16 | "CT Food & Fire Project" | First-party traces only: a hashtag and a partly visible next-post heading; a Guilford Fire Department location tag | Its nature is unknown. Research it; infer nothing | not built |
| R-17 | Groovy Holiday Fest 2024 at Consiglio's of New Haven, post of 2024-12-19, tagging other accounts | First-party | Event date, roles and image ownership unknown. Identify no one from their appearance. Group photograph not for publication | not built (events archive) |

### Services advertised (none confirmed as current)

| Row | Finding | Evidence | Conflicts and limits | Released by |
|---|---|---|---|---|
| R-18 | In-home private chef service: brings equipment, sets tables, cooks, leaves the kitchen clean | Reported: Courant | The live site already offers private dining (row 7). These specifics may be added once Ray confirms them | (row 7) |
| R-19 | Catering and statewide Connecticut delivery to home and office; holiday trays; sauces and soups | First-party: posts of 2025-11-30 and undated January and November posts; Reported: Courant ("gourmet tray delivery") | Confirm coverage, menu, ordering, minimums, lead times, dietary information. Keep its photography separate from private-dining imagery | `catering` |
| R-20 | Gift certificates | First-party: January 11 post (year not shown) | Confirm terms, payment, validity and redemption, and any legal requirements, before building any purchase flow | `giftCertificates` |
| R-21 | Private chef "on land or at sea throughout the US" | First-party: repeated in posts from 2024-07-19 to 2025-11 | Self-description, not proof of current maritime or nationwide service. Stays under the existing travel gates (row 8) | `travel`, `water` (existing) |
| R-22 | Private dining at a family's fishing lodge; home events; dinners for two; out-of-state work, preferring the East Coast | Reported: Courant | Historical work, no guarantee of availability. Name no client | (row 8) |
| R-23 | In-home cooking classes, cooking demonstrations, home delivery, food truck service | First-party: services list, 2025-08-10 | Food truck is a lead only: confirm it is active before any mention | `foodTruck` |
| R-24 | Holiday fine-dining offer for Connecticut fire stations | First-party: post of November 28 (year not shown) | Price is historical (R-27) | `community` |

### Historical prices and terms: never publish as current

| Row | Item | Evidence |
|---|---|---|
| R-25 | $200 per person Monday to Thursday; $250 Friday to Sunday; capacity of up to twenty guests | Reported: Courant, 2025-12-14 |
| R-26 | $133 per person, Kitchen Company class flyer (March 27), with registration and limited-seating terms | First-party: post of March 2 |
| R-27 | $250 firefighter-meal figure; $250 per fire station "regardless of station size" | Reported (Courant); First-party (November 28 post) |
| R-28 | "Starting at" $300 (unit and conditions truncated); $200 per person plus tax, Connecticut, May 2025 | First-party posts, 2025 |
| R-29 | A promotional stuffed-lobster price and a sauce minimum | First-party, undated |

Row 10 stands: the site publishes no prices.

### Not claims

- **Product labels.** A photograph shows an olive oil labelled IGP Sicilia (a joint post with @notdjford). The header of a post with @zagarellooliveoil is visible, its content not. Neither is a sponsorship, endorsement or partnership, and neither will be described as one.
- **Location tags** (Westport, Killingworth, Woodbridge, Branford, Guilford Fire Department, "At Sea") are not evidence of a venue, client or engagement.
- **Recipes.** Dish names are used only where Ray's own graphic names the dish (Chicken Parmesan, Fried Burrata, Clams Casino, Pan-fried Polenta, Seafood risotto, Loaded shells, Sausage and peppers, Stuffed lobster). Nothing else is named from its appearance.
