# Update and crop workflow for all future media

**Single master folder:** `Chef_Ray_Gennaro_Master_2026-11-18/`. This folder is deliberately append-only for source media. All sources and derivatives are in `02_MEDIA/`, never scattered in the code repository. A copy of the same structure is stored in the ChatGPT Library, under `Chef Ray Gennaro - Master Media`.

**1. Ingest:** Put every new uploaded image/video in `02_MEDIA/00_NEW_PHOTO_VIDEO_INBOX/YYYY-MM-DD/` without changing the file or name. Add a note if you know who shot it or where it came from.

**2. Crop:** For screenshots, make separate crops that preserve visible dish/chef and remove only app chrome. Run `crop_photo_nondestructive.py` with human-selected coordinates, or make the crop in a visual editor and save a source sidecar. Do not crop out existing photo credits/watermarks. Never overwrite the source.

**3. Select:** Assign a media slot and status in the app media registry, mark photographer rights, guest consent, dishes actually by Ray, and approval. An unapproved image stays archived and can be revisited later.

**4. Hero:** Highest-priority future replacement. New strong portrait of Ray must be cropped independently for desktop/mobile, plus lightweight browser variants. The current first-image candidate is provisional, not final. The new hero must be approved before production launch.

**5. Verify:** Run `python 06_MEDIA_TOOLS/update_media_index.py`; inspect changes; update contact sheet and Claude Code media mapping. Do not add large full-resolution originals to the app's publicly served assets folder.

**6. Preserve:** Keep the original high-res photographers' images, original videos and original screenshots indefinitely unless the owner explicitly requests removal. Deduplicate storage with hashes if useful, but keep a complete record of all filenames and each individual source.