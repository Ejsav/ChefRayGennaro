# Media: from originals to the page

Photography and film are the heart of this site, and Ray is a real person, so every frame is authentic and every frame is traceable from the page back to the original file.

```
originals (outside git, untouched)
   │  npm run media:ingest      catalogue: checksums, sizes, duplicates, damage, contact sheets
   ▼
media-work/  (git-ignored)      manifest.json/.csv, duplicates.csv, skipped.csv, sheets/
docs/media/RIGHTS_REGISTER.csv  one row per unique photograph: credit, rights, approval (committed)
   │  choose: register an asset in content/media.ts (source, alt, crop, focal, credit, rights)
   │  npm run media:derive      crop, orient, sRGB, strip metadata, ≤2400 px master
   ▼
public/media/<id>.<hash>.jpg    production derivative (git-ignored until its rights are cleared)
content/media.generated.json    its file, size and source checksum (written by derive)
   │  next/image                responsive AVIF/WebP at every width, lazy below the fold
   ▼
the page                        slots in content/media.ts → lib/media.ts → components
```

## The rules

- **Authentic only.** Permitted: precise background removal, restrained light correction, cropping, ordinary optimisation. Each edit applied to an original is recorded in the asset's `edits`. Never generate, extend, in-paint or alter Ray's face, body, clothing, hands, food, or the composition. AI-generated images (such as Drive's "Chef Site Images") are not used.
- **Originals never enter git** and are never modified.
- **This repository is public.** A committed photograph is a published one, so derivatives in `public/media/` are git-ignored by default and are added with `git add -f` only once the asset's `rights` is `owned` or `licensed`. `npm run guard` (and CI) fails on any committed photograph without cleared rights, unless Eric's decision to publish it first is recorded in the asset's `publishBeforeLicence` (as for `ray-hero`, 2026-11-30).
- **File names carry a content hash** (`ray-hero-desktop.f4e2473a.jpg`): a re-derived image always gets a new URL, so no browser, `next/image` or CDN cache can serve the old one. `media:derive` removes the asset's earlier versions.
- **Rights and approval gate publication.** An asset may render on the live site only with `approval: "approved"` and `rights: "owned"` or `"licensed"`. Before launch (`site.prelaunch`), pending assets render so compositions can be judged on the real page. Rejected assets and refused rights never render.
- **The hero is approved by Eric only after reviewing the rendered desktop and phone compositions** (`npm run media:shots`).

## Getting the originals in

The originals mostly cannot come through the Google Drive connector: it refuses any file over 10 MB, and 286 of the 289 photographs in Paradyse Drop are larger (the three that are smaller have been catalogued). Use one of these instead:

1. **Run the ingest on your Mac** (fastest; nothing uploaded anywhere). Download the Drive folders "Paradyse Drop" and "Jokl x Chef Ray x Paradyse" with Google Drive for desktop or a browser zip, keep the folder names, then from this repository:

   ```bash
   npm ci
   ```

   ```bash
   npm run media:ingest -- "$HOME/Ray/Paradyse Drop=paradyse-drop" "$HOME/Ray/Jokl x Chef Ray x Paradyse=paradyse-shared"
   ```

   Commit `docs/media/RIGHTS_REGISTER.csv` and share the contact sheets in `media-work/sheets/` for selection.

2. **Connect your Mac to a Claude Code session** with Remote Control (Claude desktop app → Settings → Claude Code → Remote Control, share the folder holding the media), so the session can run the ingest and derive on the files directly.

3. **Upload small copies instead of the originals.** The connector only needs files under 10 MB, and the site never needs more than about 3000 px. On a Mac with this repository:

   ```bash
   npm run media:shrink -- "$HOME/Ray/Paradyse Drop" "$HOME/Desktop/Ray web" --skip Nash
   ```

   It writes upright, metadata-free copies with the original file names (long edge 3000 px, each under 9.5 MB, typically 0.2–2 MB), skips macOS `._` files and, with `--skip Nash`, the music shoot. Upload the output folder to Drive and say where it is. The originals stay where they are; keep them for any re-cut at full resolution.

Expected folder layout (any depth is fine; `._*`, `.DS_Store` and `__MACOSX` are skipped automatically):

```
Ray/
  Paradyse Drop/                    → collection "paradyse-drop"
  Jokl x Chef Ray x Paradyse/       → collection "paradyse-shared"
  Video/                            → collection "video" (the 18 originals)
```

## Commands

| Command | Does |
|---|---|
| `npm run media:ingest -- "<dir>=<collection>" …` | Catalogue originals: sha256, format, size, upright width/height, orientation, EXIF orientation, alpha, perceptual hash; video duration, codec, fps, audio; damaged and unsupported files; exact and near (resized) duplicates across all collections; labelled contact sheets (48 frames a page); the rights register (decisions already recorded are never overwritten) |
| `npm run media:derive [-- <asset-id> …]` | Write production derivatives for registered assets from the manifest: EXIF orientation, crop, sRGB, metadata stripped (GPS and camera serials never ship), long edge ≤ 2400 px, JPEG (photos) or PNG (cutouts); films to silent H.264 MP4 and VP9 WebM ≤ 1920 px. Refuses an original whose checksum no longer matches the registry |
| `npm run media [-- --launch]` | Status of every slot; with `--launch`, fails if launch would show an unapproved asset or leave a priority-1 slot empty |
| `npm run media:registry` | Write `docs/media/REGISTRY.md`: every registered asset with its original, audit code, shoot, placement, justification, quality check, crop, focal point, alt text, authenticity, rights and approval |
| `npm run media:shots [-- /path …]` | Screenshots of the running site at phone, tablet and desktop (2×) into `media-work/shots/`, for reviewing compositions |

## Art direction

Every placement and every refusal is recorded. `docs/media/REGISTRY.md` (generated) lists what is placed and why; `docs/media/REJECTIONS.md` lists every frame of the Paradyse Drop that is **not** used and the reason (watermarked proofs, identifiable guests, implied endorsements, unestablished authorship, soft focus, off-palette grades, weaker duplicates). Read both before placing a photograph; never reintroduce a rejected frame without resolving its reason. A slot may name a `fallback` asset, shown whole when the slot's own asset has no derivative in that build.

## Registering an asset

In `content/media.ts`, add an entry to `assets` and point a slot at it:

```ts
{
  id: "ray-hero-desktop",
  kind: "image",
  source: { collection: "paradyse-drop", filename: "Paradyse - 2601491CR-Headshot_Website.jpg", sha256: "…from the manifest…" },
  alt: "Chef Ray Gennaro in his whites, arms folded, in a dark kitchen.",
  focal: { x: 62, y: 28 },                                   // percent of the derivative
  crop: { x: 0.08, y: 0.04, width: 0.9, height: 0.6 },      // fractions of the upright original
  credit: "Stealth Paradyse Studios",                        // CONFIRM
  rights: "unknown",
  approval: "pending",
  intended: "Home hero, desktop",
}
```

Then `npm run media:derive -- ray-hero-desktop`, build, and look at it with `npm run media:shots`. The derivative stays out of git until its rights are cleared; to see it on a preview deployment before then, review the screenshots instead.

### The hero

Art-direction pass of 2026-12-08: the hero is now the photograph itself, 2601491CR (`ray-hero-1491`, whole frame, `treatment: "panel"`), with a separate phone composition (`ray-hero-1491-mobile`: head, chest and the embroidered name). The panel runs from the header to the hero's rule, as wide as its 2:3 shape allows; the edges are feathered by mask, the subject is never masked or filtered. Eric's earlier cutout (`ray-hero`) stays as the slot's `fallback`: it is shown only in builds where the photograph's derivative does not exist (Vercel previews, until the photograph is licensed or Eric records a `publishBeforeLicence` decision for it). 260145CR stays registered as the alternative (`ray-headshot-145-*`). Approval and rights are still pending; the hero is not approved until Eric has reviewed the rendered compositions.

- Two assets from the same original (or two originals): `ray-hero-desktop` and `ray-hero-mobile`, each with its own deliberate `crop` and `focal`. Never rely on automatic centre-cropping.
- Desktop full-bleed: keep Ray right of centre; the name sits on the left third over a dark scrim.
- Phone: the photograph fills the top of the screen and fades to dark; the name sits below his face. Crop so his head and shoulders sit in the top half.
- `treatment: "cutout"` (transparent PNG, background removed precisely) stands Ray beside the name instead of behind it.
- `treatment: "panel"` is for a photograph shot on a dark ground (such as the studio headshots): it stands beside the name like a cutout, and only the frame's edges are feathered into the page. The subject is never masked, and no filter is applied.
- Both breakpoints are preloaded in `<head>` with media queries, so each device fetches only its own composition.

### Films

Register a video asset with `video: { poster: "<image asset id>", trim: { start, duration } }`. The poster is a frame from the same clip (export it from the contact sheet's frame or with ffmpeg) and is what phones, slow connections and reduced-motion visitors always see; the film itself loads only on tablet-width-and-up, full-capability devices, and the poster stays if it fails.

## Credits and rights

The professional set is delivered by Stealth Paradyse Studios (file prefixes `Paradyse -` and `StealthParadyse_`; the shared folder is theirs). Until a written licence for website use is confirmed, every asset stays `rights: "unknown"` and the site stays pre-launch. Record the licence (who, what, where, how long) in `rightsNote` and in the rights register.
