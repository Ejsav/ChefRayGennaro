# Chef Ray Gennaro: working rules

This repository, **`Ejsav/ChefRayGennaro`**, is the flagship website of Chef Ray Gennaro, built and run by Eric Jokl. It began as a duplicate of the ChefEric template (`Ejsav/ChefEric`); that template is the technical starting point only, never the creative direction or the identity.

## Boundaries

- Never read from, write to, deploy from or reconfigure `Ejsav/ChefEric`, its branches, its Vercel project (`eric-jokl`) or its domain (`chef.ericjokl.com`).
- An earlier Ray repository, `Ejsav/Chef`, and any deployment it has are historical. Do not modify them from here. If a task seems to need them, ask Eric.
- No production deployment, domain change or Vercel configuration without Eric's explicit go-ahead in the conversation.
- The ChefEric persona must not appear: no "Chef Eric Jokl", no `EJ` monogram, no Eric-likeness imagery, no website sales funnel. `npm run guard` (and CI) fails on known traces. Eric appears only as the site's builder, through `builder` in `lib/site.ts`.

## Honesty rules (Ray is a real person)

- Never invent biography, credentials, employers, awards, press, years of experience, clients, places or prices. Every factual claim needs Ray's approval; claims still awaiting it are listed in `docs/FACTS_PENDING.md`.
- `site.prelaunch` in `lib/site.ts` stays `true` until Eric confirms launch. While true, every page is noindexed, no structured data describes Ray or his business (breadcrumbs only), and the preview bar says the content awaits approval.
- Testimonials stay labelled *Sample* until real, attributed, approved quotes replace them.
- Imagery is authentic photography only. Permitted edits: precise background removal, restrained lighting correction, cropping, ordinary optimisation. Never generate, extend, reconstruct or alter Ray's face, body, clothing, hands, food or the composition. No AI-generated imagery stands in for Ray's work.
- A photograph goes live (after launch) only with `rights` and `approval` both set in `content/media.ts`. The hero is never marked approved until Eric has reviewed the rendered compositions.
- This repository is public: committing a photograph publishes it. Derivatives in `public/media/` are git-ignored; one is committed only when its rights are owned or licensed, or when Eric has decided otherwise and that decision is recorded in the asset's `publishBeforeLicence`. Never record such a decision on his behalf.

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
