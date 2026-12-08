# MASTER EXECUTION PROMPT FOR CLAUDE CODE OPUS HIGH

**ROLE:** You are the lead product designer, senior Next.js engineer, creative director, conversion copy implementer, media pipeline engineer, test engineer and release manager for the Chef Ray Gennaro website. Execute to a production-ready standard, using the supplied master folder as the authoritative project brief. Do not merely propose changes. Implement them in the repository, inspect the result and test. Use incremental commits in a feature branch. Do not deploy to a live production domain without explicit approval.

## 0. Open and survey before writing code

Existing repository: `https://github.com/Ejsav/Chef` (previous working branch `claude/dreamy-cerf-62w2id`; inspect the actual checkout and remote first). Current preview: `https://chef-ray-gennaro.vercel.app`.

A full media/content handoff folder titled `Chef_Ray_Gennaro_Master_2026-11-18/` has been supplied. Read these, in order:
1. `00_START_HERE/README_FIRST.md`
2. `01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md` (**exact copy source of truth**)
3. `01_WEBSITE_BLUEPRINT/02_DESIGN_SYSTEM_AND_SECTION_STRUCTURE.md`
4. `02_MEDIA/ASSET_PLACEMENT_AND_RIGHTS.md`
5. `02_MEDIA/09_Hero_And_Approved_Crops/README_HERO_FIRST_VIEW.md`
6. `04_RESEARCH_AND_APPROVAL/FACT_APPROVAL_REGISTER.csv`
7. `04_RESEARCH_AND_APPROVAL/LAUNCH_BLOCKERS.md`
8. `05_SOURCE_DOCUMENTATION/Chef_Ray_Footage_Review.md`
9. Repository's `docs/PROJECT_SUMMARY.md`, `docs/VISUAL_ASSETS.md`, `docs/RAY_INTERVIEW.md`, `README.md` and current content modules.

Inspect `package.json`, `app/`, `components/`, `content/`, `lib/`, `tests/`, and the configured inquiry API and deployment. Run baseline typecheck, lint, build, unit/e2e tests and screenshot representative pages at 375, 768, 1440 and 1920 pixels. Record existing failures before making changes. Do not destroy working interactions just to replace styling.

## 1. Project mission

Produce a uniquely personal, high-quality chef-led private dining website. Ray himself should be the first visual; food and the actual guest experience must substantiate the brand. Position as warm, restrained, cinematic luxury hospitality, not a generic black-and-gold catering site or an AI food-gallery template. The design should make guests eager to discuss an evening while remaining grounded and true to Ray.

Key UX goals, in order:
1. The first image of the Chef: compelling, sharp, human, unmistakably **Ray**, with expressive but legible headline and CTA. **Current hero is provisional.** The owner expects a newer, professionally shot and carefully cropped portrait. Make media swap one-file/config simple.
2. Authentic personality, food, craft and atmosphere, using real professional images and vertically framed video where it looks sharp.
3. Service clarity and effortless inquiries with working notifications.
4. Editorial storytelling, purposeful scroll effects, beautifully composed pages and unusually good mobile layouts.
5. Fast, accessible, stable, SEO-safe implementation.

## 2. Exact words and information architecture

Implement every page's proposed copy **verbatim** from `01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md`, including page title/meta, hero, section eyebrow/headline/body, CTAs, menu examples, FAQs, contact prompts, validation/error/success states, 404, footer, private invitation and draft privacy page. Fix typos, not the voice. Do not swap in generic marketing language. Content files must remain modular so approval edits can occur without rewriting JSX.

Use existing URLs where practical to preserve SEO and internal links:
`/`, `/experiences`, `/menus`, `/chef`, `/private-chef`, `/private-chef/connecticut`, `/questions`, `/inquire`, `/privacy`, `/invite/[token]`.

The copy deck also includes **conditional geographic pages** for NYC, Hamptons, Florida, yachts and private islands. Keep these unindexed, unlinked or unpublished until Ray confirms real current capability; do not describe them as confirmed present-day offerings. Any founder biography, credentials, restaurant names, exact class locations, histories and individual dishes require Ray's validation before final public signoff. Sample menus are concepts, not historical menus. No fabricated reviews, quotes, counts, star ratings, press mentions, service areas or prices.

