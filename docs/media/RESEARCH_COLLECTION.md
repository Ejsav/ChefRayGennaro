# Research collection: Instagram screenshot crops

Drive folder `1rTJo4fIcApnhpClG1RwiQGz956dkzUgl`, shared by Eric on 2026-12-08: six batches (B001–B006) of screenshots of posts on Ray's Instagram (@chefraygennaro), each with a media registry (JSON) and an evidence note (Markdown). All twelve documents were read in full; the facts they report are classified in `docs/FACTS_PENDING.md` (rows R-01 to R-29).

## What the collection is

- **54 screenshots** in, **51 crops** out: 50 photographs and one collage reference (B004-05R). Four screenshots repeat another and have no crop (B001-01 = B001-02, B002-01 = B001-10, B004-10 ≈ B003-04, B005-03 = B005-04).
- Every crop is a rectangular cut of a phone screenshot, lossless PNG, no upscaling or colour change (per the registries). Widths are 400–709 px: **screenshot resolution, not photography originals.**
- The Drive folder holds no higher-resolution equivalent of any crop. ORB feature matching of the twelve priority crops against every photograph in the master folders (Paradyse Drop, primary master, upload) found no match: the originals are on Ray's phone, if anywhere.
- They are Ray's own posts. Who took each photograph is not recorded, and several frames show other people. Eric's directive of 2026-12-08 (section 02) is the recorded owner-supplied publication permission for the registered crops (`AUTHORIZED` in `content/media.ts`); it does not cover the press scans, flyer, collages, frames with identifiable guests or branded products below, and it confirms no historical claim attached to a frame.

## Placement rule

A crop may fill a frame only where the frame's rendered CSS width is at or below the crop's own pixels (about 700 px). In practice: the portfolio (`Shared by Ray`, rows capped at 1180 px), the biography chapters (about 40% of the page), a 4:5 experience card, and small inline images. **Never** the hero, the film, the food pass, the portrait or any full-bleed band: `npm run media:dupes` (rule 8) fails the build if one is placed there. The lightbox never enlarges any photograph beyond its own pixels.

Professional Paradyse photography keeps every large-format placement.

## Inventory (16 registered, authorized and published)

Registered assets are in `content/media.ts` with `rights: "licensed"`, `approval: "approved"` and the `AUTHORIZED` note (Eric, 2026-12-08). Their derivatives are committed to `public/media/` so production needs no private directory. The thirteen of the first pass were joined in this release by B001-06 (catering tray, `/experiences` › Also by arrangement), B002-04 (sausage and peppers, `/menus` › Dishes Ray has named) and B003-03 (Ray at a stone oven, `/classes` › A class of your own). The 'Decision here' column below records the first-pass reasoning; placements now are in `docs/media/DUPLICATION.md`.

