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
    rights: "unknown",
    approval: "pending",
    intended: "Home hero on every screen: Ray's whole figure as photographed, beside the name (above it on phones).",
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
    credit: "Stealth Paradyse Studios", // CONFIRM
    rights: "unknown",
    approval: "pending",
    intended: "Alternative hero, desktop: a dark-ground portrait standing to the right of the name.",
  },
  {
    id: "ray-headshot-145-mobile",
    kind: "image",
    source: headshot145,
    alt: headshotAlt,
    crop: { x: 0, y: 0, width: 1, height: 0.6 },
    focal: { x: 40, y: 42 },
    treatment: "panel",
    credit: "Stealth Paradyse Studios", // CONFIRM
    rights: "unknown",
    approval: "pending",
    intended: "Alternative hero, phones: head and shoulders above the name.",
  },
  // The three headshots named in the brief, now seen in full (originals
  // downloaded 2026-12-06).
  {
    id: "ray-headshot-2601491",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601491CR-Headshot_Website.jpg", driveId: "1B8mQ7Be7bd1ZMGZuW7rOMxlInQ25-AvM", sha256: "4c99f9590455364c103acfca5d97f2b05a58a68f6ec39b084c294c19420a8632" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket, looking into the camera and holding a finished plate, in a dark kitchen.",
    focal: { x: 50, y: 30 },
    rights: "unknown",
    approval: "pending",
    intended: "Hero candidate 1 of the brief.",
  },
  {
    id: "ray-portrait-2601492",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601492CR-Headshot_Website.jpg", driveId: "1PS9st3ofHOTRMIZIRe_esInFh8UebkHK", sha256: "91c409e5e162811cc3d721a37031ba9ccb865610e79a0eedf8e5f4ccbc3e7260" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket embroidered with his name, smiling toward the camera in a dark kitchen, a finished plate in his hand.",
    focal: { x: 55, y: 30 },
    credit: "Stealth Paradyse Studios", // CONFIRM
    rights: "unknown",
    approval: "pending",
    intended: "Chef portrait (home, The Chef section) and share card; hero candidate 2.",
  },
  {
    id: "ray-portrait-260146",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260146CR-Headshot_Website.jpg", driveId: "1sq6ey2FHmHzzUxQIL7vD7Wnf1oCn-vDY", sha256: "54e1ece86cdc2756a921758f13bd5870dafa4f5326f54b213620b59137c0ba32" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket, smiling in low light.",
    focal: { x: 50, y: 30 },
    rights: "unknown",
    approval: "pending",
    intended: "Hero candidate 3; alternate chef portrait.",
  },

  // Chosen 2026-12-06 from the full Paradyse Drop originals (downloaded from
  // Drive by link). Only the unwatermarked "_Website" deliverables are used:
  // the "StealthParadyse_" and "Chef Ray Cooking Class" frames carry a
  // visible "(c) Stealth Paradyse" mark, and a copyright notice is never
  // cropped or retouched away. Guests are never the subject; descriptions say
  // only what the frame shows (no dish names, places or collaborations).
  { id: "ray-piping-1498", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601498CR-ActionShot_Website.jpg", sha256: "63033c9304468d8ef549e8e156e1844c9a782be216bebf45bb86256fc3923eef" },
    alt: "Chef Ray Gennaro's gloved hand piping a white crown over two seared meatballs in tomato sauce, a basil leaf on top.", focal: { x: 55, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Experience I card" },
  { id: "class-stove-105", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260105CR_Website.jpg", sha256: "f54ad6d12c9e94d54e990c0ce69f88bffab3d22c7d1d739b3721a2411a65be02" },
    alt: "Chef Ray Gennaro cooking at a marble counter during a class, guests watching from their stools.", focal: { x: 55, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Experience III card" },
  { id: "tent-night-112", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260112CR_Website.jpg", sha256: "4cfacc96e5352d19961bb7962468d26fa8db6410fff59be3fbc9c28781472c10" },
    alt: "Chef Ray Gennaro serving from chafing dishes under a lit tent at an evening event, guests waiting beyond.", focal: { x: 40, y: 72 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/chef: the room" },
  { id: "ray-piping-1499", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601499CR-ActionShot_Website.jpg", sha256: "fc7dce7096e2bbe16eb5fec98a2b2dc36d1cb7dea5af4bdbda75dc97ce7a9ae4" },
    alt: "Close on a gloved hand piping a white topping beside a basil leaf on meatballs in tomato sauce.", focal: { x: 60, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 1" },
  { id: "ray-laughing-100", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260100CR_Website.jpg", sha256: "6ae2ac7d65999843b1a524a13fd91be4a7ab35003e5b24de57c800deb7dbc725" },
    alt: "Chef Ray Gennaro in a black cap, laughing in a doorway.", focal: { x: 40, y: 40 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 2" },
  { id: "dish-rice-ball-129", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260129CR_Website.jpg", sha256: "d4df9e023580f3f4045a469f9cc9748d08b1bf6ace298cfd47bba3fea9221515" },
    alt: "A golden fried rice ball on tomato sauce in a square white bowl, topped with grated cheese and a basil leaf.", focal: { x: 50, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 3" },
  { id: "class-reach-107", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260107CR_Website.jpg", sha256: "2d85361f2fc4c86d4b67d65cb494a8f1ed81bc5d9e14fba4e6231d553d4531d2" },
    alt: "Chef Ray Gennaro reaching across the counter mid-class, steam rising from the pans.", focal: { x: 45, y: 60 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 4" },
  { id: "ray-basil-1503", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601503CR-ActionShot_Website.jpg", sha256: "1b7a4a6420be29a5fe9705902215468a7d304903e550eb41366e5b24815aef58" },
    alt: "Two gloved hands setting a basil leaf on a piped white topping over meatballs in tomato sauce.", focal: { x: 50, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 5" },
  { id: "ray-firehouse-108", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260108CR_Website.jpg", sha256: "6d463d6e221baf0fffd479b75ecb9ca52f7cc6c6971048c164faf0ea402bf9a8" },
    alt: "Chef Ray Gennaro, in a black cap and T-shirt, speaking in front of a fire engine.", focal: { x: 55, y: 40 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 6" },
  { id: "dish-rice-ball-136", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260136CR_Website.jpg", sha256: "007998261992b96452d9353d44cf8d03571a8fd288e351c54d4d8066d3dfe98d" },
    alt: "From above: a fried rice ball on tomato sauce in a white bowl, grated cheese, herbs and a basil leaf.", focal: { x: 50, y: 50 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 7" },
  { id: "ray-portrait-147", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260147CR-Headshot_Website.jpg", sha256: "ee6f91b3444d43fd0d6c179ec998e7e79dbc4dc61d259d8502dd4c0d3fe50571" },
    alt: "Chef Ray Gennaro in a black cap and chef's jacket, looking down at his work in low light.", focal: { x: 45, y: 35 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 8" },
  { id: "class-teaching-119", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260119CR_Website.jpg", sha256: "1f4e595711821526e16a67a845f84e82089b7607590f7ae7f8d12edeaf549a08" },
    alt: "Chef Ray Gennaro talking a class through the next step from behind the counter.", focal: { x: 55, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 9" },
  { id: "ray-oil-1505", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601505CR-ActionShot_Website.jpg", sha256: "b02933d4a64870390838c9810fe4c637214fdb863affea98a0d66311277939ae" },
    alt: "Olive oil falling in a thin line onto a piped white topping over meatballs in tomato sauce.", focal: { x: 55, y: 60 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 10" },
  { id: "ray-interview-110", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260110CR_Website.jpg", sha256: "92995f0891e5959d1b7dd91cf97c4c972e775d25b98d8d1351123f607d584c69" },
    alt: "Chef Ray Gennaro being filmed on a phone outside a brick building.", focal: { x: 55, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 11" },
  { id: "tent-day-113", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260113CR_Website.jpg", sha256: "f1e8680cc69bed0c9a2e051e0c48210f7c100a3341da3201f45d285a6b1b3241" },
    alt: "Chef Ray Gennaro serving from a row of chafing dishes under a tent, a sunlit lawn behind him.", focal: { x: 35, y: 60 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Experience II card" },
  { id: "prep-bread-102", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260102CR_Website.jpg", sha256: "90070ab781c61768e31160919af53b168a6e7e9432b8fc429d3c5c81a480db15" },
    alt: "A gloved hand arranging toasted bread with herbs on a small plate at a marble counter.", focal: { x: 45, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/menus: how a menu is made (preparation)" },
  { id: "plating-board-104", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260104CR_Website.jpg", sha256: "b01d2c3b8257e8f139c79606618acdf54f8cb9560428e211edaddbae22fed9d4" },
    alt: "Chef Ray Gennaro drizzling olive oil over chopped tomatoes on a wooden board.", focal: { x: 50, y: 50 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/menus: how a menu is made (the pass)" },
  { id: "dish-linguine-115", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260115CR_Website.jpg", sha256: "731d35bc397619113c0962a62d8d1a559debc2a39523e4ba182b6e15edfdf2ec" },
    alt: "Linguine with shrimp in a square white bowl on a white tablecloth.", focal: { x: 50, y: 65 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/menus: how a menu is made (the table)" },
  { id: "dish-skillet-1493", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601493CR-ActionShot_Website.jpg", sha256: "c1e1205fcee591a17b1fcfbf6bb5f22ab0824b14de0c3f882e22b3fef0167842" },
    alt: "Meatballs in tomato sauce in a black skillet, crowned with a piped white topping and basil, against darkness.", focal: { x: 55, y: 55 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/chef: patience" },
  { id: "pan-117", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260117CR_Website.jpg", sha256: "ad5d25e7514681b6b99c70486b0ac5db3879072beefee7da829374d9e3fdcf22" },
    alt: "Two shrimp searing in a steel pan on the stove.", focal: { x: 45, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/chef: fire" },
  { id: "class-table-121", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260121CR_Website.jpg", sha256: "aa17d1c7876d744211eb329e3c581d9139a813f1b21aa0edc40cf38a0c76190d" },
    alt: "Guests seated along a long marble counter during one of Chef Ray Gennaro's classes.", focal: { x: 55, y: 50 }, credit: "Stealth Paradyse Studios", rights: "unknown", rightsNote: "Shows recognizable guests: needs their release (or Ray's confirmation that one exists) before launch.", approval: "pending", intended: "Experience II card" },
  { id: "ray-outdoors-124", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260124CR_Website.jpg", sha256: "4c8b922b217099ab95acd0c322ebcfad4099ecfeafcab6590ccd63128347c1d5" },
    alt: "Chef Ray Gennaro speaking outdoors against tall evergreens, framed by a steel lid in the foreground.", focal: { x: 60, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/chef: distance" },
  { id: "ray-doorway-109", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 260109CR_Website.jpg", sha256: "a0e053e04e547809dc9c46299dcdcbda89901d3859bc720956942a9bbe37dd9e" },
    alt: "Chef Ray Gennaro in a black cap, mid-sentence, standing in an open doorway with trees and a flag behind him.", focal: { x: 40, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "Gallery 12" },
  { id: "ray-hands-1501", kind: "image", source: { collection: "paradyse-drop", filename: "Paradyse - 2601501CR-ActionShot_Website.jpg", sha256: "ed98869c7d47d1cc5843ee248000cd9b2fa458b2b4fccda5b350811ab77252ce" },
    alt: "Gloved hands placing basil on a piped white topping over meatballs in tomato sauce.", focal: { x: 50, y: 45 }, credit: "Stealth Paradyse Studios", rights: "unknown", approval: "pending", intended: "/chef: hands" },

  // Chef in motion (home › II). Ray's own footage from the primary master
  // folder, cooking in a home kitchen. Trimmed to the first 16 seconds: the
  // clip later shows guests at the table, who have not given a release.
  // media:derive always strips the audio.
  { id: "film-kitchen-as3dd", kind: "video", source: { collection: "primary-master", path: "01_Original_Videos_All_Uploads_18/snapgram.io_as3ddctf5nf1.mp4", filename: "snapgram.io_as3ddctf5nf1.mp4", sha256: "18e5cb8b2bd65815f8a1b7b3391b39e955b59d97658b93a004983dab337a5f56" },
    alt: "Chef Ray Gennaro cooking in a home kitchen: bruschetta, a skillet, a finished plate.", focal: { x: 40, y: 45 }, credit: "Unconfirmed (clip saved from Instagram)", rights: "unknown", approval: "pending", intended: "Home › Chef in motion",
    video: { poster: "film-kitchen-as3dd-poster", trim: { start: 0, duration: 16 } } },
  { id: "film-kitchen-as3dd-poster", kind: "image", source: { collection: "primary-master", path: "09_Poster_Frames/as3ddctf5nf1_poster_0.3s.jpg", filename: "as3ddctf5nf1_poster_0.3s.jpg" },
    alt: "Chef Ray Gennaro in a black T-shirt and black gloves, at work in a home kitchen.", focal: { x: 30, y: 40 }, credit: "Frame from the same clip (0.3 s)", rights: "unknown", approval: "pending", intended: "Poster for film-kitchen-as3dd" },
];

// Sequence chosen 2026-12-06: the first six also run on the home page.
const galleryPicks = [
  "ray-piping-1499", "ray-laughing-100", "dish-rice-ball-129", "class-reach-107", "ray-basil-1503", "ray-firehouse-108",
  "dish-rice-ball-136", "ray-portrait-147", "class-teaching-119", "ray-oil-1505", "ray-interview-110", "ray-doorway-109",
];
// "Tonight" stays empty: the frames that would carry it show guests' faces.
const chapterPicks: Record<string, string> = {
  "chapter-roots": "dish-skillet-1493",
  "chapter-kitchen": "pan-117",
  "chapter-private": "tent-night-112",
  "chapter-teacher": "class-teaching-119",
  "chapter-today": "ray-outdoors-124",
};

// ── Slots ─────────────────────────────────────────────────────────────────
export const slots: MediaSlot[] = [
  // Home: hero
  { id: "hero", kind: "image", where: "Home hero: the first image anyone sees", ratio: "desktop 3:2 or wider · phone 4:5", priority: 1,
    brief: "Ray, unmistakably. Face and presence must read at a glance on both a laptop and a phone. Composed separately for each, never auto-cropped.",
    asset: "ray-hero" },
  { id: "hero-film", kind: "film", where: "Home hero, behind the name (optional; desktop only, never autoplayed on phones)", ratio: "16:9, 10–15 s silent loop, under 3 MB", priority: 3,
    brief: "Ray's own footage: fire, a pan, hands at work. Needs a poster frame from the same clip." },
  { id: "chef-in-motion", kind: "film", where: "Home › II. Chef in motion (vertical tile)", ratio: "9:16, silent, under 20 s", priority: 2,
    brief: "Ray at work in his own footage, no guests in frame. Poster from the same clip.", asset: "film-kitchen-as3dd" },

  // Home: the chef
  { id: "portrait", kind: "image", where: "Home: The Chef section; right half of the share card", ratio: "4:5", priority: 1,
    brief: "The strongest portrait after the hero: Ray at work or at ease, looking like himself.", asset: "ray-portrait-2601492" },

  // The four experiences (home cards and /experiences)
  { id: "exp-private-table", kind: "image", where: "Experience I: the private table", ratio: "4:5", priority: 1, brief: "Ray plating or serving for a private table.", asset: "ray-piping-1498" },
  { id: "exp-island-water", kind: "image", where: "Experience IV: Beyond the Usual Table (CONDITIONAL: published once travel is confirmed)", ratio: "4:5", priority: 2, brief: "Ray cooking away from a kitchen: tents, lawns, event venues.", asset: "tent-day-113" },
  { id: "exp-kitchen-lessons", kind: "image", where: "Experience III: cooking classes", ratio: "4:5", priority: 1, brief: "A real class: the 'Chef Ray Cooking Class' series in Paradyse Drop.", asset: "class-stove-105" },
  { id: "exp-occasion", kind: "image", where: "Experience II: Celebrations & Gatherings", ratio: "4:5", priority: 1, brief: "A table mid-celebration; guests unidentifiable unless they have consented.", asset: "class-table-121" },

  // Signature dishes (home menus and /menus)
  { id: "menu-sunday", kind: "image", where: "Beside sample menu I (Sunday, the New Haven way)", ratio: "4:5 (phones crop to 16:11; dish centred)", priority: 1, brief: "A real dish of Ray's; labelled as a photograph from his kitchen, never as a course on the sample.", asset: "dish-skillet-1493" },
  { id: "menu-late-summer", kind: "image", where: "Beside sample menu II (Late summer in Connecticut)", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish or preparation of Ray's.", asset: "plating-board-104" },
  { id: "menu-water", kind: "image", where: "Beside sample menu III (An evening by the water)", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish of Ray's.", asset: "dish-linguine-115" },
  { id: "menu-winter", kind: "image", where: "Beside sample menu IV (A winter table)", ratio: "4:5", priority: 1, brief: "Ray at work, low light.", asset: "ray-portrait-147" },

  // Gallery (home shows 1–6; /gallery shows all)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `gallery-${String(i + 1).padStart(2, "0")}`,
    kind: "image" as const,
    where: `Gallery ${i + 1} (${i < 6 ? "home + " : ""}/gallery)`,
    ratio: "any: laid out at the photograph's own shape",
    priority: (i < 6 ? 2 : 3) as 2 | 3,
    brief: "Editorial sequence of real evenings: fire, hands, plates, the table.",
    asset: galleryPicks[i],
  })),

  // The food (home)
  { id: "food-market", kind: "image", where: "Home · The food (1 of 3)", ratio: "4:5", priority: 2, brief: "Ingredients, sourcing or preparation.", asset: "prep-bread-102" },
  { id: "food-pass", kind: "image", where: "Home · The food (2 of 3)", ratio: "4:5", priority: 2, brief: "A dish being finished.", asset: "ray-oil-1505" },
  { id: "food-table", kind: "image", where: "Home · The food (3 of 3)", ratio: "4:5", priority: 2, brief: "The plate served.", asset: "dish-rice-ball-129" },

  // The chapters (/chef)
  ...(["chapter-roots", "chapter-kitchen", "chapter-private", "chapter-teacher", "chapter-today"] as const).map((id) => ({
    id,
    kind: "image" as const,
    where: `/chef · ${id.replace("chapter-", "")}`,
    ratio: "4:5",
    priority: (id === "chapter-kitchen" || id === "chapter-teacher" ? 2 : 3) as 2 | 3,
    brief: "A real frame from Ray's work that carries this chapter.",
    asset: chapterPicks[id],
  })),
];
