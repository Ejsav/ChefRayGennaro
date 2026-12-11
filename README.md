# Chef Ray Gennaro

The flagship website of Chef Ray Gennaro: private dinners, cooking classes and celebrations, by arrangement. Built and run by Eric Jokl.

This repository (`Ejsav/ChefRayGennaro`) began as a copy of the ChefEric template. The template is the technical starting point only; its persona, imagery and sales funnel have been removed (see `docs/AUDIT.md`).

## Status: live

- Launched on 2026-12-08 at https://www.chefraygennaro.com (Vercel project `chef-ray-gennaro`; the apex and the project's vercel.app address redirect to it).
- Every factual claim rests on a source in `content/research.ts` (register: `docs/EXECUTIVE.md`). Testimonials stay labelled *Sample* until real ones are approved.
- Photography is Ray's licensed studio and event work, registered in `content/media.ts` (`docs/MEDIA.md`).
- The inquiry is real: it is delivered to the office through `lib/leads.ts`, never silently.
- Search and answer-engine discovery (sitemap, structured data, crawler policy, IndexNow, Google reviews, audits): `docs/discovery/README.md`.

## Run it

```bash
npm ci
```

```bash
npm run dev
```

## Check it

```bash
npm run check
```

```bash
npm run test:e2e
```

`check` runs the identity guard, type-check, lint and production build; `test:e2e` runs Playwright on desktop, a phone, a 320px phone and a tablet, including axe WCAG 2.2 AA scans. In a sandbox whose Chromium differs from the pinned Playwright, set `PW_CHROMIUM_PATH`.

## Where things live

| What | Where |
|---|---|
| Brand facts, the pre-launch switch, the builder credit | `lib/site.ts` |
| Words | `content/` (home page: `content/home.ts`) |
| Media registry: assets and placements | `content/media.ts`, resolved by `lib/media.ts` |
| Derivative facts (written by `media:derive`) | `content/media.generated.json` |
| Production images | `public/media/` |
| Rights register | `docs/media/RIGHTS_REGISTER.csv` |
| Lead delivery | `lib/leads.ts`, `app/api/inquire/route.ts` |
| Working rules for anyone (or any agent) changing the repo | `CLAUDE.md` |
| Audit, resources, pending facts | `docs/AUDIT.md`, `docs/RESOURCES.md`, `docs/FACTS_PENDING.md` |
| Media workflow | `docs/MEDIA.md` |
| Operations and QA | `docs/OPERATIONS.md`, `docs/QA.md` |

## Media

```bash
npm run media:ingest -- "<folder>=<collection>"
```

```bash
npm run media:derive
```

```bash
npm run media
```

Originals stay outside git and are never modified. Only authentic photography is used; see `docs/MEDIA.md` for the rules and the hero review process.

## Environment

Copy `.env.example` to `.env.local`. On a production deployment at least one lead channel (Resend email or a webhook) must be configured, or the request form tells visitors it could not deliver. `INVITE_SECRET` signs private invitation links.

## Launch checklist

- [ ] Approved copy deck applied; `docs/FACTS_PENDING.md` empty.
- [ ] Hero compositions reviewed by Eric on desktop and phone; assets approved with rights confirmed.
- [ ] `npm run media -- --launch` passes.
- [ ] Contact email, Instagram and lead delivery configured; one real request received end to end.
- [ ] Privacy and terms reviewed by counsel; business name confirmed.
- [ ] Vercel project and domain created for this repository (with Eric's go-ahead).
- [ ] `site.prelaunch` set to `false`.