| Crop | Subject (registry wording) | Registry tier | Post date as shown | Decision here |
|---|---|---|---|---|
| B001-02 | Hartford Courant feature, opening (print) | press-evidence | 2025-12-15 repost | Evidence only. Never published: cited as text (R-09). |
| B001-03 | Courant feature, continuation | press-evidence | as above | Evidence only (R-09, R-15, R-18, R-25). |
| B001-04 | Courant feature, final fragment | press-evidence | as above | Evidence only (R-10, R-27). |
| B001-05 | Ridged tube pasta, red sauce, cheese | supporting | — | Not placed: same red-sauce family as B002-06, which is stronger. |
| B001-06 | Penne-style pasta in a foil catering tray | supporting | — | Held for a catering section (`catering`); not registered yet. |
| B001-07 | Stuffed lobster tails, lemon (label in source) | supporting | — | Not placed: historical promotion; lobster family already represented. |
| B001-08 | Tomato sauce with basil in a pan | supporting | — | Not placed: plain detail. |
| B001-09 | Strawberry dessert, single glass | alternate | — | Not placed: dimmer alternate of B001-10. |
| B001-10 | Strawberry desserts in stemmed glasses | preferred-supporting | 29 Nov (via B002-01) | **Registered** `ig-strawberry-b001-10` → Shared by Ray. |
| B002-02 | Loaded shells (label in source) | supporting | 28 Nov | Held for catering; not registered. |
| B002-03 | Seafood risotto, label across the plate | reference-only | 28 Nov | Not placed: label crosses the food; request original. |
| B002-04 | Sausage and peppers (label in source) | supporting | 28 Nov | Held for catering; not registered. |
| B002-05 | Powdered layered pastries | supporting-low | 18 Nov | Not placed: soft. |
| B002-06 | Short pasta, red sauce, from above | supporting-preferred | 8 Nov | **Registered** `ig-pasta-overhead-b002-06` → Shared by Ray. |
| B002-07 | Long pasta in pale sauce | supporting | 12 Aug | Not placed: soft; pasta family represented. |
| B002-08 | Stuffed whole lobsters in a tray | supporting | 1 Aug | Held for catering; not registered. |
| B002-09 | Ray plating several courses, home kitchen | supporting-preferred | 21 Jul | **Registered** `ig-plating-home-b002-09` → proposed for /chef III. |
| B002-10 | Ray finishing strawberry desserts (video still) | supporting | 5 Jul | Not placed: same dessert family as B001-10; product packaging in frame. |
| B003-01 | Whole lobster, plated | supporting | 29 Apr | Not placed: soft; lobster family represented. |
| B003-02 | Pan-fried polenta (label in source) | reference-only | 20 Apr | Not placed: heavy compression. |
| B003-03 | Ray before a stone oven | supporting | 15 Apr | **Registered** `ig-stone-oven-b003-03` → /classes and, since 2026-12-09, Home › A lifetime in the kitchen (Ray himself, distinct from the capped studio hero). Venue and date unknown: never captioned as a place. |
| B003-04 | Ray seated aboard a boat, open water behind | supporting | 2024-07-19 (per B004-10, location tag Branford, CT) | **Registered** `ig-boat-b003-04` (Eric, 2026-12-09) → Home › Experience IV, Destinations & Unusual Settings. 400×498, screenshot resolution; no original on file. Proves no paid onboard service; the post's "on land or at sea" offer is history. |
| B003-05 | Ray at a demonstration table (Consiglio's, per caption) | preferred-supporting | 19 Feb | **Registered** `ig-class-consiglios-b003-05` → proposed for Where Ray teaches (`venues`). |
| B003-06 | Kitchen Company class flyer | reference-only | 2 Mar | Evidence only: identifiable attendees; historical price (R-26). |
| B003-07 | Rigatoni in orange sauce | supporting | 13 Jan | Held for catering; not registered. |
| B003-08 | Seafood platter on ice | preferred-supporting | 15 Jan | **Registered** `ig-seafood-platter-b003-08` → Shared by Ray. Never with B006-02. |
| B003-09 | Clams Casino (label in source) | supporting | 11 Jan | Not placed: strong warm cast. |
| B003-10 | Ray in a radio studio, iHeartRadio microphone | preferred-supporting | 2025-12-09 | **Registered** `ig-iheart-b003-10` → proposed for In print and on air (`press`). |
| B004-01 | Ray beside Christmas decorations | supporting | 2025-11-30 | Not placed: soft, seasonal. |
| B004-02 | Share Your Skills mentoring collage | reference-only | 2025-11-30 | Evidence only: identifiable people (R-14). |
| B004-03 | Ray finishing courses at a set dining table | preferred | 2025-11-30 | **Registered** `ig-private-table-b004-03` → proposed for Experience I. |
| B004-04 | Charred octopus, plated | preferred | 2025-11-04 | **Registered** `ig-octopus-b004-04` → Shared by Ray. Photographer to confirm first. |
| B004-05 | Ray with a foil tray, wood kitchen (collage panel) | supporting | 2025-09-28 | Not placed: 439 px wide, soft. |
| B004-05R | Private-chef food collage | reference-only | 2025-09-28 | Evidence only: composite. |
| B004-06 | Kitchen Company class, wide | reference-only | 2025-09-25 | Evidence only: identifiable attendees (R-13). |
| B004-07 | Ray behind plated salads; a man from behind | preferred | 2025-09-16 | **Registered** `ig-salads-b004-07` → Shared by Ray. |
| B004-08 | Olive oil bottle (joint post) | reference-only | — | Evidence only: branded; implies no sponsorship. |
| B004-09 | Golden round bites in a bowl | supporting | 2025-09-14 | Not placed: dish unidentified. |
| B005-01 | Archival print, Gennaro's Ristorante d'Amalfi | preferred-archival | 2025-08-10 (post) | **Registered** `ig-heritage-b005-01` → /chef I. Eric identified the subject as Ray's father, Chef Gennaro Aurioso (2026-12-09; name as the obituary gives it); captioned beneath the print, never dated. Off the homepage since 2026-12-09. |
| B005-02 | Ray's biography text | reference-only | 2025-08-10 | Evidence only (R-01, R-02, R-06, R-08, R-23). |
| B005-04 | Diced tomato and vegetables, rose garnish | supporting | 2025-08-09 | Not placed: tight, modest detail. |
| B005-05 | Golden entrée with tomatoes and herbs | supporting | 2025-07-27 | Not placed: protein unconfirmed. |
| B005-06 | Fruit and cream dessert | supporting | 2025-05-28 | Not placed: dessert family represented. |
| B005-07 | Lobster tails and a meat portion, plated | supporting | 2025-05-27 | Not placed: lobster family represented; 456 px tall. |
| B005-08 | Ray finishing a row of bowls | preferred | 2025-05-21 | **Registered** `ig-bowls-b005-08` → Shared by Ray. |
| B005-09 | Lobster tail and shrimp over ribbon pasta | preferred | 2025-05-11 | **Registered** `ig-lobster-pasta-b005-09` → Shared by Ray. |
| B005-10 | Groovy Holiday Fest 2024 group | reference-only | 2024-12-19 | Evidence only: identifiable people (R-17). |
| B006-01 | Chicken Parmesan with penne (label in source) | supporting | 2023-12-03 | Not placed: hard light; red-sauce family represented. |
| B006-02 | Seafood platter, other angle | alternate | 2024-01-11 | Not placed: alternate of B003-08. |
| B006-03 | Rolled entrée, red sauce and basil | supporting | 2024-07-22 | Not placed: dish unidentified. |
| B006-04 | Fried burrata (label in source) | preferred-supporting | 2024-08-18 | **Registered** `ig-burrata-b006-04` → Shared by Ray. |

## What would improve it

1. **Originals from Ray's camera roll** for the registered frames, above all B004-03 (the private table), B002-09, B003-05 and B005-01. With originals, B004-03 could carry Experience I at full size.
2. **Who took each photograph**, starting with B004-04, whose styled light differs from Ray's other posts, so credits can name the photographer.
3. The remaining catering frames (B002-02, B002-08, B003-07) can be registered the same way if a second catering image is wanted.

Excluded whatever the authorization: the Courant scans (B001-02/03/04), the Kitchen Company flyer (B003-06), collages (B004-02, B004-05R), frames with identifiable guests (B004-06, B005-10), Ray's biography text (B005-02) and the branded olive oil (B004-08).
