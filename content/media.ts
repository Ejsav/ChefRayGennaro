// The media registry: every photograph and film on the site, and every place
// on the page that shows one. Components never hard-code an image path; they
// ask lib/media.ts for a slot, and lib/media.ts answers from here.
//
//   assets  what we have: one entry per production derivative, with its
//           original source, size, alt text, focal point, crop, credit,
//           rights and approval.
//   slots   where it goes: one entry per placement on the site, pointing at
//           an asset (and, for art-directed slots, a separate phone asset).
//
// Rules (CLAUDE.md):
//   · Authentic photography only. Permitted edits are precise background
//     removal, restrained light correction, cropping and optimisation, and
//     each one is recorded in `edits`. Nothing generated, extended or altered.
//   · Originals stay outside the repository. `npm run media:ingest` catalogues
//     them; `npm run media:derive` writes the derivative named in `file` to
//     public/media/, applying `crop`.
//   · Before launch (site.prelaunch) assets that are not yet approved still
//     render, so compositions can be reviewed on the real page. After launch
//     an asset renders only with approval "approved" and rights "owned" or
//     "licensed". A rejected asset never renders.
//   · The hero is never set to "approved" until Eric has reviewed the rendered
//     desktop and phone compositions.

export type Collection =
  | "paradyse-drop" // Drive: "Paradyse Drop" (Eric's Drive, uploaded 2026-11-28)
  | "paradyse-shared" // Drive: the shared professional set from Stealth Paradyse Studios (docs/RESOURCES.md)
  | "primary-master" // Drive: the primary master folder (Eric's Drive, retrieved 2026-12-08; docs/media/RECONCILIATION.md)
  | "video-frames" // stills extracted from Ray's own video
  | "upload" // supplied directly by Eric (in conversation or by hand)
  | "research-screens" // Drive: crops of screenshots of Ray's Instagram posts, with registries and evidence notes (Eric's Drive, 2026-12-08; docs/media/RESEARCH_COLLECTION.md)
  | "other";

export type Rights =
  | "unknown" // not yet established
  | "requested" // permission asked for, not yet granted
  | "licensed" // written permission for use on this site
  | "owned" // Ray owns the copyright outright
  | "refused";

export type Approval = "pending" | "approved" | "rejected";

export type MediaAsset = {
  /** Stable logical id. Never reuse an id for a different photograph. */
  id: string;
  kind: "image" | "video";
  source: {
    collection: Collection;
    /** the original file name, exactly as delivered */
    filename: string;
    /** path inside the collection, when it is not at the top level */
    path?: string;
    driveId?: string;
    /** content checksum of the original, from the ingest manifest */
    sha256?: string;
  };
  /** The production derivative in public/media/, once `media:derive` has written it. */
  file?: string;
  /** Intrinsic size of the derivative. */
  width?: number;
  height?: number;
  alt: string;
  /** Where the subject sits, in percent of the frame: drives object-position. */
  focal: { x: number; y: number };
  /** Region of the original kept by `media:derive`, as fractions (0–1) of its width and height. */
  crop?: { x: number; y: number; width: number; height: number };
  /** How the hero shows it: "photo" full-bleed behind the name; "cutout" a
   *  transparent figure beside it; "panel" a photograph on a dark ground,
   *  standing beside the name with its edges feathered into the page. */
  treatment?: "photo" | "cutout" | "panel";
  /** the photograph carries its own lettering (an archival print): no caption is laid over it */
  uncaptioned?: true;
  /** every permitted edit applied to the original, in order */
  edits?: string[];
  credit?: string;
  rights: Rights;
  rightsNote?: string;
  /** Eric's recorded decision to commit this derivative to the public
   *  repository before its licence is confirmed: who, when and why. The
   *  rights stay as they are; this only lets the guard accept the file. */
  publishBeforeLicence?: string;
  approval: Approval;
  /** who approved and when, e.g. "Eric, 2026-12-02" */
  approvedBy?: string;
  /** what the asset is for, in words */
  intended: string;
  /** the art-direction record: audit code (P001–P217, docs/media/REJECTIONS.md),
   *  original size, the shoot it comes from, the quality check, and why it
   *  earned its placement */
  review?: { code: string; original: string; event: string; quality: string; why: string };
  /** films only: `poster` is the id of an image asset (a frame from the same clip) */
  video?: { poster: string; trim?: { start: number; duration: number }; durationSeconds?: number; webm?: string; mp4?: string };
};

export type MediaSlot = {
  id: string;
  kind: "image" | "film";
  where: string;
  ratio: string;
  /** 1 = launch-critical */
  priority: 1 | 2 | 3;
  brief: string;
  /** the asset shown here */
  asset?: string;
  /** art direction: a separately cropped asset for phones (below 768px) */
  mobile?: string;
  /** shown instead when `asset` has no derivative in this build (e.g. a
   *  Vercel preview, where only derivatives committed under a recorded
   *  decision exist) */
  fallback?: string;
};

// ── Assets ────────────────────────────────────────────────────────────────
// Credit and rights are unconfirmed for every asset: the files are prefixed
// "Paradyse" / "StealthParadyse", a watermark on one frame reads
// "(c) Stealth Paradyse", and the shared folder is owned by Stealth Paradyse
// Studios. This repository is public, so derivatives stay out of git until a
// licence is recorded (scripts/guard.mjs enforces it).
const headshot145 = {
  collection: "paradyse-drop",
  filename: "Paradyse - 260145CR-Headshot_Website.jpg",
  driveId: "1EStKBS3AsPtoPJy9qsTVdrPA5Zi_Zb0V",
  sha256: "cc24d07aa155987b427d719c0c02a5e93d200e3b47701ccacf019ab186760505",
} as const;
const headshotAlt =
  "Chef Ray Gennaro in a black cap and black chef's jacket embroidered with his name, smiling slightly toward the camera against a dark background.";

const cutout1491 = {
  collection: "upload",
  filename: "Ray_2601491CR_Hero_Transparent_Lighting.png",
  sha256: "5f4175b3a51fb72a665e0bd204b53fd7144dff9dd32646459e53f950c7f7a8b2",
} as const;
const cutoutAlt =
  "Chef Ray Gennaro in his black chef's jacket, embroidered with his name, looking into the camera and holding a finished plate topped with fresh cheese and basil."; // PENDING: name the dish once Ray confirms it
// The cutout was made in an earlier workflow from 2601491CR: background
// removed, warm grade, downscaled to 1365×2048. It looks authentic (face,
// embroidery, arms and dish show no generative artifacts), but its grade has
// not been checked against the untouched original, which is 17.9 MB and could
// not be downloaded here. Check before approval, and re-derive from the
// original at full resolution if possible.
const cutoutEdits = ["background removed (earlier workflow)", "warm grade (earlier workflow; to verify against the original)", "downscaled to 1365×2048 (earlier workflow)"];

/** Eric's directive of 2026-12-08 (docs/EXECUTIVE.md, "Media authorization"):
 *  the record behind every asset published under it. */
const AUTHORIZED = "Eric, technical lead and creative director, 2026-12-08: has full permission to use Chef Ray Gennaro's supplied photographs on his website. Recorded as owner-supplied publication permission (directive of 2026-12-08, section 02). It covers showing the photograph, not any historical claim attached to it.";

/** Research-collection crops (see the note in `assets`): one shape for all. */
/** Eric's homepage directive of 2026-12-08, section 04: the full authorization.
 *  It extends AUTHORIZED to every visual intentionally supplied for Ray's site:
 *  the whole Paradyse Drop (watermarked exports included), clean and original
 *  photography, Instagram photographs, frames with recognizable guests, event,
 *  class, historical and family-restaurant photographs, community photographs,
 *  newspaper imagery, promotional material, collages, branded ingredients and
 *  supplied video footage. Watermarks and credits are kept. Music is not
 *  covered: every film is published silent. Generated imagery may never stand
 *  in for Ray's real work. Permission is not suitability: each placement is
 *  still chosen on its merits. */
const FULL_AUTHORIZATION = "Eric, creative director, 2026-12-08 (homepage directive, section 04): full permission and authority to use the photography and visual materials supplied for Chef Ray Gennaro's website, including watermarked photographer exports, newspaper imagery, frames with recognizable guests and supplied video footage. Watermarks and credits are kept; music is excluded.";

