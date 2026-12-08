// Media resolution. Components ask for a slot (content/media.ts); this file
// answers with the asset to show, or nothing, in which case the component
// keeps its tonal study. Nothing outside this file builds an image path.
//
// An asset is shown only when
//   · its derivative exists in public/media/ (listed at build time by
//     next.config.ts and inlined, so client and server agree; its size comes
//     from content/media.generated.json, written by `npm run media:derive`), and
//   · it may be published: never if rejected; before launch, any other state
//     (so compositions can be reviewed); after launch, only when approved
//     with rights owned or licensed.
import { assets, slots, type MediaAsset } from "@/content/media";
import generated from "@/content/media.generated.json";
import { isConfirmed, reviewBuild, site } from "@/lib/site";

type Derived = { file: string; webm?: string; width: number; height: number; durationSeconds?: number; bytes?: number; sourceSha256?: string; derivedAt?: string };
const derived = generated.assets as Record<string, Derived>;

const available = new Set((process.env.NEXT_PUBLIC_MEDIA ?? "").split(",").filter(Boolean));
// Editorial fields from content/media.ts; file and size from the last derive.
const byId = new Map(assets.map((a) => [a.id, { ...a, ...pick(derived[a.id]) }]));

function pick(d?: Derived): Partial<MediaAsset> {
  return d ? { file: d.file, width: d.width, height: d.height } : {};
}
function film(a: MediaAsset, d?: Derived) {
  if (!a.video) return undefined;
  return d ? { ...a.video, mp4: d.file, webm: d.webm, durationSeconds: d.durationSeconds } : a.video;
}
const slotById = new Map(slots.map((s) => [s.id, s]));

export type ResolvedImage = {
  id: string;
  src: string;
  width?: number;
  height?: number;
  alt: string;
  /** CSS object-position from the focal point, e.g. "50% 30%" */
  position: string;
  /** not yet approved: shown only before launch or in a review build */
  pending: boolean;
  treatment: "photo" | "cutout" | "panel";
  credit?: string;
  /** carries its own lettering: never lay a caption over it */
  uncaptioned?: boolean;
};

export function publishable(a: Pick<MediaAsset, "approval" | "rights">): boolean {
  if (a.approval === "rejected" || a.rights === "refused") return false;
  if (site.prelaunch || reviewBuild) return true;
  return a.approval === "approved" && (a.rights === "owned" || a.rights === "licensed");
}

/** A registered image asset, if its file exists and it may be shown. */
export function mediaAsset(id?: string): ResolvedImage | undefined {
  const a = id ? byId.get(id) : undefined;
  if (!a || a.kind !== "image" || !a.file || !available.has(a.file) || !publishable(a)) return undefined;
  return {
    id: a.id,
    src: `/media/${a.file}`,
    width: a.width,
    height: a.height,
    alt: a.alt,
    position: `${a.focal.x}% ${a.focal.y}%`,
    treatment: a.treatment ?? "photo",
    credit: a.credit,
    uncaptioned: a.uncaptioned,
    pending: !(a.approval === "approved" && (a.rights === "owned" || a.rights === "licensed")),
  };
}

/** The image for a slot, with its phone composition when the slot is art-directed. */
export function slotImage(slot?: string): { image: ResolvedImage; mobile?: ResolvedImage } | undefined {
  const s = slot ? slotById.get(slot) : undefined;
  // Proposed art direction takes over once it may be shown (and, if gated,
  // once Ray has confirmed what it states). It has no phone composition.
  const proposal = s?.proposed && (!s.proposedGate || isConfirmed(s.proposedGate)) ? mediaAsset(s.proposed) : undefined;
  if (proposal) return { image: proposal };
  const image = mediaAsset(s?.asset);
  if (image) return { image, mobile: mediaAsset(s?.mobile) };
  // The slot's own asset is not in this build: show its fallback, whole.
  const stand = mediaAsset(s?.fallback);
  return stand ? { image: stand } : undefined;
}

/** Public path of the image for a slot, or undefined while it is empty. */
export function mediaImage(slot?: string): string | undefined {
  return slotImage(slot)?.image.src;
}

/** Sources and poster for a film slot, or null while it is empty. */
export function mediaVideo(slot: string): { webm?: string; mp4?: string; poster?: ResolvedImage; durationSeconds?: number } | null {
  const a = byId.get(slotById.get(slot)?.asset ?? "");
  const v = a ? film(a, derived[a.id]) : undefined;
  if (!a || a.kind !== "video" || !v || !publishable(a)) return null;
  const webm = v.webm && available.has(v.webm) ? `/media/${v.webm}` : undefined;
  const mp4 = v.mp4 && available.has(v.mp4) ? `/media/${v.mp4}` : undefined;
  if (!webm && !mp4) return null;
  return { webm, mp4, poster: mediaAsset(v.poster), durationSeconds: v.durationSeconds };
}
