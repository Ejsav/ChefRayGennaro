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
  // The three candidates named in the brief. Not yet seen: each original is
  // 17–20 MB, over the connector's 10 MB limit (docs/MEDIA.md).
  {
    id: "ray-headshot-2601491",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601491CR-Headshot_Website.jpg", driveId: "1B8mQ7Be7bd1ZMGZuW7rOMxlInQ25-AvM" },
    alt: "Chef Ray Gennaro.", // PENDING: describe once seen
    focal: { x: 50, y: 30 },
    rights: "unknown",
    approval: "pending",
    intended: "Hero candidate 1 of the brief.",
  },
  {
    id: "ray-portrait-2601492",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 2601492CR-Headshot_Website.jpg", driveId: "1PS9st3ofHOTRMIZIRe_esInFh8UebkHK" },
    alt: "Chef Ray Gennaro.", // PENDING
    focal: { x: 50, y: 30 },
    rights: "unknown",
    approval: "pending",
    intended: "Chef portrait (home, The Chef section) and share card; hero candidate 2.",
  },
  {
    id: "ray-portrait-260146",
    kind: "image",
    source: { collection: "paradyse-drop", filename: "Paradyse - 260146CR-Headshot_Website.jpg", driveId: "1sq6ey2FHmHzzUxQIL7vD7Wnf1oCn-vDY" },
    alt: "Chef Ray Gennaro.", // PENDING
    focal: { x: 50, y: 30 },
    rights: "unknown",
    approval: "pending",
    intended: "Hero candidate 3; alternate chef portrait.",
  },
];

// ── Slots ─────────────────────────────────────────────────────────────────
export const slots: MediaSlot[] = [
  // Home: hero
  { id: "hero", kind: "image", where: "Home hero: the first image anyone sees", ratio: "desktop 3:2 or wider · phone 4:5", priority: 1,
    brief: "Ray, unmistakably. Face and presence must read at a glance on both a laptop and a phone. Composed separately for each, never auto-cropped.",
    asset: "ray-hero" },
  { id: "hero-film", kind: "film", where: "Home hero, behind the name (optional; desktop only, never autoplayed on phones)", ratio: "16:9, 10–15 s silent loop, under 3 MB", priority: 3,
    brief: "Ray's own footage: fire, a pan, hands at work. Needs a poster frame from the same clip." },

  // Home: the chef
  { id: "portrait", kind: "image", where: "Home: The Chef section; right half of the share card", ratio: "4:5", priority: 1,
    brief: "The strongest portrait after the hero: Ray at work or at ease, looking like himself.", asset: "ray-portrait-2601492" },

  // The four experiences (home cards and /experiences)
  { id: "exp-private-table", kind: "image", where: "Experience I: the private table", ratio: "4:5", priority: 1, brief: "Ray plating or serving for a private table." },
  { id: "exp-island-water", kind: "image", where: "Experience II: away from home (waterfront, travel)", ratio: "4:5", priority: 2, brief: "Ray cooking away from a home kitchen. PENDING: only if this is a service Ray offers." },
  { id: "exp-kitchen-lessons", kind: "image", where: "Experience III: cooking classes", ratio: "4:5", priority: 1, brief: "A real class: the 'Chef Ray Cooking Class' series in Paradyse Drop." },
  { id: "exp-occasion", kind: "image", where: "Experience IV: the occasion", ratio: "4:5", priority: 1, brief: "A table mid-celebration; guests unidentifiable unless they have consented." },

  // Signature dishes (home menus and /menus)
  { id: "menu-after-midnight", kind: "image", where: "Beside sample menu I", ratio: "4:5 (phones crop to 16:11; dish centred)", priority: 1, brief: "A real dish of Ray's that belongs with this menu." },
  { id: "menu-late-summer-outdoors", kind: "image", where: "Beside sample menu II", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish of Ray's that belongs with this menu." },
  { id: "menu-at-anchor", kind: "image", where: "Beside sample menu III", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish of Ray's that belongs with this menu." },
  { id: "menu-by-the-fire", kind: "image", where: "Beside sample menu IV", ratio: "4:5 (dish centred)", priority: 1, brief: "A real dish of Ray's that belongs with this menu; fire photography fits." },

  // Gallery (home shows 1–6; /gallery shows all)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `gallery-${String(i + 1).padStart(2, "0")}`,
    kind: "image" as const,
    where: `Gallery ${i + 1} (${i < 6 ? "home + " : ""}/gallery)`,
    ratio: "any: laid out at the photograph's own shape",
    priority: (i < 6 ? 2 : 3) as 2 | 3,
    brief: "Editorial sequence of real evenings: fire, hands, plates, the table.",
  })),

  // Market to table (/menus)
  { id: "food-market", kind: "image", where: "/menus · how a menu is made (1 of 3)", ratio: "4:5", priority: 2, brief: "Ingredients, sourcing or preparation." },
  { id: "food-pass", kind: "image", where: "/menus · how a menu is made (2 of 3)", ratio: "4:5", priority: 2, brief: "Ray finishing a plate." },
  { id: "food-table", kind: "image", where: "/menus · how a menu is made (3 of 3)", ratio: "4:5", priority: 2, brief: "The plate served at the table." },

  // Plan your evening (rooms), also used on the place pages
  ...(["room-residence", "room-penthouse", "room-estate", "room-waterfront", "room-yacht", "room-island", "room-hangar", "room-abroad"] as const).map((id) => ({
    id,
    kind: "image" as const,
    where: `Planner room and place page (${id.replace("room-", "")})`,
    ratio: "16:11 landscape (place pages crop to 4:5; table centred)",
    priority: 3 as const,
    brief: "A real setting Ray has cooked in, shown with the host's permission. PENDING: the place pages depend on Ray's real service area.",
  })),

  // The chapters (/chef)
  ...(["chapter-patience", "chapter-fire", "chapter-room", "chapter-distance", "chapter-hands", "chapter-tonight"] as const).map((id) => ({
    id,
    kind: "image" as const,
    where: `/chef · ${id.replace("chapter-", "")}`,
    ratio: "4:5",
    priority: (id === "chapter-fire" || id === "chapter-hands" ? 2 : 3) as 2 | 3,
    brief: "A real frame from Ray's work that carries this chapter.",
  })),
];