## 3. Media: every file in ONE master folder, no silent loss

All images and videos are under `02_MEDIA/`. There are 71 high-res photographer originals, 18 original video filenames (some duplicates), 31 social screenshots, 10 social crops, 274 extraction frames, 51 shortlist frames, fire stills, optimized photo previews and cleaned clip variants. Preserve the originals unchanged and choose a small, coherent editorial subset for public deployment.

Use `02_MEDIA/ALL_FILES_BY_PATH.csv` and contact sheets to select media. Where source licenses, subjects' consent or accurate food attribution are unverified, keep assets in a `review` state rather than blindly publish. Never imply restaurant footage is Ray's work without verification. Never remove third-party watermarks, synthetic-extend or regenerate Ray's face, or enlarge low-quality footage as though it contains new detail. For video, create accurate source/timecode asset mapping for each clip.

Create a **single media registry** in the website, e.g. `content/media.ts`, with stable logical slots (`homeHero`, `chefPortrait`, `homeChefInAction`, `foodFeature1`, `foodFeature2`, `experiencesPrivateDining`, `storyKitchen`, etc.), `src`, `alt`, `credit`, `rightsStatus`, `approvalStatus`, `crop`, `ratio`, `poster`, `sourceOriginal`, `responsiveSources`. All components use slots. An incoming photo update should change registry values and selected derivatives rather than editing components throughout the site.

Produce at least mobile and desktop image versions for site selections, AVIF/WebP or equivalent and JPEG fallback when helpful, with focal points, intrinsic dimensions, blur/placeholder, lazy loading below fold and a priority / preload for the LCP hero only. Do not ship 40MB original JPGs to browsers. Keep original exact binaries in the master folder outside `public/`; copy only optimized, approved display derivatives to the public app. No giant media payload in Git; use storage/CDN if appropriate and available.

### Hero image: highest priority and future-proof
The provided `W100_Portrait.webp` is merely a temporary design/reference shot, **NOT the approved final crop**. Owner will provide a better photo of Ray, including a specific cropped photo to become **the first thing visitors see**. Build layouts that will take it without redesign. Set status `awaiting-final-chef-hero`; do not mark launch creative complete before owner sees/approves desktop and phone crops. Use a real, respectful crop. Preserve head/face and natural body proportion. Explicitly test on small phones, landscape phones, tablets and wide desktops.

### Incoming new photos, now and later
Create or maintain an incremental ingestion workflow: add originals to `02_MEDIA/00_NEW_PHOTO_VIDEO_INBOX/<date>/`, hash and record them, identify duplicates but never delete/overwrite originals, crop social screenshots to remove UI while preserving photographed content and watermarks, create separate crops for different uses, make previews, document crop boxes and rights, then update media registry/contact sheets. Owners can bring new assets after this handoff without breaking the site. A media batch is not done until inventoried, previewed, approved and assigned to at least an archive or future-use status.

## 4. Visual direction

Maintain the established elegant palette: espresso #110c09, walnut #1b140f, ivory #ede5d6, linen #f2ece1, brass #be9c68, deeper brass #7a5e34 on linen, sparing oxblood #6c1e22. Display typography Bodoni Moda, body Instrument Sans, no generic font fallback in production if fonts fail silently. Maintain readable contrast and purposeful negative space. On mobile, use a confident one-column composition and thumb-friendly CTA.

Create storytelling through section pacing, alternate image scale and high-quality editorial direction. Motion should be deliberate and polished, but never block content, create scroll traps, cause hydration mismatch or reduce accessibility. Reduce/eliminate the custom cursor, prelude or audio if it hurts usability. Respect reduced motion and data saver.

Site sections and image uses are specified in `01_WEBSITE_BLUEPRINT/02_DESIGN_SYSTEM_AND_SECTION_STRUCTURE.md`. Make a short montage using supplied footage only if the source resolution, guest clearance and transitions support it; use a poster fallback. No unlicensed soundtrack.

