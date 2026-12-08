# Future-proof media workflow

This is **one master folder**. ALL project photographs, videos, frames, edits, crops, source notes and the Claude Code handoff live under it. Every new upload must be added, never substituted for or silently overwrite a previous asset.

## For the next screenshots submitted in chat
1. Save each original screenshot to `02_MEDIA/00_NEW_PHOTO_VIDEO_INBOX/<date>/`.
2. Crop out app UI/account headers/black bars/irrelevant footer text with minimal content loss; do not alter the image itself. Preserve watermark/credit and original resolution.
3. Save crop under `02_MEDIA/05_Cropped_Social_10/` or a new `05_Cropped_Social_<date>` folder; sidecar record `original_sha256`, crop rectangle, output dimension and description.
4. Compare duplicate photographs and mark relationships; keep both originals. Ask for source rights and visible-person permission.
5. Rebuild master inventory; update contact sheets and website placements.

## For the future high-quality photo shoot
1. Treat the new full-resolution Ray portrait as the highest-priority asset for the **very first website image**. Current hero is NOT final.
2. Crop manually for desktop and mobile rather than forcing one crop to work everywhere. Use the actual photo of Ray, avoid generative reconstruction.
3. Prepare modern responsive media (AVIF/WebP/JPEG), with stable dimensions, alt text, LCP preload and fallbacks.
4. Add food photography as authentic gallery/menu/expertise material. Do not attribute unrelated dishes to Ray.
5. Get explicit final approval for portrait crop, likeness, photographer license and publish rights.

## Claude Code handoff
The source of truth for copy is `01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md`; image selection and version status is in `02_MEDIA`, and the prompt is `03_CLAUDE_CODE_HANDOFF/01_COPY_THIS_INTO_CLAUDE_CODE_OPUS_HIGH.md`. Keep all paths relative so the site can be updated when another photo batch arrives.