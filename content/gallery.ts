import type { PlateTone } from "@/components/ui/Plate";
import { slotImage } from "@/lib/media";

// The gallery: Chef Ray's real work, from the Paradyse Drop shoot. Captions
// say only what each photograph shows (alt text comes from the registry,
// content/media.ts); no dish is named beyond what is visible, and no place,
// client or collaboration is named until Ray confirms it. Frames whose
// photograph has not been delivered are skipped, so the sequence always
// reads as photography, never as placeholders.
// `ratio` is the photograph's own width ÷ height: frames are laid out at
// their true shape (justified rows), so nothing is cropped.

export type Shot = {
  slot: string;
  /** short label, shown on the frame */
  label: string;
  /** a full sentence for the enlarged view */
  caption: string;
  alt: string;
  tone: PlateTone;
  ratio: number;
};

export const gallery: Shot[] = [
  { slot: "gallery-01", label: "The finish", tone: "smoke", ratio: 2 / 3, alt: "", caption: "The finish goes on at the last moment, piped by hand over the meatballs." },
  { slot: "gallery-02", label: "Chef Ray", tone: "linen", ratio: 2 / 3, alt: "", caption: "Chef Ray Gennaro, between cooks." },
  { slot: "gallery-03", label: "Fried to order", tone: "linen", ratio: 5 / 4, alt: "", caption: "A rice ball fried golden and set on tomato sauce, with grated cheese and basil." },
  { slot: "gallery-04", label: "Mid-class", tone: "ember", ratio: 2 / 3, alt: "", caption: "Mid-class, with every pan going." },
  { slot: "gallery-05", label: "Basil, last", tone: "smoke", ratio: 2 / 3, alt: "", caption: "The basil goes on last, by hand." },
  { slot: "gallery-06", label: "Out front", tone: "ember", ratio: 2 / 3, alt: "", caption: "Talking food in front of the fire engine." },
  { slot: "gallery-07", label: "From above", tone: "linen", ratio: 2 / 3, alt: "", caption: "The rice ball from above, before it goes out." },
  { slot: "gallery-08", label: "Head down", tone: "smoke", ratio: 2 / 3, alt: "", caption: "Head down, at the plate." },
  { slot: "gallery-09", label: "The lesson", tone: "linen", ratio: 2 / 3, alt: "", caption: "Talking the class through the next step." },
  { slot: "gallery-10", label: "Oil, to finish", tone: "smoke", ratio: 2 / 3, alt: "", caption: "A thread of olive oil to finish." },
  { slot: "gallery-11", label: "On camera", tone: "ember", ratio: 2 / 3, alt: "", caption: "On camera, outside between cooks." },
  { slot: "gallery-12", label: "In the doorway", tone: "linen", ratio: 2 / 3, alt: "", caption: "Mid-story, in the doorway." },
];

/**
 * Pack frames into justified rows: each row fills the width, and every frame
 * in it shares one height because its width is proportional to its ratio.
 * A row closes once its ratios add up to `target` (higher = shorter rows).
 */
export function packRows<T extends { ratio: number }>(shots: T[], target = 2.4): T[][] {
  const rows: T[][] = [];
  let row: T[] = [];
  let sum = 0;
  for (const s of shots) {
    row.push(s);
    sum += s.ratio;
    if (sum >= target) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length) rows.push(row);
  return rows;
}

/** The delivered frames, in sequence. A registered asset supplies the image
 *  path, its own alt text and its true shape (content/media.ts). */
export function deliveredShots(): (Shot & { src: string })[] {
  return gallery.flatMap((s) => {
    const a = slotImage(s.slot)?.image;
    if (!a) return [];
    const ratio = a.width && a.height ? a.width / a.height : s.ratio;
    return [{ ...s, src: a.src, alt: a.alt, ratio }];
  });
}