function screens(rows: [id: string, filename: string, sha256: string, alt: string, focal: { x: number; y: number }, intended: string, quality: string][]): MediaAsset[] {
  return rows.map(([id, filename, sha256, alt, focal, intended, quality]) => ({
    id, kind: "image", source: { collection: "research-screens", filename, sha256 }, alt, focal,
    credit: "Chef Ray Gennaro (posted on @chefraygennaro)",
    rights: "licensed",
    rightsNote: AUTHORIZED,
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended,
    review: { code: filename.slice(0, 10), original: "screenshot crop, about 700 px", event: "Instagram post", quality, why: intended },
  }));
}

export const assets: MediaAsset[] = [
  // Hero, chosen by Eric (2026-11-28): 2601491CR as the transparent cutout he
  // supplied. Ray with a finished dish: identity and work at once. His whole
  // figure, exactly as photographed (the frame ends at his waist, with the
  // plate), on every screen: no art-directed crop. The crop below trims only
  // the empty transparent margin (68 px right, 58 px foot) so he sits flush.
  {
    id: "ray-hero",
    kind: "image",
    source: cutout1491,
    alt: cutoutAlt,
    treatment: "cutout",
    publishBeforeLicence:
      "Eric, 2026-11-30: commit to the public repository so the Vercel deployments show the hero, accepting the risk until Stealth Paradyse Studios confirms the website licence.",
    crop: { x: 0, y: 0, width: 1297 / 1365, height: 1990 / 2048 },
    focal: { x: 50, y: 100 },
    edits: cutoutEdits,
    credit: "Stealth Paradyse Studios", // CONFIRM
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home hero fallback: the transparent cutout of the same portrait, shown only if the hero derivatives are missing",
  },
  // Alternative hero: 260145CR, a low-key studio headshot (the only headshot
  // small enough, at 7.6 MB, to reach this environment). Not placed.
  {
    id: "ray-headshot-145-desktop",
    kind: "image",
    source: headshot145,
    alt: headshotAlt,
    crop: { x: 0, y: 0, width: 1, height: 0.76 },
    // Left of his face: narrower panels trim the dark ground on the right,
    // never his cheek.
    focal: { x: 25, y: 34 },
    treatment: "panel",
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)",
  },
  {
    id: "ray-headshot-145-mobile",
    kind: "image",
    source: headshot145,
    alt: headshotAlt,
    crop: { x: 0, y: 0, width: 1, height: 0.6 },
    focal: { x: 40, y: 42 },
    treatment: "panel",
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)",
  },
  // Art-direction pass of 2026-12-08 (docs/media/REGISTRY.md, generated from
  // this file; rejections in docs/media/REJECTIONS.md). Every one of the 217
  // Paradyse Drop photographs was inspected on contact sheets and the
  // candidates at full resolution. Only the photographer's unwatermarked
  // "_Website" exports are placed: every "StealthParadyse_" and
  // "Chef Ray Cooking Class" original carries a visible "(c) Stealth
  // Paradyse" notice, which is never cropped or retouched away. Guests are
  // never identifiable. Descriptions say only what the frame shows. Each
  // `review` records the audit code (P001–P217), original size, the shoot
  // (from EXIF), the quality check and why the frame earned its place.
  { id: "ray-hero-1491",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601491CR-Headshot_Website.jpg", sha256: "4c99f9590455364c103acfca5d97f2b05a58a68f6ec39b084c294c19420a8632" },
    alt: "Chef Ray Gennaro in a black cap and black chef's jacket embroidered with his name, looking into the camera and holding a finished plate, in a dark kitchen.",
    focal: { x: 50, y: 46 },
    treatment: "panel",
    review: { code: "P202", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Face sharp at full resolution; low-key exposure (mean luminance 27/255) holds detail in the jacket; natural skin tone, no grade applied.", why: "The strongest of the nine studio portraits: direct gaze, his name on the jacket, the finished plate in his hands. Authority, identity and the work in one frame. The near-black ground dissolves into the page, so it is shown whole, as photographed, instead of as a cutout." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home hero: the first image anyone sees" },
  { id: "ray-hero-1491-mobile",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601491CR-Headshot_Website.jpg", sha256: "4c99f9590455364c103acfca5d97f2b05a58a68f6ec39b084c294c19420a8632" },
    alt: "Chef Ray Gennaro in a black cap and black chef's jacket embroidered with his name, looking into the camera, in a dark kitchen.",
    focal: { x: 50, y: 32 },
    crop: { x: 0.02, y: 0, width: 0.96, height: 0.66 },
    treatment: "panel",
    review: { code: "P202", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "As ray-hero-1491; the phone crop keeps 2747×4118 px, over twice what a 430 px-wide phone at 3× needs.", why: "No phone-height box can hold both his face and the plate at the foot of the frame without shrinking his face, so phones get head and chest, with the embroidered name: identity first." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home hero: the first image anyone sees (phone)" },
  { id: "ray-laughing-100",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260100CR_Website.jpg", sha256: "6ae2ac7d65999843b1a524a13fd91be4a7ab35003e5b24de57c800deb7dbc725" },
    alt: "Chef Ray Gennaro in a black cap, laughing in an open doorway in daylight.",
    focal: { x: 42, y: 46 },
    crop: { x: 0, y: 0.1, width: 0.72, height: 0.6 },
    review: { code: "P152", original: "4160×6240", event: "Outdoor day at a firehouse, EXIF 2026-08-30", quality: "Clean export, 4160×6240; crop keeps 2995×3744. Eyes and smile sharp; soft daylight, natural skin.", why: "The warmest unguarded frame of Ray in the collection. Beside the formal studio hero it adds what the hero cannot: approachability. The crop removes the red door frame and the bystander at the right." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home: The Chef section; right half of the share card; Portfolio 14 (/gallery)" },
  { id: "class-counter-126",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260126CR_Website.jpg", sha256: "a39cbe3c4f224c35c034fd8d72f73ff13e77d6f68256cac9a952cf638ed9cae9" },
    alt: "Chef Ray Gennaro at the stove during a cooking class, tongs in hand, talking to the room.",
    focal: { x: 50, y: 30 },
    crop: { x: 0, y: 0.32, width: 0.78, height: 0.65 },
    review: { code: "P178", original: "6336×9504", event: "Cooking class, EXIF 2026-09-25", quality: "Clean export, 6336×9504; crop keeps 4942×6178. Face and hands sharp; warm practical light.", why: "Ray facing the class mid-explanation: teaching, not posing. The crop removes the pendant lamp and the blurred guest at the right edge, so no guest is identifiable." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 9 (/gallery)" },
  { id: "class-gathered-134",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260134CR_Website.jpg", sha256: "9799eb992971660a94c12cfab4e5025930e1bb3f6b41bc66a1c2328490e38b9f" },
    alt: "Chef Ray Gennaro cooking behind a marble counter while guests, seen from behind, gather on the other side.",
    focal: { x: 50, y: 30 },
    crop: { x: 0, y: 0.167, width: 1, height: 0.833 },
    review: { code: "P186", original: "6336×9504", event: "Cooking class, EXIF 2026-06-05", quality: "Clean export, 6336×9504; crop keeps 6336×7917. Sharp throughout (the series' crispest frame).", why: "Cooking With Ray, seen the way a participant sees it: people around the counter, Ray at work beyond them, the class actually happening. Guests appear only from behind. Moved here from Celebrations (2026-12-08): a cooking class must not stand in for a celebration." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Experience III: cooking classes; Portfolio 11 (/gallery)" },
  { id: "ray-portrait-2601492",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601492CR-Headshot_Website.jpg", sha256: "91c409e5e162811cc3d721a37031ba9ccb865610e79a0eedf8e5f4ccbc3e7260" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket embroidered with his name, smiling toward the camera in a dark kitchen.",
    focal: { x: 55, y: 28 },
    crop: { x: 0, y: 0, width: 1, height: 0.833 },
    review: { code: "P203", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240; crop keeps 4160×5198. Face sharp; low-key.", why: "The smiling companion to the hero portrait opens his biography: the man before the résumé." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "/chef · roots" },
  { id: "class-reach-107",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260107CR_Website.jpg", sha256: "2d85361f2fc4c86d4b67d65cb494a8f1ed81bc5d9e14fba4e6231d553d4531d2" },
    alt: "Chef Ray Gennaro reaching across the stove mid-class, steam rising from the pans.",
    focal: { x: 55, y: 30 },
    crop: { x: 0, y: 0.167, width: 1, height: 0.833 },
    review: { code: "P159", original: "6336×9504", event: "Cooking class, EXIF 2026-09-25", quality: "Clean export, 6336×9504; crop keeps 6336×7917. Motion in the arm is deliberate; face sharp.", why: "Ray mid-motion at the stove, steam rising, face sharp: the craft in action, which the Chef in motion section is about. Its own slot, so it can never repeat the food section (2026-12-08)." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home › II. Chef in motion, whenever the film is not shown; Portfolio 8 (/gallery)" },
  { id: "ray-hands-1501",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601501CR-ActionShot_Website.jpg", sha256: "ed98869c7d47d1cc5843ee248000cd9b2fa458b2b4fccda5b350811ab77252ce" },
    alt: "Gloved hands placing basil on a piped white topping over meatballs in tomato sauce.",
    focal: { x: 50, y: 40 },
    review: { code: "P213", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Basil and topping sharp; dark ground.", why: "Care at the plate, the subject of the private-table chapter. The night-tent frame it replaces shows guests' faces." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 5 (/gallery); /chef · private" },
  { id: "class-knife-106",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260106CR_Website.jpg", sha256: "ffd9510d60e5844ff17e5afb7a9193788d7a122fa0395b433e25fcb2cf7962e2" },
    alt: "Chef Ray Gennaro facing a cooking class from behind the counter, a knife in his hand, a guest watching in the foreground.",
    focal: { x: 50, y: 30 },
    crop: { x: 0.1, y: 0.25, width: 0.8, height: 0.667 },
    review: { code: "P158", original: "6336×9504", event: "Cooking class, EXIF 2026-09-25", quality: "Clean export, 6336×9504; crop keeps 5069×6339. Ray sharp; the foreground guest is soft by design.", why: "Ray addressing the whole room, the class watching: the teacher, seen from the class. The guest appears only from behind. Chosen over 260119 (mid-word expression, and a crop that pinned him to the edge to lose a blurred guest)." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 10 (/gallery); /chef · teacher" },
  { id: "ray-firehouse-108",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260108CR_Website.jpg", sha256: "6d463d6e221baf0fffd479b75ecb9ca52f7cc6c6971048c164faf0ea402bf9a8" },
    alt: "Chef Ray Gennaro, in a black cap and T-shirt, speaking in front of a fire engine.",
    focal: { x: 50, y: 30 },
    crop: { x: 0, y: 0.08, width: 1, height: 0.833 },
    review: { code: "P160", original: "4160×6240", event: "Outdoor day at a firehouse, EXIF 2026-08-30", quality: "Clean export, 4160×6240; crop keeps 4160×5198. Sharp; even shade light.", why: "Ray today: talking food with the people he cooks for, in his own clothes." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "/chef · today" },
  { id: "ray-doorway-109",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260109CR_Website.jpg", sha256: "a0e053e04e547809dc9c46299dcdcbda89901d3859bc720956942a9bbe37dd9e" },
    alt: "Chef Ray Gennaro in a black cap, mid-sentence, standing in an open doorway with trees and a flag behind him.",
    focal: { x: 40, y: 30 },
    crop: { x: 0.06, y: 0.1, width: 0.5, height: 0.417 },
    review: { code: "P161", original: "4160×6240", event: "Outdoor day at a firehouse, EXIF 2026-08-30", quality: "Clean export, 4160×6240; crop keeps 2080×2602, ample for its 4:5 frame (about 430 px wide at 2×). The sharpest frame of Ray in daylight.", why: "Daylight and brick: the place page shows Ray outdoors, at ease. The crop keeps him and the doorway and leaves out the utility pole and wires beyond. Was placed only in the gallery." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "/private-chef/connecticut" },
  { id: "prep-bread-102",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260102CR_Website.jpg", sha256: "90070ab781c61768e31160919af53b168a6e7e9432b8fc429d3c5c81a480db15" },
    alt: "A gloved hand arranging toasted bread with herbs on a small plate at a marble counter.",
    focal: { x: 45, y: 60 },
    crop: { x: 0.12, y: 0.12, width: 0.63, height: 0.525 },
    review: { code: "P154", original: "6336×9504", event: "Cooking class, EXIF 2026-09-25", quality: "Clean export, 6336×9504; crop keeps 3992×4990. Shallow focus by design: the bread is sharp and the blurred foreground is cropped away.", why: "Preparation, by hand, in the room. The crop turns a wide, mostly out-of-focus frame into a close one." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 3 (/gallery); Home · The food: detail" },
  { id: "ray-oil-1505",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601505CR-ActionShot_Website.jpg", sha256: "b02933d4a64870390838c9810fe4c637214fdb863affea98a0d66311277939ae" },
    alt: "Olive oil falling in a thin line onto a piped white topping over meatballs in tomato sauce.",
    focal: { x: 55, y: 58 },
    review: { code: "P217", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. The oil thread and topping are sharp.", why: "The finish, the moment the brief asks for." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Home · The food: the dominant frame" },
  { id: "dish-rice-ball-129",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260129CR_Website.jpg", sha256: "d4df9e023580f3f4045a469f9cc9748d08b1bf6ace298cfd47bba3fea9221515" },
    alt: "A golden fried rice ball on tomato sauce in a square white bowl, topped with grated cheese and a basil leaf.",
    focal: { x: 50, y: 55 },
    review: { code: "P181", original: "7920×6336", event: "Cooking class, EXIF 2026-06-05", quality: "Clean export, 7920×6336. Crust and cheese sharp; bright, neutral light.", why: "The plate served: the brightest, most legible dish in the clean set." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 1 (/gallery); Home · The food: landscape" },
  { id: "ray-piping-1498",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601498CR-ActionShot_Website.jpg", sha256: "63033c9304468d8ef549e8e156e1844c9a782be216bebf45bb86256fc3923eef" },
    alt: "Chef Ray Gennaro's gloved hand piping a white crown over two seared meatballs in tomato sauce, a basil leaf on top.",
    focal: { x: 55, y: 55 },
    review: { code: "P210", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. The sharpest food frame in the collection.", why: "Ray finishing a plate by hand: the private table, at its most exact." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)" },
  { id: "dish-skillet-1493",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601493CR-ActionShot_Website.jpg", sha256: "c1e1205fcee591a17b1fcfbf6bb5f22ab0824b14de0c3f882e22b3fef0167842" },
    alt: "Meatballs in tomato sauce in a black skillet, crowned with a piped white topping and basil, against darkness.",
    focal: { x: 55, y: 52 },
    review: { code: "P204", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Sharp; deep, controlled shadows.", why: "The Sunday dish, whole and finished." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Beside sample menu I (Sunday, the New Haven way); Portfolio 7 (/gallery)" },
  { id: "dish-rice-ball-136",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260136CR_Website.jpg", sha256: "007998261992b96452d9353d44cf8d03571a8fd288e351c54d4d8066d3dfe98d" },
    alt: "From above: a fried rice ball on tomato sauce in a white bowl, grated cheese, herbs and a basil leaf.",
    focal: { x: 50, y: 50 },
    review: { code: "P188", original: "6336×9504", event: "Cooking class, EXIF 2026-06-05", quality: "Clean export, 6336×9504. Sharp corner to corner.", why: "Bright reds and greens on white: the lightest plate for the late-summer menu. Replaces the tomato-board frame, whose subject is out of focus." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Beside sample menu II (Late summer in Connecticut)" },
  { id: "dish-linguine-115",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260115CR_Website.jpg", sha256: "731d35bc397619113c0962a62d8d1a559debc2a39523e4ba182b6e15edfdf2ec" },
    alt: "Long pasta with seared shrimp and herbs in a square white bowl on a white tablecloth (the pasta shape is not established).",
    focal: { x: 50, y: 62 },
    review: { code: "P167", original: "6336×9504", event: "Cooking class, EXIF 2026-09-25", quality: "Clean export, 6336×9504. Shrimp and pasta sharp; high-key and clean.", why: "The most refined plate in the clean set: linguine and shrimp on white linen, bright and quiet, the way a private dinner is served. Distinct from the outdoor tent of Celebrations (2026-12-08). A home-kitchen frame of Ray (CLEAN_EXPORTS.md, item 3) would be stronger still." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Experience I: the private table; Portfolio 2 (/gallery)" },
  { id: "ray-headshot-1488",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601488CR-Headshot_Website.jpg", sha256: "6ebd017951c6f359d082399973434c9edf2ba85c6c1412211cf785e2b3c8004f" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket, looking down at his work in low light.",
    focal: { x: 45, y: 30 },
    review: { code: "P199", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Face sharp; warm, low-key.", why: "Ray at work in low light for the winter table. Replaces 260147, the same moment with a cold teal grade that broke the site's warm palette." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Beside sample menu IV (A winter table)" },
  { id: "ray-portrait-260146",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260146CR-Headshot_Website.jpg", sha256: "54e1ece86cdc2756a921758f13bd5870dafa4f5326f54b213620b59137c0ba32" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket, smiling in low light.",
    focal: { x: 50, y: 30 },
    review: { code: "P197", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Sharp.", why: "A close, smiling studio portrait that opens Away from the stove." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 13 (/gallery)" },
  { id: "ray-headshot-1490",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601490CR-Headshot_Website.jpg", sha256: "9ec09f3de7bc9c03621030b191a1cc7e9cbf6fc2d5bff61fe9e5142060e6961d" },
    alt: "Chef Ray Gennaro, head down, finishing a plate in a dark kitchen.",
    focal: { x: 50, y: 40 },
    review: { code: "P201", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Sharp; very low-key.", why: "Concentration at the plate." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)" },
  { id: "ray-oil-1504",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601504CR-ActionShot_Website.jpg", sha256: "4b827ca8065413303b91ef3e90ce4e965b165622979e22611131ca581729cb35" },
    alt: "A thin stream of olive oil falling onto meatballs crowned with a white topping.",
    focal: { x: 55, y: 55 },
    review: { code: "P216", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Oil thread sharp.", why: "The finishing pour, seen wider than on the home page." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Portfolio 6 (/gallery)" },
  { id: "dish-skillet-1494",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601494CR-ActionShot_Website.jpg", sha256: "c9a02531409a7a71faea035d30039b5886fca4ecd7a2cade861850c866ebd36d" },
    alt: "Meatballs in tomato sauce in a black skillet, finished with a white topping and basil.",
    focal: { x: 55, y: 52 },
    review: { code: "P206", original: "4160×6240", event: "Studio session (portraits and food), EXIF 2026-11-08", quality: "Clean export, 4160×6240. Sharp.", why: "The skillet, ready to go out." },
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.",
    approval: "approved",
    approvedBy: "Eric, 2026-12-08",
    intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)" },

  // Placed in the gallery (or held for a conditional section): chosen 2026-12-06, kept.
  { id: "class-stove-105", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260105CR_Website.jpg", sha256: "f54ad6d12c9e94d54e990c0ce69f88bffab3d22c7d1d739b3721a2411a65be02" },
    alt: "Chef Ray Gennaro at the stove during a class, pans going, seen from the side.", focal: { x: 50, y: 30 }, crop: { x: 0.17, y: 0.25, width: 0.83, height: 0.69 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "/chef · kitchen" },
  { id: "tent-day-113", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260113CR_Website.jpg", sha256: "f1e8680cc69bed0c9a2e051e0c48210f7c100a3341da3201f45d285a6b1b3241" },
    alt: "Chef Ray Gennaro serving from a row of chafing dishes under a tent, a sunlit lawn behind him.", focal: { x: 35, y: 60 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Experience II: Celebrations & Gatherings; Portfolio 12 (/gallery)" },
  { id: "ray-piping-1499", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601499CR-ActionShot_Website.jpg", sha256: "fc7dce7096e2bbe16eb5fec98a2b2dc36d1cb7dea5af4bdbda75dc97ce7a9ae4" },
    alt: "Close on a gloved hand piping a white topping beside a basil leaf on meatballs in tomato sauce.", focal: { x: 60, y: 55 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Portfolio 4 (/gallery)" },
  { id: "ray-basil-1503", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601503CR-ActionShot_Website.jpg", sha256: "1b7a4a6420be29a5fe9705902215468a7d304903e550eb41366e5b24815aef58" },
    alt: "Two gloved hands setting a basil leaf on a piped white topping over meatballs in tomato sauce.", focal: { x: 50, y: 45 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Unplaced: held in reserve (see docs/media/PLACEMENT.md)" },
  { id: "pan-117", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260117CR_Website.jpg", sha256: "ad5d25e7514681b6b99c70486b0ac5db3879072beefee7da829374d9e3fdcf22" },
    alt: "Two shrimp searing in a steel pan on the stove.", focal: { x: 45, y: 45 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Beside sample menu III (An evening by the water)" },
  { id: "ray-interview-110", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260110CR_Website.jpg", sha256: "92995f0891e5959d1b7dd91cf97c4c972e775d25b98d8d1351123f607d584c69" },
    alt: "Chef Ray Gennaro being filmed on a phone outside a brick building.", focal: { x: 55, y: 55 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Portfolio 15 (/gallery)" },
  { id: "ray-outdoors-124", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260124CR_Website.jpg", sha256: "4c8b922b217099ab95acd0c322ebcfad4099ecfeafcab6590ccd63128347c1d5" },
    alt: "Chef Ray Gennaro speaking outdoors against tall evergreens, framed by a steel lid in the foreground.", focal: { x: 60, y: 45 }, credit: "Stealth Paradyse Studios", rights: "licensed", rightsNote: "Eric, 2026-12-08: Ray holds website rights to the Stealth Paradyse Studios photographs.", approval: "approved", approvedBy: "Eric, 2026-12-08", intended: "Portfolio 16 (/gallery)" },

  // Chef in motion (home › II). Ray's own footage from the primary master
  // folder, cooking in a home kitchen. Trimmed to the first 16 seconds: the
  // clip later shows guests at the table, who have not given a release.
  // media:derive always strips the audio.
  { id: "film-kitchen-as3dd", kind: "video", source: { collection: "primary-master", path: "01_Original_Videos_All_Uploads_18/snapgram.io_as3ddctf5nf1.mp4", filename: "snapgram.io_as3ddctf5nf1.mp4", sha256: "18e5cb8b2bd65815f8a1b7b3391b39e955b59d97658b93a004983dab337a5f56" },
    alt: "Chef Ray Gennaro cooking in a home kitchen: bruschetta, a skillet, a finished plate.", focal: { x: 40, y: 45 }, credit: "Ray's own footage (as posted on Instagram); published silent", rights: "licensed", rightsNote: FULL_AUTHORIZATION, approval: "approved", approvedBy: "Eric, 2026-12-08 (homepage directive, section 19)", intended: "Home › At the stove (vertical film, silent)",
    video: { poster: "film-kitchen-as3dd-poster", trim: { start: 0, duration: 16 } } },
  { id: "film-kitchen-as3dd-poster", kind: "image", source: { collection: "primary-master", path: "09_Poster_Frames/as3ddctf5nf1_poster_0.3s.jpg", filename: "as3ddctf5nf1_poster_0.3s.jpg" },
    alt: "Chef Ray Gennaro in a black T-shirt and black gloves, at work in a home kitchen.", focal: { x: 30, y: 40 }, credit: "Frame from the same clip (0.3 s)", rights: "licensed", rightsNote: FULL_AUTHORIZATION, approval: "approved", approvedBy: "Eric, 2026-12-08 (homepage directive, section 19)", intended: "Poster for film-kitchen-as3dd" },

  // Research collection, 2026-12-08 (docs/media/RESEARCH_COLLECTION.md).
  // Crops of screenshots of Ray's own Instagram posts: about 700 px wide,
  // cropped only, never upscaled or altered. No higher-resolution original
  // exists in Drive (checked by feature matching against every original held
  // and against the master inventory). Published under Eric's owner-supplied
  // permission of 2026-12-08 (AUTHORIZED, above); newspaper scans, flyers,
  // collages, branded products and frames with identifiable guests stay out
  // (docs/media/RESEARCH_COLLECTION.md). Placed only where the frame renders no wider than its own pixels
  // (docs/media/PLACEMENT.md); never a hero or full-bleed slot.
  ...screens([
    ["ig-private-table-b004-03", "RG-B004-03__chef-finishing-courses-set-dining-table.png", "8814e91628667ed536cb401fd6a1aea626fe65a70662027e3d3a78a9f3690e8f",
      "Chef Ray Gennaro finishing bowls of soup at a set dining table in a home, candles and glasses laid along a floral tablecloth.", { x: 55, y: 40 },
      "Experience I, The Private Table: the service itself, in place of a dish", "B004-03 · 708×943 · post 2025-11-30 · Ray in his embroidered jacket finishing several courses at a decorated table. Strongest evidence on file of in-home service; dim upper third. Occasion and dish unconfirmed."],
    ["ig-plating-home-b002-09", "RG-B002-09__chef-plating-multiple-courses-home-kitchen.png", "b4f99885e90e6af29973638e1ee6c01d1aaa27c1dc2ccfccf4599c21ea48b400",
      "Chef Ray Gennaro spooning green sauce onto a row of plated courses in a bright home kitchen.", { x: 50, y: 55 },
      "/chef › III. The private table", "B002-09 · 709×708 · post July 21 (year not shown) · plating several plates; head clipped at the top in the source. Location tag (Westport) is not a venue."],
    ["ig-heritage-b005-01", "RG-B005-01__heritage-chef-portrait-gennaros-ristorante-damalfi.png", "fe8e944f81321d0e9c936a0da187ab79c3cda28b3f6ad00812b2fc12e36baabd",
      "An archival photograph of Chef Ray's father, Chef Gennaro Aurioso, in chef's whites and a tall toque behind a table of seafood and roasted dishes, lettered Gennaro's Ristorante d'Amalfi.", { x: 50, y: 35 },
      "/chef › I. Where it started: Chef Ray's father at Gennaro's Ristorante D'Amalfi", "B005-01 · 706×942 · posted with Ray's biography, 2025-08-10 · a printed photograph; the lettering is part of it and stays. Subject identified by Eric on 2026-12-09 as Ray's father, Chef Gennaro Aurioso (the name as the obituary gives it, content/research.ts › obituary). The date is not stated: never caption it with a year. Captioned beneath the print, never over it, so the lettering stays clear."],
    ["ig-iheart-b003-10", "RG-B003-10__iheart-radio-studio-appearance.png", "abf081371435892a1c0a32cc632594110b34f51f0b6aa5c8cb24315358174296",
      "Chef Ray Gennaro smiling in a radio studio beside an iHeartRadio microphone.", { x: 60, y: 40 },
      "/press and /chef › In print and on air: the radio visit", "B003-10 · 704×705 · post 2025-12-09, Hartford · the microphone's branding is documentary context. No programme or episode established."],
    ["ig-class-consiglios-b003-05", "RG-B003-05__chef-cooking-class-preparation.png", "b011a1e7c8693de27a24ca374a0ab4f45a97664b1931f729fd108ec108a2e645",
      "Chef Ray Gennaro smiling at a demonstration table set with a pan, lemons and bowls, slicing bread.", { x: 35, y: 40 },
      "/classes and /experiences › Where Ray teaches", "B003-05 · 694×705 · post February 19 (year not shown), captioned as a class in session at Consiglio's · no audience in frame."],
    ["ig-seafood-platter-b003-08", "RG-B003-08__seafood-platter-lobster-oysters-lemon.png", "86cde98454fd6109f91adf37be98a054002785eb3cefb4ee7fd44c4549993bf7",
      "A seafood platter of lobster, oysters and shrimp on ice, with lemon wedges and cups of red sauce.", { x: 50, y: 45 },
      "Portfolio › Shared by Ray", "B003-08 · 706×884 · post January 15 (year not shown) · abundant and varied. B006-02 is the same platter from another angle: never both."],
    ["ig-lobster-pasta-b005-09", "RG-B005-09__lobster-tail-shrimp-wide-pasta.png", "c2e4d40c38ff6434c243b16923be80923c926183dda3bd147c34fb169e962124",
      "A lobster tail and two shrimp over ribbons of pasta in a pale sauce, with parsley.", { x: 50, y: 45 },
      "Portfolio › Shared by Ray", "B005-09 · 705×742 · post 2025-05-11 · pasta and sauce unnamed by Ray."],
    ["ig-pasta-overhead-b002-06", "RG-B002-06__overhead-short-pasta-red-sauce-basil.png", "e7da54a24bbd086e3ba1f00fe58ea4bcf00ef61634a5076b1a4b92c31a4c2a52",
      "Short pasta in red sauce with grated cheese and basil, from above, in a white bowl on wood.", { x: 50, y: 50 },
      "Portfolio › Shared by Ray", "B002-06 · 709×707 · post November 8 (year not shown) · clean overhead; pasta and sauce unnamed by Ray."],
    ["ig-burrata-b006-04", "RG-B006-04__fried-burrata-tomato-sauce-basil.png", "9e829904d5bed39ceffb08f736d8b61d8d693701c231f762bd78c73531a37d59",
      "Fried burrata opened in a pool of tomato sauce, topped with a cherry tomato and basil.", { x: 50, y: 45 },
      "Portfolio › Shared by Ray", "B006-04 · 693×831 · post 2024-08-18 · dish named by Ray's own graphic (label cropped out of this frame)."],
    ["ig-strawberry-b001-10", "RG-B001-10__strawberry-cream-desserts-stemmed-glasses.png", "03cb8024f42e964bd25577a67667ca9c080f9080cec2306068fa08f935850731",
      "Strawberry desserts in stemmed glasses: cake, strawberries and whipped cream with a crumb topping.", { x: 50, y: 45 },
      "Portfolio › Shared by Ray", "B001-10 · 706×785 · undated post · preferred over B001-09 (dimmer) and B002-10 (same family): never two."],
    ["ig-octopus-b004-04", "RG-B004-04__plated-octopus-vegetables-garnish.png", "f5cffdd0a79ee11ed481a886904ea265dfaf013d11dabdd54174d6a41a2c45d3",
      "Charred octopus tentacles standing over a stew with olives, crossed by chives.", { x: 50, y: 40 },
      "Portfolio › Shared by Ray", "B004-04 · 684×694 · post 2025-11-04 · polished, styled lighting unlike Ray's other posts; posted by Ray as his own plate and published under the 2026-12-08 authorization."],
    ["ig-bowls-b005-08", "RG-B005-08__chef-finishing-multiple-bowls-kitchen.png", "413645592d7c355e86a3975b9bfceb0f0aecf2a03c5722689d3db82acf38bc80",
      "Chef Ray Gennaro finishing a row of bowls with herbs in a home kitchen.", { x: 45, y: 45 },
      "Portfolio › Shared by Ray", "B005-08 · 709×707 · post 2025-05-21 · person and process; dish unconfirmed."],
    ["ig-salads-b004-07", "RG-B004-07__chef-with-plated-salads-kitchen.png", "ab179052752dd880a2a1f9fe13727ce1ed949f5d66dcf30fc606c07953142be6",
      "Chef Ray Gennaro behind a kitchen island set with plated salads and a platter of toasts, another man seen from behind.", { x: 55, y: 45 },
      "Portfolio › Shared by Ray", "B004-07 · 709×708 · post 2025-09-16 · daylight; the man in the background is seen from behind only. Lens flare; low native resolution."],
    ["ig-catering-tray-b001-06", "RG-B001-06__penne-style-pasta-holiday-catering-tray.png", "5fa49afaa2f917f149b17b31df2d56e931e628a1ce9b1fa4ef0cc097c001e0e5",
      "A full foil catering tray of penne in a creamy tomato sauce, finished with grated cheese, basil and a spoonful of red sauce at the centre.", { x: 50, y: 45 },
      "Catering and trays (/experiences)", "B001-06 · 544×679 · post of the holiday season (year not shown) · the tray itself is the subject: food made to travel."],
    ["ig-sausage-peppers-b002-04", "RG-B002-04__sausage-peppers-grated-cheese.png", "5a5c5a9012002cd5d6edf0c43a5512c18c35164a3c1d581b9b380894f4d24d0e",
      "Sliced sausage with red and yellow peppers and onions, scattered with grated cheese and parsley.", { x: 50, y: 50 },
      "Menus › From Ray's own posts", "B002-04 · 709×621 · post 28 November (year not shown) · named sausage and peppers by Ray's own graphic (label outside this crop). No pasta, no red sauce: widens the dish families."],
    ["ig-stone-oven-b003-03", "RG-B003-03__chef-portrait-stone-oven.png", "bd6d415ea72a189c963b0525de91c0481201dd1ae897964b20b831a3b4b2a5ed",
      "Chef Ray Gennaro smiling in his black chef's jacket in front of a stone-faced oven.", { x: 55, y: 30 },
      "Home › A lifetime in the kitchen, and /classes: Ray himself, away from the class table", "B003-03 · 605×639 · post 15 April (year not shown) · a panel of a collage; venue and date not stated, so never captioned as a place."],
  ]).map((a) => (a.id === "ig-heritage-b005-01" ? { ...a, uncaptioned: true as const } : a)),

  // Photography directive of 2026-12-09, section 1: the photograph of Ray on a
  // boat, open water behind him. Ray's own Instagram post of 2024-07-19
  // (location tag Branford, Connecticut), seen in two screenshots: B003-04
  // (this crop) and B004-10 (the same photograph with an "Fun on the water"
  // overlay, which this crop does not carry). No higher-resolution original
  // exists in any collection (Paradyse Drop, primary master, upload, Drive).
  // The post advertised private-chef service "on land or at sea"; that is
  // history, so nothing here claims a current or paid service on board.
  { id: "ig-boat-b003-04", kind: "image",
    source: { collection: "research-screens", filename: "RG-B003-04__chef-waterfront-portrait.png", driveId: "1cOrBIlty3Br19cKgEXoRQIYAtGf4qJC7", sha256: "2d46e3a647429744a950361c323a1fa13e3c8504dae513cb378a18af3fa01e58" },
    alt: "Chef Ray Gennaro, smiling, seated aboard a boat beside a varnished wooden mast, with open water and a wooded shoreline behind him.",
    focal: { x: 55, y: 40 },
    credit: "Chef Ray Gennaro (posted on @chefraygennaro)",
    rights: "licensed", rightsNote: FULL_AUTHORIZATION,
    approval: "approved", approvedBy: "Eric, 2026-12-09 (photography directive, section 1)",
    intended: "Experience IV, Destinations & Unusual Settings (home card): a setting beyond the dining room",
    edits: ["re-encoded only; the crop is the source's own, no further cut"],
    review: { code: "RG-B003-04", original: "400×498 PNG crop of a phone screenshot", event: "Instagram post, 2024-07-19 (date and location tag shown in B004-10)", quality: "Screenshot resolution: sharp enough at card size (about 345–490 CSS px), soft on high-density screens. No original on file.", why: "The authentic photograph Eric described: Ray on a boat, the ocean behind him" } },

  // Homepage release, 2026-12-08 (second directive, section 04: FULL_AUTHORIZATION).
  // Watermarked Stealth Paradyse frames are shown whole, at their own shape, so
  // the photographer's notice stays visible; they are never cropped at derive.
  ...homepageAssets(),
];

function homepageAssets(): MediaAsset[] {
  const pro = (id: string, filename: string, sha256: string, alt: string, focal: { x: number; y: number }, intended: string, why: string, watermarked = true): MediaAsset => ({
    id, kind: "image", source: { collection: "paradyse-drop", filename, sha256 }, alt, focal,
    credit: "Stealth Paradyse Studios",
    rights: "licensed",
    rightsNote: FULL_AUTHORIZATION,
    approval: "approved",
    approvedBy: "Eric, 2026-12-08 (homepage directive)",
    intended,
    edits: watermarked ? ["resized only; the © Stealth Paradyse notice is kept"] : ["resized only"],
    review: { code: filename.replace(/\.jpg$/, ""), original: "professional export", event: watermarked ? "Stealth Paradyse watermarked export" : "Stealth Paradyse clean export", quality: "Sharp, controlled light; full frame kept", why },
  });
  return [
    { id: "press-courant-jordan", kind: "image",
      source: { collection: "research-screens", filename: "RG-PRIORITY__hartford-courant-the-jordan-of-cooking-homepage.webp", driveId: "1et9zt8rufyBGM1NFqSE1PEPgjM3sDlVl", sha256: "571591577c2c60ad5ab2dd762eab49f193c4c712af7f2e98f9f9c463e1cfbf70" },
      alt: "Hartford Courant clipping headlined “The Jordan of cooking”, with the subhead “Chef Ray makes house calls, never leaves a mess”, by Pam McLoughlin. The photograph shows Chef Ray Gennaro in a black cap and gloves spooning sauce over a row of plated salads on a wooden island in a home kitchen.",
      focal: { x: 50, y: 50 },
      credit: "Hartford Courant, 14 December 2025 (photograph credited “Courtesy”)",
      rights: "licensed",
      rightsNote: `${FULL_AUTHORIZATION} Selected by Eric for the homepage as the exact clipping to show. The article and its layout are the Hartford Courant's; it is shown whole, attributed, and linked to the publisher.`,
      approval: "approved", approvedBy: "Eric, 2026-12-08 (homepage directive, section 12)",
      intended: "Home › As featured in the Hartford Courant",
      uncaptioned: true,
      edits: ["re-encoded only; never cropped"],
      review: { code: "RG-PRIORITY", original: "731×792 WebP", event: "Hartford Courant print feature, 2025-12-14", quality: "Clean scan; headline, byline, photograph and caption all legible", why: "Third-party recognition, chosen by Eric for the homepage" } },
    { id: "ig-lobster-tails-b007-01", kind: "image",
      source: { collection: "research-screens", filename: "RG-B007-01__stuffed-lobster-tails-lemon-tray-preferred.png", driveId: "17L5BN3K1g6UJ5c1GlVFuw2dzFKGMEE1D", sha256: "f80346a16379df73bfba89bad8029bc1e736f00d0c4ea8a639a6d63929248b11" },
      alt: "Stuffed lobster tails with a browned crumb topping, lemon slices and chopped herbs, arranged in a metal tray.",
      focal: { x: 50, y: 50 },
      credit: "Chef Ray Gennaro (posted on @chefraygennaro)",
      rights: "licensed", rightsNote: FULL_AUTHORIZATION,
      approval: "approved", approvedBy: "Eric, 2026-12-08 (homepage directive)",
      intended: "Home › The cuisine: stuffed lobster tails",
      review: { code: "RG-B007-01", original: "842×833 PNG", event: "Instagram post (B007 registry)", quality: "Close crop, warm light, no interface. Supersedes B001-07; never shown with it.", why: "Stuffed lobster tails (dish identified by Eric, 2026-12-09; the source file names it): the one lobster dish on the homepage. Stuffing ingredients not established beyond the visible crumb." } },
    pro("dish-entree-m0174", "StealthParadyse_Chef Ray x Consiglio's 27.jpg", "0b6f2373d3cd3274bd376fccb5d5fb3896712009631689bdb40fe3a3fe90494a",
      "A plated entrée: a dark-glazed roast stacked over sautéed greens in a pool of sauce, topped with pea shoots, on a grey stoneware plate.", { x: 45, y: 40 },
      "Home › The cuisine: the lead photograph", "The richest plated course in the collection; a main course, not pasta or red sauce."),
    pro("dish-fish-m0161", "StealthParadyse_Chef Ray x Consiglio's 14.jpg", "1fadf461838247a08e61844147c2fc4a6c9a312e26399402da8ea260b5624152",
      "A seared fish fillet over greens in a golden broth with olives and roasted tomatoes, topped with micro herbs, in a white square bowl.", { x: 50, y: 50 },
      "Home › The cuisine: from the sea", "Seafood plated for the table, distinct from the trays and the pasta."),
    pro("dish-spaghetti-m0179", "StealthParadyse_Chef Ray x Flavors of Sicily 5.jpg", "9d259cfdf5bc70de85ad9d3b147da4dbf9e385c77b61a3328dd050c4abb23806",
      "Olive oil poured in a thin stream over a bowl of spaghetti with toasted crumbs, on a dark wooden table.", { x: 50, y: 62 },
      "Home › The cuisine: pasta", "Pasta at its simplest, finished at the table."),
    pro("dish-croquettes-m0191", "StealthParadyse_Chef Ray x Kitchen Company 4.jpg", "c3afec9af0002bd19299f4947cfe6863fb3e8e1fe0150dfeea85979fe6256eff",
      "Golden fried arancini arranged around a salad garnish with a tomato rose, on a white platter on a marble counter.", { x: 50, y: 55 },
      "Home › The cuisine: arancini", "Arancini (dish identified by Eric, 2026-12-09), served to share. Filling not established."),
    pro("fire-crew-m0046", "Paradyse - 260111CR_Website.jpg", "e1b462c65c4aa4a0ae0956af1cdfcf6281c960ced5bfc211d0d40efdedbf6cc8",
      "Chef Ray Gennaro with three firefighters in front of a New Haven fire engine, holding a stack of foil trays.", { x: 50, y: 45 },
      "Home › Beyond the kitchen: the CT Food & Fire Project", "The project itself: trays delivered, the crew in the frame.", false),
    pro("class-demo-m0040", "Paradyse - 260105CR_Website.jpg", "f54ad6d12c9e94d54e990c0ce69f88bffab3d22c7d1d739b3721a2411a65be02",
      "Chef Ray Gennaro cooking at an induction counter during a class, pans in front of him and a guest watching in the foreground.", { x: 45, y: 45 },
      "Home › Sharing the craft", "Teaching in progress, Ray's face and hands in view.", false),
    pro("service-kitchen-m0136", "StealthParadyse_ Chef Ray 03.21.2026 9.jpg", "007f20cbcbfe867f2de7a961576dfda3d8fd567d2a95bcd168b13c2617910cca",
      "Chef Ray Gennaro in a black apron and gloves passing a plated course across a stainless commercial kitchen.", { x: 60, y: 40 },
      "Home › Selected work: in a working kitchen", "Service for a crowd, from the kitchen side."),
    pro("event-room-m0138", "StealthParadyse_ Chef Ray 03.21.2026 11.jpg", "bfe5b1c7c4a20a61eadfbbf82d62e9ddf1467b8371ad851705aab78365195eb6",
      "A full banquet room of guests at round tables, mid-meal.", { x: 50, y: 60 },
      "Home › Selected work: the room he cooked for", "The other side of the pass: the guests."),
    pro("buffet-m0141", "StealthParadyse_ Chef Ray x Abdou Toure 5.jpg", "4a90c067813427411242bf29a78b71fdd2bdfc72def03b094fbe25524182bb01",
      "Chef Ray Gennaro, smiling, setting out a long buffet of salads and trays in a bright function room.", { x: 50, y: 40 },
      "Home › Selected work: a buffet laid out", "Catering at scale, Ray in the frame."),
  ];
}

// The portfolio (/gallery, "From Ray's kitchen"), revised 2026-12-08 under
// the semantic rules (content/media-semantics.ts): sixteen frames in four
// collections, no subject group twice except the one-subject set (one dish, up close).
// content/gallery.ts names the collections; the order here is theirs.
export const galleryPicks = [
  // From the kitchen: three dish families
  "dish-rice-ball-129", "dish-linguine-115", "prep-bread-102",
  // One dish, up close: four studio frames of one dish, shown together on purpose
  "ray-piping-1499", "ray-hands-1501", "ray-oil-1504", "dish-skillet-1493",
  // At the stove and the counter
  "class-reach-107", "class-counter-126", "class-knife-106", "class-gathered-134", "tent-day-113",
  // Away from the stove
  "ray-portrait-260146", "ray-laughing-100", "ray-interview-110", "ray-outdoors-124",
  // Shared by Ray: crops of Ray's own posts (docs/media/RESEARCH_COLLECTION.md)
  "ig-seafood-platter-b003-08", "ig-lobster-pasta-b005-09", "ig-pasta-overhead-b002-06", "ig-burrata-b006-04",
  "ig-strawberry-b001-10", "ig-octopus-b004-04", "ig-bowls-b005-08", "ig-salads-b004-07",
];
// What a chapter shows if its own photograph is missing from a build.
const chapterFallbacks: Partial<Record<string, string>> = {
  "chapter-roots": "ray-portrait-2601492",
  "chapter-private": "ray-hands-1501",
};
// Biography chapters carry Ray himself wherever a frame fits the chapter.
const chapterPicks: Record<string, string> = {
  // the archival print Ray posted with his biography: the family restaurant
  "chapter-roots": "ig-heritage-b005-01",
  "chapter-kitchen": "class-stove-105",
  "chapter-private": "ig-plating-home-b002-09",
  "chapter-teacher": "class-knife-106",
  "chapter-today": "ray-firehouse-108",
};

// ── Slots ─────────────────────────────────────────────────────────────────
export const slots: MediaSlot[] = [
  // Home: hero
  { id: "hero", kind: "image", where: "Home hero: the first image anyone sees", ratio: "desktop 3:2 or wider · phone 4:5", priority: 1,
    brief: "Ray, unmistakably. Face and presence must read at a glance on both a laptop and a phone. Composed separately for each, never auto-cropped.",
    asset: "ray-hero-1491", mobile: "ray-hero-1491-mobile", fallback: "ray-hero" },
  { id: "hero-film", kind: "film", where: "Home hero, behind the name (optional; desktop only, never autoplayed on phones)", ratio: "16:9, 10–15 s silent loop, under 3 MB", priority: 3,
    brief: "Ray's own footage: fire, a pan, hands at work. Needs a poster frame from the same clip." },
  { id: "chef-in-motion", kind: "film", where: "Home › II. Chef in motion (vertical tile)", ratio: "9:16, silent, under 20 s", priority: 2,
    brief: "Ray at work in his own footage, no guests in frame. Poster from the same clip.", asset: "film-kitchen-as3dd" },
  { id: "chef-in-motion-fallback", kind: "image", where: "Home › II. Chef in motion, whenever the film is not shown", ratio: "4:5", priority: 1,
    brief: "Ray himself at work over the stove: the person behind the food. Never a dish close-up, and never a slot used by another home section.", asset: "class-reach-107" },

  // Home: the chef
  { id: "portrait", kind: "image", where: "Home: The Chef section; right half of the share card", ratio: "4:5", priority: 1,
    brief: "The strongest portrait after the hero: Ray at work or at ease, looking like himself.", asset: "ray-laughing-100" },

  // The four experiences (home cards and /experiences)
  { id: "exp-private-table", kind: "image", where: "Experience I: the private table", ratio: "4:5", priority: 1, brief: "A refined, finished course at a set table: what hosting a private dinner looks like. Distinct from Celebrations.", asset: "ig-private-table-b004-03", fallback: "dish-linguine-115" },
  { id: "exp-island-water", kind: "image", where: "Destination Dining (home card and /experiences)", ratio: "4:5", priority: 2, brief: "Ray aboard a boat, open water behind him: a setting beyond the dining room, without implying a paid engagement on board or travel not yet confirmed.", asset: "ig-boat-b003-04" },
  { id: "exp-private-events", kind: "image", where: "Private Events (home card and /experiences)", ratio: "4:5", priority: 1, brief: "Ray setting out food for a full function room: hospitality at scale, with no claim about whose event it was.", asset: "buffet-m0141" },

  // /weddings (flagship directive, 2026-12-10). No wedding photograph exists:
  // these show celebrations, a room in full service and food for a table, and
  // no caption calls any of them a wedding.
  { id: "weddings-lead", kind: "image", where: "/weddings › opening", ratio: "4:5", priority: 1, brief: "Service for a crowd outdoors, under a tent. Never captioned as a wedding.", asset: "tent-day-113" },
  { id: "weddings-room", kind: "image", where: "/weddings › larger gatherings", ratio: "4:5", priority: 2, brief: "A full room mid-meal. Never captioned as a wedding or a named venue.", asset: "event-room-m0138" },
  { id: "weddings-table", kind: "image", where: "/weddings › the menu", ratio: "4:5", priority: 2, brief: "Food made to share at a celebration table.", asset: "ig-seafood-platter-b003-08" },

  // /destination-dining (flagship directive, 2026-12-10)
  { id: "destination-lead", kind: "image", where: "/destination-dining › opening", ratio: "4:5", priority: 1, brief: "Ray aboard a boat, open water behind him. Never presented as a paid engagement on board.", asset: "ig-boat-b003-04" },
  { id: "destination-sea", kind: "image", where: "/destination-dining › the menu", ratio: "4:5", priority: 2, brief: "Seafood from Ray's kitchen, as he posted it.", asset: "ig-lobster-pasta-b005-09" },
  { id: "exp-kitchen-lessons", kind: "image", where: "Experience III: cooking classes", ratio: "4:5", priority: 1, brief: "A class in progress, participants at the counter, seen from behind: the strongest class frame belongs here.", asset: "class-gathered-134" },
  { id: "exp-occasion", kind: "image", where: "Experience II: Celebrations & Gatherings", ratio: "4:5", priority: 1, brief: "A gathering being hosted: service for a crowd, outdoors. Never a cooking-class frame; guests unidentifiable.", asset: "tent-day-113" },

  // Signature dishes (home menus and /menus)
  { id: "menu-sunday", kind: "image", where: "Beside sample menu I (Sunday, the New Haven way)", ratio: "4:5 (phones crop to 16:11; dish centred)", priority: 1, brief: "A real dish of Ray's; labelled as a photograph from his kitchen, never as a course on the sample.", asset: "dish-skillet-1493" },
  { id: "menu-late-summer", kind: "image", where: "Beside sample menu II (Late summer in Connecticut)", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish or preparation of Ray's.", asset: "dish-rice-ball-136" },
  { id: "menu-water", kind: "image", where: "Beside sample menu III (An evening by the water)", ratio: "4:5 (dish centred)", priority: 1, brief: "Seafood at the pan: the menu's subject. Not the linguine, which carries the Private Table.", asset: "pan-117" },
  { id: "menu-winter", kind: "image", where: "Beside sample menu IV (A winter table)", ratio: "4:5", priority: 1, brief: "Ray at work, low light.", asset: "ray-headshot-1488" },

  // The portfolio (/gallery)
  ...Array.from({ length: galleryPicks.length }, (_, i) => ({
    id: `gallery-${String(i + 1).padStart(2, "0")}`,
    kind: "image" as const,
    where: `Portfolio ${i + 1} (/gallery)`,
    ratio: "any: laid out at the photograph's own shape",
    priority: 3 as const,
    brief: "A frame of Ray's real work, in its collection (content/gallery.ts).",
    asset: galleryPicks[i],
  })),

  // The food (home)
  { id: "food-pass", kind: "image", where: "Home · The food: the dominant frame", ratio: "4:5 (tall)", priority: 2, brief: "The food at its most vivid: one meatball frame, and the only one on the home page.", asset: "ray-oil-1505" },
  { id: "food-table", kind: "image", where: "Home · The food: landscape", ratio: "5:4", priority: 2, brief: "A second dish family, shot wide.", asset: "dish-rice-ball-129" },
  { id: "food-market", kind: "image", where: "Home · The food: detail", ratio: "4:5", priority: 2, brief: "A third dish family, where a meal starts.", asset: "prep-bread-102" },

  // Where we cook (/private-chef/[place])
  { id: "place-connecticut", kind: "image", where: "/private-chef/connecticut", ratio: "4:5", priority: 2, brief: "Ray in daylight, outdoors: the place, without naming a venue.", asset: "ray-doorway-109" },

  // The chapters (/chef)
  ...(["chapter-roots", "chapter-kitchen", "chapter-private", "chapter-teacher", "chapter-today"] as const).map((id) => ({
    id,
    kind: "image" as const,
    where: `/chef · ${id.replace("chapter-", "")}`,
    ratio: "4:5",
    priority: (id === "chapter-kitchen" || id === "chapter-teacher" ? 2 : 3) as 2 | 3,
    brief: "A real frame from Ray's work that carries this chapter.",
    asset: chapterPicks[id],
    fallback: chapterFallbacks[id],
  })),

  // Press, classes, community and catering (content/research.ts).
  { id: "record-radio", kind: "image", where: "/chef › In print and on air: the radio visit", ratio: "1:1", priority: 3,
    brief: "The iHeartRadio studio visit, as Ray posted it. Small: a screenshot crop.", asset: "ig-iheart-b003-10" },
  { id: "press-studio", kind: "image", where: "/press › On air: the radio visit", ratio: "1:1", priority: 3,
    brief: "The same studio visit, on the press page. Small: a screenshot crop.", asset: "ig-iheart-b003-10" },
  { id: "teach-venue", kind: "image", where: "/classes › At Consiglio's", ratio: "1:1", priority: 3,
    brief: "A class at the demonstration table, no audience in frame.", asset: "ig-class-consiglios-b003-05" },
  { id: "teach-venue-experiences", kind: "image", where: "/experiences › Where Ray teaches", ratio: "1:1", priority: 3,
    brief: "The demonstration table, pointing on to /classes.", asset: "ig-class-consiglios-b003-05" },
  { id: "community-firehouse", kind: "image", where: "/community › The CT Food & Fire Project", ratio: "4:5", priority: 3,
    brief: "Ray outside a firehouse. Never captioned as a particular department.", asset: "ray-firehouse-108" },
  { id: "classes-portrait", kind: "image", where: "/classes › A class of your own", ratio: "1:1", priority: 3,
    brief: "Ray at ease in his jacket, away from the class table. Never captioned as a venue.", asset: "ig-stone-oven-b003-03" },
  { id: "catering-tray", kind: "image", where: "/experiences › Catering and trays", ratio: "4:5", priority: 3,
    brief: "Food made to travel: a full tray, as Ray posted it. Never a plated course.", asset: "ig-catering-tray-b001-06" },
  { id: "menu-posted", kind: "image", where: "/menus › From Ray's own posts", ratio: "1:1", priority: 3,
    brief: "A dish Ray has named himself, outside the pasta and red-sauce families.", asset: "ig-sausage-peppers-b002-04" },

  // Homepage release (2026-12-08). Each frame renders at its own shape (never cropped).
  { id: "home-courant", kind: "image", where: "Home › As featured in the Hartford Courant", ratio: "native 731:792, shown whole", priority: 1,
    brief: "The exact clipping Eric selected. Whole, never cropped or overlaid, no wider than its own pixels.", asset: "press-courant-jordan" },
  { id: "home-cuisine-lead", kind: "image", where: "Home › The cuisine (lead)", ratio: "native", priority: 1, brief: "A main course, professionally photographed.", asset: "dish-entree-m0174" },
  { id: "home-cuisine-sea", kind: "image", where: "Home › The cuisine (seafood)", ratio: "native", priority: 1, brief: "Seafood, plated.", asset: "dish-fish-m0161" },
  { id: "home-cuisine-pasta", kind: "image", where: "Home › The cuisine (pasta)", ratio: "native", priority: 1, brief: "Pasta.", asset: "dish-spaghetti-m0179" },
  { id: "home-cuisine-antipasti", kind: "image", where: "Home › The cuisine (arancini)", ratio: "native", priority: 2, brief: "Arancini, to share.", asset: "dish-croquettes-m0191" },
  { id: "home-cuisine-dolci", kind: "image", where: "Home › The cuisine (to finish)", ratio: "native, small", priority: 2, brief: "Dessert.", asset: "ig-strawberry-b001-10" },
  { id: "home-cuisine-trays", kind: "image", where: "Home › The cuisine (stuffed lobster tails)", ratio: "native, small", priority: 2, brief: "Stuffed lobster tails: the one lobster dish on the page.", asset: "ig-lobster-tails-b007-01" },
  { id: "home-heritage", kind: "image", where: "Home › A lifetime in the kitchen (Chef Ray himself)", ratio: "native, small", priority: 1, brief: "Ray himself beside the story of his career (Eric, 2026-12-09): bare-headed, in his chef's jacket before a stone oven, distinct from the dark, capped studio hero. Never captioned as a venue. The archival print of his father lives on /chef.", asset: "ig-stone-oven-b003-03" },
  { id: "home-fire-crew", kind: "image", where: "Home › Beyond the kitchen", ratio: "native 3:2", priority: 1, brief: "The CT Food & Fire Project itself: Ray, the crew, the trays.", asset: "fire-crew-m0046" },
  { id: "home-fire-portrait", kind: "image", where: "Home › Beyond the kitchen (second frame)", ratio: "4:5", priority: 2, brief: "Ray at a firehouse, talking with the people he cooks for.", asset: "ray-firehouse-108" },
  { id: "home-craft", kind: "image", where: "Home › Sharing the craft", ratio: "native 2:3", priority: 1, brief: "A class in progress, Ray at the counter.", asset: "class-demo-m0040" },
  { id: "home-craft-venue", kind: "image", where: "Home › Sharing the craft (Consiglio's)", ratio: "1:1, small", priority: 3, brief: "The demonstration table at Consiglio's.", asset: "ig-class-consiglios-b003-05" },
  { id: "home-onair", kind: "image", where: "Home › On air and in print", ratio: "1:1, small", priority: 2, brief: "The radio studio visit.", asset: "ig-iheart-b003-10" },
  { id: "home-work-kitchen", kind: "image", where: "Home › Selected work", ratio: "native", priority: 2, brief: "A working kitchen.", asset: "service-kitchen-m0136" },
  { id: "home-work-room", kind: "image", where: "Home › Selected work", ratio: "native", priority: 2, brief: "The room.", asset: "event-room-m0138" },
  { id: "home-work-buffet", kind: "image", where: "Home › Selected work", ratio: "native", priority: 2, brief: "Food plated for a table of guests (the buffet frame now heads the Private Events card).", asset: "ig-salads-b004-07" },
  { id: "home-work-table", kind: "image", where: "Home › Selected work", ratio: "native, small", priority: 2, brief: "Plating several courses in a home kitchen.", asset: "ig-plating-home-b002-09" },
];
