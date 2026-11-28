# Handoff resources: reconciliation (28 November 2026)

What the project's master resources are, which of them this repository's work could actually reach, and what is outdated. "Not found" means not present in the repository, the container, or Google Drive search results. Drive's title search tokenizes file names unpredictably (a search for `2601491CR` missed a file that exists), so a missing document may still be in Drive under a slightly different name or inside a zip. Nothing below was claimed as read unless it was.

## Where the session looked

- The repository and the whole container filesystem.
- Google Drive, through the connector on Eric's account (read-only use; nothing moved, renamed or trashed).
- GitHub: only `Ejsav/ChefRayGennaro` is in scope; `Ejsav/ChefEric` and `Ejsav/Chef` were deliberately not read.
- No computer is attached through Remote Control, so nothing on Eric's Mac was reachable.

## The written handoff

| Resource | Status |
|---|---|
| `Chef_Ray_Gennaro_Master_2026-11-18` | **Not found** |
| `Chef Ray Gennaro - Master Media` | **Not found** (under that name) |
| `Chef_Ray_Gennaro_Claude_Code_Handoff_2026-11-18.zip` | **Not found** |
| `01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md` | **Not found**: blocks the copy rewrite |
| `02_DESIGN_SYSTEM_AND_SECTION_STRUCTURE.md` | **Not found**: blocks the section redesign |
| `01_COPY_THIS_INTO_CLAUDE_CODE_OPUS_HIGH.md` | **Not found** |
| `02_IMPLEMENTATION_ACCEPTANCE_CHECKLIST.md` | **Not found** |
| `FACT_APPROVAL_REGISTER.csv` | **Not found**: `docs/FACTS_PENDING.md` stands in until it arrives |
| `LAUNCH_BLOCKERS.md` | **Not found** |
| `ASSET_PLACEMENT_AND_RIGHTS.md` | **Not found**: `content/media.ts` + `docs/media/RIGHTS_REGISTER.csv` stand in |
| `ALL_FILES_BY_PATH.csv` | **Not found** |
| `WHAT_TO_DO_WHEN_MORE_MEDIA_ARRIVES.md` | **Not found**: `docs/MEDIA.md` covers the workflow |
| `README_HERO_FIRST_VIEW.md` | **Not found** |
| `Chef_Ray_Footage_Review.md` | **Not found** |
| Repository docs `PROJECT.md`, `docs/PROJECT_SUMMARY.md`, `docs/VISUAL_ASSETS.md`, `docs/RAY_INTERVIEW.md` | **Not in this repository**: they belonged to the earlier `Ejsav/Chef` repository, which is out of scope |
| `CLAUDE.md`, `README.md` | Present, but described ChefEric. Rewritten |

**To unblock:** put the handoff zip (or its unzipped folder) somewhere this repository's work can read it: commit the Markdown and CSV files (not the media) to `docs/handoff/` on this branch, or upload them to Drive with their exact names. The copy deck and the fact register matter most.

## Media collections in Google Drive

| Collection | Drive | What is there | Status |
|---|---|---|---|
| **Paradyse Drop** | `1SE5nQcngcbVXyi-VDjX1zD4IZFqWlPvj` (Eric's Drive; uploaded 2026-11-28) | Real JPEGs plus `._*` macOS AppleDouble stubs (4 KB each, no image data). Series seen: `Paradyse - 2601xxCR_Website.jpg` (the professional set, 46–86 MB), `Paradyse - 260145CR…2601493CR-Headshot_Website.jpg` (7.6–19.8 MB), `Paradyse - 2601493CR…2601505CR-ActionShot_Website.jpg` (14–27 MB), `Chef Ray Cooking Class 1–33.jpg`, `StealthParadyse_ Chef Ray x Abdou Toure 1–9.jpg`, `… x Olivia Oil 1–3.jpg`, `… x MORE Pasta 2/3/5.jpg` | **Listed, not downloaded.** The connector refuses files over 10 MB; every original seen except one is larger. The historical figures (≈514 files, 12.28 GB, 289 photographs, 225 metadata files) were **not** re-counted: an exact count needs the ingest run on the files themselves |
| **Jokl x Chef Ray x Paradyse** | `10jd1wmmIsiCu9L_j-YfddEVOtd2kH3Ot` (owned by Stealth Paradyse Studios, shared 2026-11-02) | `Paradyse - 2601xxCR_Website.jpg`, 20–86 MB each (e.g. 260100CR, 260125CR–260143CR) | **Listed, not downloaded** (same limit). Likely the source of the "71 professional photographs"; several appear duplicated in Paradyse Drop with identical sizes |
| **Chef Site Images** | `1_p__sXDQVtfOD_mIScKjpbHyBXUoIxql` (2026-10-17) | 41 AI-generated PNGs (`candlelit_…`, `golden_hour_…`, `a_cinematic_warm_…`) and one `gemini_generated_video_….mp4` | **Rejected for this site:** generated imagery, not authentic photography of Ray |

### Hero candidates located

| Candidate | File | Size | Drive id |
|---|---|---|---|
| 2601491CR | `Paradyse - 2601491CR-Headshot_Website.jpg` | 17.9 MB | `1B8mQ7Be7bd1ZMGZuW7rOMxlInQ25-AvM` |
| 2601492CR | `Paradyse - 2601492CR-Headshot_Website.jpg` | 17.9 MB | `1PS9st3ofHOTRMIZIRe_esInFh8UebkHK` |
| 260146CR | `Paradyse - 260146CR-Headshot_Website.jpg` | 19.8 MB | `1sq6ey2FHmHzzUxQIL7vD7Wnf1oCn-vDY` |

All three are registered in `content/media.ts` as pending candidates. They have not been seen, so no ranking or art-direction judgement has been made about them.

### Not found anywhere reachable

- The 18 original video files: the only video in Drive is the AI-generated Gemini clip.
- The 274 extracted frames, the 51 shortlisted website frames, contact sheets and optimised derivatives.
- The named derivatives `Ray_2601491CR_Original_FullRes_Hero.png`, `…_Original_Hero_Web.webp`, `…_Hero_Transparent_Lighting.png/.webp`, `Ray_2601492CR_Original_FullRes_Quality.jpg`.
- Original social-media screenshots, edited social photographs, enhanced video treatments, logo references.

## Outdated or conflicting instructions

| Instruction | Where | Status |
|---|---|---|
| "This repository is the ChefEric template; never bring the client's name here" and a guard failing on "Gennaro"/"Ray" | inherited `CLAUDE.md`, `scripts/guard.mjs` | **Inverted.** This repository is now Ray's; the guard keeps ChefEric out instead |
| Vercel project `eric-jokl`, domain `chef.ericjokl.com` | inherited README, OPERATIONS | **Not this repository's.** Ray's Vercel project and domain are still to be decided (no deployment configuration exists here) |
| Historical repository `Ejsav/Chef`, branch `claude/dreamy-cerf-62w2id` | the master handoff | **Historical.** Its repository identifiers, implementation state and asset availability do not apply here |
| Transparent "lighting" hero derivative | handoff file names | **Needs review** against the rules: background removal is permitted; any relighting must be restrained and recorded in `edits`, and nothing about Ray's appearance may be reconstructed |
| Copy, facts, design system | handoff | **Unverified** until the documents are supplied |
