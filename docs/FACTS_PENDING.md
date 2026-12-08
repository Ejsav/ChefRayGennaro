# Facts awaiting Ray's approval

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
| 6 | Italian cooking demonstrations at Consiglio's Restaurant, New Haven | (held back) | classes | **Open, held back:** the live copy now says only that Ray teaches hands-on Italian cooking classes and demonstrations, which the class photographs show. The venue returns once Ray confirms it may be named |
| 7 | Current private dining, celebrations and lessons | /experiences I–III, home cards | private-dining, classes | **Open:** current availability and format |
| 8 | Travel and unusual settings | Experience IV, NYC, Hamptons, Florida, water and islands pages | yacht-travel, destination-travel | **Gated:** not published (404, no links, no sitemap) until switched on in `site.confirmed` |
| 9 | Four sample menus | /menus | menu-dishes | Concept examples under a permanent disclaimer. Ray to verify or replace each dish |
| 10 | No prices, minimums, deposits or cancellation terms | everywhere | pricing | None are published, and the FAQ says costs are set out in a proposal |
| 11 | Inquiry delivery and confirmation | /inquire, `lib/leads.ts` | inquiry-email, inquiry-db | **Open:** set and test the production channels (`docs/OPERATIONS.md`) |
| 12 | Privacy notice | /privacy | data-privacy | Deck draft. Legal-review notes are shown in preview. **Open:** counsel, retention schedule, privacy contact |
| 13 | Public contact email and Instagram | `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM` | contact-email | Not set, and hidden until provided |
| 14 | Ray's mark | `app/icon.png`, `app/apple-icon.png`, `public/heritage-mark.png` (footer, invitations) | (none) | **Done 2026-12-08:** the placeholder R·G seal is gone; the favicon and the heritage mark are Ray's supplied Chef Ray's Gourmet logo, resized only, on a white disc so it reads on dark grounds |
| 16 | The logo's own words: "Cuisine for Private Parties, Catering & Delivery" | heritage mark (footer at 56 px, invitations) | (none) | **Open:** the supplied file is named *REFERENCE_ONLY*, and the site offers neither catering nor delivery. At the sizes used the line is barely legible, but Ray should confirm the logo is current and may be shown, or supply a clean version |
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

Photograph file names suggest collaborations and appearances: Kitchen Company, Flavors of Sicily, MORE Pasta / More Pasta Lab, Olivia Oil, Abdou Toure, and a shoot dated 21 March 2026. A file name is not a fact. None of these may appear in copy, captions or alt text until Ray confirms what each was and that it may be named. Consiglio's is named in the approved deck but held back from the live copy until Ray confirms it (row 6).
