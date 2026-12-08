# Media reconciliation: Drive ingest of 2026-12-08

This report reconciles the three Drive folders Eric shared for the build against what this repository's media workflow actually holds. Originals stay outside git, in `media-work/originals/`, which is git-ignored. The catalogue lives in `media-work/manifest.json` and is produced by `npm run media:ingest`. Drive sharing settings were never changed.

## Sources

| Folder | Drive id | Collection | Status |
|---|---|---|---|
| Primary master | `1v5KW7g6k8l2MR4k8WT2oCKL2EZkrXg4m` | `primary-master` | 473 files indexed against `Ray_Media_Inventory.json`. The 49 that are needed were retrieved and verified (see below). |
| Paradyse Drop | `1SE5nQcngcbVXyi-VDjX1zD4IZFqWlPvj` | `paradyse-drop` | Retrieved earlier (2026-11-28). Checksums are already in the manifest. |
| Original professional photography | `10jd1wmmIsiCu9L_j-YfddEVOtd2kH3Ot` | none | Owned by Stealth Paradyse Studios: 71 JPEGs, 3.11 GB. Every file is also in Paradyse Drop (`docs/RESOURCES.md`), so nothing new was transferred. |

Every ingest skips macOS metadata (`._*`, `.DS_Store`, `__MACOSX`) and logs it in `media-work/skipped.csv`.

## Primary master: inventory against holdings

The inventory lists 473 files (path, bytes, sha256).

| Folder | Indexed | Retrieved | Not retrieved | Why |
|---|---:|---:|---:|---|
| 01 Original videos | 18 | 16 | 2 | Over the connector's ~10 MB limit (see below). |
| 02 Extracted stills | 274 | 0 | 274 | Frames extracted from the videos above. They can be reproduced exactly. |
| 03 Website frame shortlist | 51 | 0 | 51 | Frames from the same videos. |
| 04 Fire stills | 26 | 0 | 26 | Frames, crops, enlargements and a preview of the same videos. |
| 05 Cropped social | 10 | 10 | 0 | |
| 05d Additional social batches | 43 | 20 | 23 | The 20 original screenshots are held. The 23 not retrieved are their crops, previews and contact sheets. |
| 06 Professional photos, web optimized | 7 | 0 | 7 | WebP re-encodes of Paradyse photographs, whose originals are held. |
| 07 Enhanced clips for review | 3 | 2 | 1 | Over the limit. |
| 08 Logo reference | 1 | 1 | 0 | |
| 09 Hero and approved crops | 3 | 0 | 3 | Two are over the limit. The third is a WebP export of the hero. |
| 09 Preview sheets | 37 | 0 | 37 | Contact sheets. |
| **Total** | **473** | **49** | **424** | |

Integrity:

- All 49 retrieved files match the inventory's sha256 exactly.
- None is damaged: every file decodes, and every video probes with valid video and audio streams.
- Nothing is missing from Drive itself. Every file in the inventory exists there.

### Over the transfer limit (needs link sharing or Remote Control to retrieve)

| File | Size | Note |
|---|---:|---|
| `01_Original_Videos_All_Uploads_18/r490eo.mp4` | 60.6 MB | The interview. Reference only, per the copy deck. |
| `01_Original_Videos_All_Uploads_18/snapgram.io_397843886320.mp4` | 60.6 MB | Identical in size to `r490eo.mp4`. Probably the same file (unverified). |
| `07_Enhanced_Clips_For_Review/Chef_Ray_AQO_Ultra_HD_1440p.mp4` | 23.8 MB | An upscaled derivative, not an original (see below). |
| `09_Hero_And_Approved_Crops/Additional_2026-11-28/Ray_2601491CR_Original_FullRes_Hero.png` | 63.3 MB | The untouched hero original. Needed to verify the cutout's grade before the hero is approved. |
| `09_Hero_And_Approved_Crops/Additional_2026-11-28/Ray_2601492CR_Original_FullRes_Quality.jpg` | 19.2 MB | Full-resolution portrait. |

