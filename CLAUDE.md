# Chef Ray Gennaro: working rules

This repository, **`Ejsav/ChefRayGennaro`**, is the flagship website of Chef Ray Gennaro, built and run by Eric Jokl. It began as a duplicate of the ChefEric template (`Ejsav/ChefEric`); that template is the technical starting point only, never the creative direction or the identity.

## Boundaries

- Never read from, write to, deploy from or reconfigure `Ejsav/ChefEric`, its branches, its Vercel project (`eric-jokl`) or its domain (`chef.ericjokl.com`).
- An earlier Ray repository, `Ejsav/Chef`, and any deployment it has are historical. Do not modify them from here. If a task seems to need them, ask Eric.
- No production deployment, domain change or Vercel configuration without Eric's explicit go-ahead in the conversation (he gave it for the release of 2026-12-08; it does not carry over to later work).
- The ChefEric persona must not appear: no "Chef Eric Jokl", no `EJ` monogram, no Eric-likeness imagery, no website sales funnel. `npm run guard` (and CI) fails on known traces. Eric appears only as the site's builder, through `builder` in `lib/site.ts`.

## Honesty rules (Ray is a real person)

- Never invent biography, credentials, employers, awards, press, years of experience, clients, places or prices. Under Eric's directive of 2026-12-08, every factual claim rests on a source in `content/research.ts`, says no more than the source does, and is attributed where it is a publication's or Ray's own account. Where sources conflict, use the broader wording; report historical prices and offers only as history. The register is `docs/EXECUTIVE.md` (earlier classification: `docs/FACTS_PENDING.md`).
- The site is launched (Eric, 2026-12-08): `site.prelaunch` is true only in a local review build (`NEXT_PUBLIC_REVIEW=1`, which `next.config.ts` refuses to build on Vercel or in CI). In that local review build every page is noindexed and no structured data describes Ray or his business. Vercel preview deployments are a different thing: they are behind Vercel Authentication (`all_except_custom_domains`) and Vercel sends `X-Robots-Tag: noindex` on them; the app itself does not noindex them.
- Testimonials stay labelled *Sample* until real, attributed, approved quotes replace them.
- Imagery is authentic photography only. Permitted edits: precise background removal, restrained lighting correction, cropping, ordinary optimisation. Never generate, extend, reconstruct or alter Ray's face, body, clothing, hands, food or the composition. No AI-generated imagery stands in for Ray's work.
- A photograph goes live only with `rights` and `approval` both set in `content/media.ts`. Eric's directive of 2026-12-08 is the recorded owner-supplied publication permission for Ray's supplied photographs (`AUTHORIZED` in `content/media.ts`). His homepage directive of the same day (section 04, `FULL_AUTHORIZATION` in `content/media.ts`) extends it to the full Paradyse Drop including watermarked exports, Instagram photographs, frames with recognizable people, event, class, historical and family photographs, newspaper imagery, promotional material and supplied video. Watermarks and credits are always kept, never cropped or retouched away. It still excludes music (films are published silent) and anything AI-generated as evidence of Ray's work, and it confirms no historical claim attached to a photograph. Permission is not suitability: each placement is still chosen on its merits.
- This repository is public: committing a photograph publishes it. Derivatives in `public/media/` are git-ignored; one is committed (`git add -f`) only when its rights are owned or licensed, or when Eric has decided otherwise and that decision is recorded in the asset's `publishBeforeLicence`. Never record such a decision on his behalf.

## The inquiry is real business

`/inquire` delivers through `lib/leads.ts`. Never weaken its guarantees: no "success" without a channel a person reads.

## Search and answer-engine discovery

The rules for everything crawlers read live in `docs/discovery/README.md`. The ones that must not drift:

- `lib/routes.ts` is the list of indexable pages. It drives the sitemap; a page added to the site goes there too. After a content change is committed, run `npm run seo:lastmod` and commit the new `updated` dates. Never set lastmod to the build time or touch dates to fake freshness.
- Every page's metadata goes through `pageMeta` (`lib/seo.ts`), which keeps the share card, site name and locale that a page's own `openGraph` would otherwise drop.
- Structured data is built in `lib/structured-data.ts` from the entity registry `content/entity.ts`. Never emit `Review` or `AggregateRating`, a street address or coordinates. `sameAs` takes only Ray's own profiles; coverage goes in `subjectOf`.
- `robots.ts` has one rule for every crawler. Refusing model-training crawlers is the owner's decision; do not add one on your own.
- `chef-ray-gennaro.vercel.app` redirects to www (`lib/domains.ts`, `middleware.ts`), except for `/api`.
- IndexNow (`scripts/seo/indexnow.mjs`, `.github/workflows/indexnow.yml`) submits only pages whose `updated` date changed, after each production deploy. Its key file in `public/` is public by design. Never use Google's Indexing API for these pages.
- Google reviews (`lib/google-reviews.ts`) stay off until Ray's verified Business Profile and a restricted key exist (`docs/discovery/GOOGLE.md`). Show Google's reviews as Google returns them, and never turn them into testimonials or markup.
- `npm run seo:audit` checks production over plain HTTP; `tests/e2e/discovery.spec.ts` checks the same invariants in CI.
- Every FAQ answer keeps its `id`: it is the answer's anchor and its FAQPage `url`. `npm run seo:gsc` reads Search Console (read-only); its impressions go in the `gsc_*` columns of `keywords.csv`, never in `monthly_volume`. The growth plan and the weekly `search-performance.yml` loop are in `docs/discovery/GROWTH.md`.

## Where things live

- Brand facts: `lib/site.ts`. Copy: `content/`. Media registry: `content/media.ts` (resolved by `lib/media.ts`).
- Original photography and video stay **outside** the repository. Ingest them with `npm run media:ingest -- <source-dir>`; production derivatives are written to `public/media/` by `npm run media:derive`. See `docs/MEDIA.md`.
- Audit and state of the project: `docs/AUDIT.md`, `docs/RESOURCES.md`, `docs/FACTS_PENDING.md`. Operations and QA: `docs/OPERATIONS.md`, `docs/QA.md`.

## Before pushing

```bash
npm run check        # guard, type-check, lint, build
npm run test:e2e     # Playwright, desktop, tablet and phone
```

In a sandbox whose Chromium differs from the pinned Playwright, set `PW_CHROMIUM_PATH` to the installed browser.