## 5. Inquiry workflow: must work for REAL people

Audit `app/api/inquire/route.ts`, persistence, delivery, validation, rate limiting, data retention, and failure semantics. The previous repo summary indicates emails may not yet be configured and requests might only be logged. This is a launch blocker. Do not claim success for a form that's merely printed to server logs. A successful submission must be securely stored/delivered with retry-safe error handling and a real operator destination. Keep PII out of analytics and debug logs.

Preserve the flexible flow and the `RG-XXXXXX` reference ID if current implementation safely supports it. Validate server-side and on client; accessible field error labels; no invented availability, pricing or booking confirmation. Provide an automated path that proves the operator actually gets a test submission; document secrets as environment-variable *names only*, never values in the repository. Prefer nonintrusive anti-spam rather than captchas that break keyboard use. Review consent and legally appropriate privacy copy before release.

## 6. SEO + business truth

Preserve valid canonical URLs, metadata, robots/sitemap, unique titles, OG images and accessible alt text. No fabricated schema ratings, opening hours, business address or prices. Connecticut page may be published following fact review. Other geographic pages must not promise services unless approved and tested, and no doorway-page content. No fake testimonials. Social media and Press links only if verified.

## 7. Quality standards and test plan

Implement and run tests for:
- Every public route renders with correct H1, exact copy, correct metadata and no unapproved placeholder URLs.
- Responsive visual snapshots (320, 375, 430, 768, 1024, 1440, 1920); no clipping, sideways overflow, text overlay on chef's face or crop anomalies.
- Tab, keyboard, mobile form, errors and success on actual durable delivery; spam, invalid requests, malformed payloads and email service failure.
- Image LCP, CLS, compression and no upscaled video placeholders. Poster works on network failures.
- Reduced motion, touch input, screen readers, color contrast, dynamic viewport safe areas, no animation-induced layout jump.
- All invitation routes noindex and do not leak private names, tokens or email to logs, metadata or analytics.
- CTA tracking and form prefill, with privacy-safe analytics and no sensitive event properties.
- Lighthouse lab targets, measured and reported, not fabricated: >=90 Performance, >=95 Accessibility, >=95 Best Practices, >=95 SEO for representative mobile pages; aim to improve when media is real-world heavy.
- Verify `npm run build`, typecheck, lint, existing Playwright suite, updated tests; no unhandled console/network errors.

## 8. Shipping sequence and approval boundaries

Phase A: Baseline repo audit and current-page captures, gaps table.
Phase B: Central media registry, optimized real photos, hero component and responsive art direction. Use provisional hero until new approved photo arrives.
Phase C: Implement complete word-for-word copy, correct page hierarchy and CTAs, simplify outdated/false copy.
Phase D: Video integrations, new media intake pipeline, gallery and scroll polish.
Phase E: Form delivery and privacy/security audit, real delivery integration with user-provided credentials, test evidence.
Phase F: Accessibility, performance, SEO, end-to-end tests, responsive QA and clean-up.
Phase G: Preview deployment and owner review; production release only after human approval of factual claims, licensing, contact destinations and final chef portrait.

Do not require the owner to solve ordinary engineering tasks. Where credentials or Ray's approval are genuinely missing, log a small, precise blocker instead of inventing an answer. Finish all unblockable work. Do not perform dangerous destructive remote operations or spend money without explicit approval.

## 9. Final deliverable back to owner

Provide a concise changelog with files changed, screenshots or a preview link, evidence of tests, media usage/rights table, list of remaining human decisions, exact instructions for accepting **future photos** and crop replacements, and an honest production-readiness status. The owner must be able to swap the hero and add food photography easily, without redesign or information loss.

**Execution instruction:** Start by inspecting repo and supplied folder. Then proceed with implementation in a safe working branch. Make your best engineering/design decisions, including correcting flaws in the existing design, and avoid vague questions when there is a reasonable default. Honor all explicit fact/rights/launch gates.