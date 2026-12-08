# HOMEPAGE HERO IMAGE: CRITICAL, NOT FINAL

The first image on the site must be an **actual high-quality photo of Ray**, intentionally cropped for both desktop and mobile. The user has said a stronger, high-resolution portrait and additional food photography will arrive later. The existing `W100_Portrait.webp` is only a temporary design reference.

Do NOT fabricate a new Ray photograph, stretch a low-resolution screenshot, crop through his face, retouch him beyond normal color correction, or consider the old hero final.

When the new portrait arrives:
1. Store the unchanged original in `00_NEW_PHOTO_VIDEO_INBOX/YYYY-MM-DD/`.
2. Make a non-destructive crop for desktop (e.g. 16:10 or split-hero portrait placement) and mobile (4:5, optionally 9:16) with eyes/face safely in frame and enough negative space for the text. If the selected composition supports a split layout, prefer that over text over the face.
3. Export optimized `<picture>` variants at appropriate widths in AVIF/WebP plus a JPEG fallback as needed. Preserve a separate cropped TIFF/PNG only if useful; always keep full-res originals.
4. Record original filename, crop rectangle, output versions, visual notes, final approval, photographer credit and rights in `HERO_VERSION_REGISTER.csv`.
5. Replace the hero in a *single media mapping or content config*, so layouts and social previews update together.
6. Test iPhone/Android and desktop, 320–1920px widths, sharpness, contrast and CLS/LCP.
7. Only call the hero "FINAL APPROVED" after the user signs off.

Additional food and chef photos should join the same master and be scored for use across the About, Menu, Experiences, and Gallery sections.