## Videos held

All the videos are portrait (9:16) H.264 with AAC audio. `media:derive` strips audio from every web derivative.

| File | Size | Duration | Note |
|---|---|---:|---|
| `snapgram.io_as3ddctf5nf1.mp4` | 720×1280 | 35.2 s | **Used:** home › Chef in motion. Trimmed to 0–16 s because guests appear from about 18 s. |
| `snapgram.io_lb6a1eg13jzf.mp4` | 720×1280 | 18.4 s | Deck priority 2. Not yet placed. |
| `snapgram.io_30g5rrnrs5gb.mp4` | 360×640 | 38.4 s | Deck priority 3. Too low-resolution for large display. |
| `snapgram.io_r4wpay8dmp5d.mp4` | 720×1280 | 51.7 s | |
| `snapgram.io_5craqdu9pw1l.mp4` | 720×1280 | 48.6 s | |
| `Video-98425.mp4` and `Video-98425(1).mp4` | 720×1280 | 23.5 s | Exact duplicates. |
| `dmlnc5.mp4`, `f49qn8.mp4` and `snapgram.io_388707137923.mp4` | 720×1280 | 24.4 s | Exact duplicates. |
| `AQN6y2…mp4` and `snapgram.io_zsd97lsjsibc.mp4` | 720×1280 | 19.2 s | Exact duplicates. |
| `AQMr6K…mp4` | 720×1280 | 18.8 s | |
| `qvd64z.mp4` and `snapgram.io_l96t3eb7ddod.mp4` | 360×640 | 30.0 s | Exact duplicates. |
| `snapgram.io_8mm7cdzhqwkz.mp4` | 360×640 | 18.4 s | |
| `Chef_Ray_AQO_Clean_Crop.mp4` | 276×416 | 8.4 s | A crop. |
| `Chef_Ray_AQO_Enhanced_Quality.mp4` | 720×1086 | 8.4 s | Processed: see below. |

Exact and near duplicates across all collections are listed in `media-work/duplicates.csv`. There are 6 exact-duplicate groups and 20 near-duplicate groups. Duplicates are matched by sha256, and near duplicates by a perceptual hash within 6 bits.

## Authenticity flags

- **Processed or upscaled, not originals:** anything named *Enhanced*, *Ultra HD* or *Enlarged_For_Web*. These are not used on the site and must not stand in for the originals. Only permitted edits are allowed (CLAUDE.md), and upscaling is not one of them.
- **Third-party attribution unverified:** the crème brûlée images in 05d trace to the Instagram account `shootingstar_eats`. Do not present them as Ray's work without his confirmation and the owner's permission. They are not used.
- **Instagram downloads:** the `snapgram.io_*` files were saved from Instagram. The clips appear to be Ray's own, but who filmed them and who holds the rights are unconfirmed. Every video asset is therefore registered with `rights: "unknown"`.
- **Guests:** frames that show recognizable guests need a release before launch. That covers part of `as3ddctf5nf1` (excluded by the trim) and the photograph `class-table-121` (flagged in `content/media.ts`).

## Placed from this ingest

| Slot | Asset | Source |
|---|---|---|
| `chef-in-motion` | `film-kitchen-as3dd` | `snapgram.io_as3ddctf5nf1.mp4`, 0–16 s, no audio: MP4 1.6 MB and WebM 1.1 MB. |
| poster | `film-kitchen-as3dd-poster` | A frame at 0.3 s, extracted with ffmpeg into `09_Poster_Frames/`. Its ingest record is the frame itself. |

Both are `approval: "pending"` and `rights: "unknown"`. Like every derivative, they are git-ignored until Eric records a decision in `content/media.ts`.

## To reproduce

```bash
npm run media:ingest -- "media-work/originals/Paradyse Drop=paradyse-drop" "media-work/originals/primary=primary-master" "media-work/originals/upload=upload"
npm run media:derive
```
