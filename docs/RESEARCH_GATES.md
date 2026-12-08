# Research gates

The research of 2026-12-08 (`docs/FACTS_PENDING.md`, rows R-01 to R-29) is built into the site but switched off. Every sentence and photograph it adds is held behind a switch in `lib/site.ts` (`site.confirmed`), and every switch is `false`. Until one is turned on, the deployed site is exactly as approved.

## How a gate opens

1. Ray confirms the fact, in the wording he wants printed (spellings, dates, names).
2. Eric records that confirmation in `docs/FACTS_PENDING.md` and the approval register (`docs/ray-master/04_RESEARCH_AND_APPROVAL/FACT_APPROVAL_REGISTER.csv`).
3. The switch is set to `true` in `lib/site.ts`, and the matching line in `tests/e2e/research-gates.spec.ts` is updated in the same change.
4. A photograph in the released section shows only once its asset in `content/media.ts` also has `rights` (owned or licensed) and `approval: "approved"`. The copy can go live without the photograph; the photograph never goes live without the copy's gate.

Nobody but Eric turns a switch on or records an approval.

## The gates

| Switch | Releases | Copy | Photograph (proposed) | Register rows |
|---|---|---|---|---|
| `heritage` | Chapter I adds the family restaurants, by name | `content/research.ts` › `chapterAdditions["where-it-started"]` | `ig-heritage-b005-01` replaces the chapter photograph (archival print; captioned "New Haven roots", never as a person or year) | R-01, R-02, R-04 |
| `education` | Chapter II adds the Johnson & Wales graduation | `chapterAdditions["the-kitchen"]` | — | R-05 (R-06 stays out until Ray confirms the credential) |
| `community` | Chapter V adds cooking for firefighters and mentoring | `chapterAdditions.today` | — | R-14, R-15 |
| `press` | /chef › *In print and on air*: the Courant feature (text, attributed, no scan, no link until a URL is verified) and the radio visit | `record` | `ig-iheart-b003-10`, shown small | R-09, R-11 |
| `venues` | /experiences › *Where Ray teaches*: The Kitchen Company and Consiglio's | `teaching` | `ig-class-consiglios-b003-05`, at most 460 px | row 6, R-12, R-13 |
| `catering` | /experiences › *Also by arrangement*: trays and Connecticut delivery | `alsoByArrangement.items[0]` | — | R-19 |
| `giftCertificates` | *Also by arrangement*: gift certificates, by inquiry only | `alsoByArrangement.items[1]` | — | R-20 |
| `foodTruck` | *Also by arrangement*: food truck | `alsoByArrangement.items[2]` | — | R-23 |

Two proposals have no fact gate, because they state nothing new; they wait only for the photograph's own rights and approval:

| Slot | Today | Proposed | Why |
|---|---|---|---|
| `exp-private-table` (home card and Experience I) | `dish-linguine-115` (Paradyse) | `ig-private-table-b004-03` | The only frame on file of Ray serving at a client's table. Medium portrait card, within the crop's pixels |
| `chapter-private` (/chef III) | `ray-hands-1501` (Paradyse) | `ig-plating-home-b002-09` | Cooking in someone's home, which the chapter describes |

`npm run media:dupes` checks every proposal as if it were live (no repeated photograph or subject on a page, no screenshot crop in a large-format slot) and lists them in `docs/media/DUPLICATION.md`.

## Never released by any switch

- Prices, capacities, minimums and class fees (R-25 to R-29): historical, whatever their date.
- Client names and the quotations in the Courant feature (R-10).
- Photographs showing identifiable guests, students or attendees (B003-06, B004-02, B004-06, B005-10).
- Any suggestion of sponsorship from a product in a photograph.

## Reviewing the gated material

A local review build turns every switch on and shows pending photographs, each tagged *Pending approval*, so the compositions can be judged before anyone is asked to approve them:

```bash
NEXT_PUBLIC_REVIEW=1 npm run build && NEXT_PUBLIC_REVIEW=1 npm start
```

It behaves as a pre-launch preview (noindexed, no structured data, empty sitemap) and its notice bar reads *Review build · Not for publication*. `next.config.ts` refuses to build it on Vercel or in CI, so it cannot be deployed. The pending derivatives it shows exist only in the local `public/media/` (git-ignored), after `npm run media:derive`.
