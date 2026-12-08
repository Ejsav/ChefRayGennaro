# Quality assurance

## Automated, on every push (CI)

| Gate | Command |
|---|---|
| Identity guard (no ChefEric persona) | `npm run guard` |
| Types, lint, production build | `npm run type-check`, `npm run lint`, `npm run build` |
| Known vulnerabilities in production dependencies | `npm audit --omit=dev --audit-level=high` |
| End-to-end checks | `npm run test:e2e` |

The end-to-end suite runs every route at 1440px (desktop), a Pixel 7 (phone), **320px** (the smallest phones) and **1024px landscape** (tablet). See the README for the full list of what it asserts, including axe WCAG 2.2 AA on every route.

## Measured

The October 2026 Lighthouse figures belonged to the ChefEric demo and its imagery; they no longer describe this site. Re-measure once Ray's photography is derived (the hero image dominates LCP). Field data from Speed Insights after launch is the measure that counts.

Before launch every page is `noindex` on purpose (`site.prelaunch`), so Lighthouse's SEO score will read low until launch.

## Manual pass before a release

Automated tests do not replace eyes and real devices. Before promoting to production, on the **preview deployment**:

- [ ] Safari on an iPhone, Chrome on an Android phone, Safari and Firefox on a Mac, Edge or Chrome on Windows.
- [ ] Phone landscape on the home page and the request form.
- [ ] Keyboard only: tab through the home page, open the menu, use the planner with arrows, open and close the lightbox, complete the request.
- [ ] VoiceOver (iOS) on the planner and the chef request: changes are announced.
- [ ] The fork cursor on a Retina Mac (Safari, Chrome, Firefox) and on Windows at 100% and 150% scaling: sharp, tines exactly on the click point (click the edge of a small link), I-beam in the form fields, grip on the notes box.
- [ ] Reduced motion on: no parallax, the home film stays on its poster, content fully visible.
- [ ] One real request for an evening reaches the inbox (and the webhook, if set), and the acknowledgment arrives.
- [ ] Share `/` in a messaging app: the share card renders with Ray's name (and portrait once approved).
- [ ] Hero reviewed by Eric on a real phone and a laptop before its asset is marked approved.
- [ ] `npm run media -- --launch` passes and `docs/FACTS_PENDING.md` is empty before `site.prelaunch` is set to false.
