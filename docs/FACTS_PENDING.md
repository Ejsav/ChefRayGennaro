# Facts awaiting Ray's approval

Every factual claim the site currently makes about Chef Ray Gennaro, his business or his work. All of it was inherited from the template and written for a fictional persona; none of it has been confirmed by Ray. The site stays pre-launch (noindexed, no structured data, preview bar) until this list is empty.

When the approved copy deck (`01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md`) and fact register (`FACT_APPROVAL_REGISTER.csv`) are supplied, they replace this file: approved claims go into the code; everything else is removed.

| # | Claim on the site | Where | Status |
|---|---|---|---|
| 1 | Name styled "Chef Ray Gennaro"; short form "Chef Ray" | `lib/site.ts` | Spelling evidenced: his jacket in photograph 260145CR is embroidered "Chef Ray Gennaro". Confirm the short form |
| 2 | Based in New York | `lib/site.ts` `region`; footer; hero eyebrow "New York & Beyond" (`content/home.ts`) | **Unconfirmed**; earlier project notes suggest Connecticut ties: confirm |
| 3 | Service area: New York, the Hamptons, Palm Beach, yachts, private islands, private aviation | `lib/site.ts` `serviceArea`; `content/places.ts` (six place pages); planner rooms | **Unconfirmed.** The place pages should exist only for places Ray actually serves |
| 4 | "Modern coastal and Italian cooking" | hero lead, premise (`content/home.ts`) | **Unconfirmed** cuisine description |
| 5 | Four services: private dinners, island and water, cooking classes, celebrations | `content/experiences.ts`, home cards | Classes are evidenced by the "Chef Ray Cooking Class" photographs; the others are unconfirmed |
| 6 | Prices: private dinners from $250 per guest, celebrations from $300 per guest, classes from a set fee | `content/experiences.ts`, `content/faq.ts` | **Template figures.** Remove or replace with Ray's own |
| 7 | Policies: 50% deposit, balance seven days before, cancellation terms, staffing, travel | `content/faq.ts` | **Template policies** |
| 8 | Four sample menus ("After midnight", "Late summer, outdoors", "At anchor", "By the fire") and their dishes | `content/menus.ts` | **Template menus**, not Ray's dishes |
| 9 | Six "chapters" of the craft (patience, fire, the room, distance, hands, tonight) | `content/archive.ts`, `/chef` | Template description of how a chef works; needs Ray's own account |
| 10 | Three sample testimonials | `content/voice.ts` | Labelled *Sample*; replace with real, attributed, approved quotes or remove |
| 11 | "Answered personally within one business day" / responses by the chef's office | `lib/site.ts` `responseNote`, `content/faq.ts`, inquiry confirmation | Confirm Ray can keep this promise and who reads requests |
| 12 | Seal with initials R·G | `components/ui/Monogram.tsx` | Placeholder mark; use Ray's own logo if one exists |
| 13 | Photographer credit for the professional set: Stealth Paradyse Studios | `docs/MEDIA.md`, future asset credits | Confirm the credit line and the website licence |
| 14 | Contact email and Instagram | `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM` | Not set; hidden until provided |
| 15 | Legal entity named in privacy and terms ("the office of Chef Ray Gennaro") | `app/privacy`, `app/terms` | Confirm the business name; counsel review |
| 16 | Ambient kitchen music behind the Sound button | `lib/site.ts` `ambience` | Confirm the licence covers commercial use, or remove |

## Not on the site, and not to be added until confirmed

Photograph file names suggest collaborations and appearances: Consiglio's, Kitchen Company, Flavors of Sicily, MORE Pasta / More Pasta Lab, Olivia Oil, Abdou Toure, and a shoot dated 21 March 2026. A file name is not a fact: none of these may appear in copy, captions or alt text until Ray confirms what each was and that it may be named.
