# Chef Ray Gennaro: working rules

This repository, **`Ejsav/ChefRayGennaro`**, is the flagship website of Chef Ray Gennaro, built and run by Eric Jokl. It began as a duplicate of the ChefEric template (`Ejsav/ChefEric`); that template is the technical starting point only, never the creative direction or the identity.

## Boundaries

- Never read from, write to, deploy from or reconfigure `Ejsav/ChefEric`, its branches, its Vercel project (`eric-jokl`) or its domain (`chef.ericjokl.com`).
- An earlier Ray repository, `Ejsav/Chef`, and any deployment it has are historical. Do not modify them from here. If a task seems to need them, ask Eric.
- No production deployment, domain change or Vercel configuration without Eric's explicit go-ahead in the conversation (he gave it for the release of 2026-12-08; it does not carry over to later work).
- The ChefEric persona must not appear: no "Chef Eric Jokl", no `EJ` monogram, no Eric-likeness imagery, no website sales funnel. `npm run guard` (and CI) fails on known traces. Eric appears only as the site's builder, through `builder` in `lib/site.ts`.

## Honesty rules (Ray is a real person)

- Never invent biography, credentials, employers, awards, press, years of experience, clients, places or prices. Under Eric's directive of 2026-12-08, every factual claim rests on a source in `content/research.ts`, says no more than the source does, and is attributed where it is a publication's or Ray's own account. Where sources conflict, use the broader wording; report historical prices and offers only as history. The register is `docs/EXECUTIVE.md` (earlier classification: `docs/FACTS_PENDING.md`).
- The site is launched (Eric, 2026-12-08): `site.prelaunch` is true only in a local review build (`NEXT_PUBLIC_REVIEW=1`, which `next.config.ts` refuses to build on Vercel or in CI). In a preview, every page is noindexed and no structured data describes Ray or his business.
- Testimonials stay labelled *Sample* until real, attributed, approved quotes replace them.
- Imagery is authentic photography only. Permitted edits: precise background removal, restrained lighting correction, cropping, ordinary optimisation. Never generate, extend, reconstruct or alter Ray's face, body, clothing, hands, food or the composition. No AI-generated imagery stands in for Ray's work.
- A photograph goes live only with `rights` and `approval` both set in `content/media.ts`. Eric's directive of 2026-12-08 is the recorded owner-supplied publication permission for Ray's supplied photographs (`AUTHORIZED` in `content/media.ts`). His homepage directive of the same day (section 04, `FULL_AUTHORIZATION` in `content/media.ts`) extends it to the full Paradyse Drop including watermarked exports, Instagram photographs, frames with recognizable people, event, class, historical and family photographs, newspaper imagery, promotional material and supplied video. Watermarks and credits are always kept, never cropped or retouched away. It still excludes music (films are published silent) and anything AI-generated as evidence of Ray's work, and it confirms no historical claim attached to a photograph. Permission is not suitability: each placement is still chosen on its merits.
- This repository is public: committing a photograph publishes it. Derivatives in `public/media/` are git-ignored; one is committed (`git add -f`) only when its rights are owned or licensed, or when Eric has decided otherwise and that decision is recorded in the asset's `publishBeforeLicence`. Never record such a decision on his behalf.

## The inquiry is real business

`/inquire` delivers through `lib/leads.ts`. Never weaken its guarantees: no "success" without a channel a person reads.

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
