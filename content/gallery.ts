import type { PlateTone } from "@/components/ui/Plate";
import { slotImage } from "@/lib/media";

// The portfolio: "From Ray's kitchen". Real photographs of Chef Ray's work,
// grouped honestly by what they show and where they come from. They are not
// one evening and never say so: the dishes and the teaching come from two
// cooking classes, the finished-dish sequence from a studio session, and the
// portraits from that session and a day outdoors. Captions say only what each
// photograph shows (alt text comes from the registry, content/media.ts); no
// place, client or collaboration is named until Ray confirms it.
//
// Collection titles match the page plan in content/media-semantics.ts, which
// `npm run media:dupes` checks for repeated subjects. Frames whose photograph
// has not been delivered are skipped, so a collection always reads as
// photography, never as placeholders.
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

export type Collection = {
  id: string;
  title: string;
  /** one honest sentence: what the photographs are and where they come from */
  note: string;
  /** frames of one subject, shown together on purpose (one dish, up close).
   *  Not a chronology: the studio frames were styled, not shot in order. */
  sequence?: boolean;
  /** CSS max-width of the collection's rows: keeps small, screenshot-sized sources at or below their own pixels */
  maxWidth?: number;
  shots: Shot[];
};

const shot = (slot: string, label: string, caption: string, tone: PlateTone = "smoke", ratio = 2 / 3): Shot => ({ slot, label, caption, tone, ratio, alt: "" });

export const collections: Collection[] = [
  {
    id: "plates",
    title: "From the kitchen",
    note: "Plates from Ray's cooking classes, photographed as they were served.",
    shots: [
      shot("gallery-01", "Fried golden", "A rice ball fried golden and set on tomato sauce, with grated cheese and basil.", "linen", 5 / 4),
      shot("gallery-02", "Linguine and shrimp", "Linguine with shrimp, served in a white bowl on white linen.", "linen"),
      shot("gallery-03", "By hand", "Toasted bread with herbs, arranged by hand at the counter.", "linen", 4 / 5),
    ],
  },
  {
    id: "sequence",
    title: "One dish, up close",
    note: "Meatballs in tomato sauce, photographed in a studio session: the topping, the basil, the oil and the finished skillet.",
    sequence: true,
    shots: [
      shot("gallery-04", "The topping", "A white topping piped by hand over the meatballs."),
      shot("gallery-05", "The basil", "Basil set on top by hand."),
      shot("gallery-06", "The oil", "A thread of olive oil over the top."),
      shot("gallery-07", "The skillet", "The finished dish, whole, in its black skillet."),
    ],
  },
  {
    id: "teaching",
    title: "At the stove and the counter",
    note: "Teaching at two cooking classes, and serving outdoors under a tent.",
    shots: [
      shot("gallery-08", "Mid-class", "Reaching across the stove mid-class, with every pan going.", "ember", 4 / 5),
      shot("gallery-09", "Talking it through", "Tongs in hand, explaining to the room as he cooks.", "ember", 4 / 5),
      shot("gallery-10", "Facing the room", "Behind the counter, knife in hand, with the class watching.", "ember", 4 / 5),
      shot("gallery-11", "Around the counter", "Guests gathered around the counter while Ray cooks beyond them.", "ember", 4 / 5),
      shot("gallery-12", "Under the tent", "Serving outdoors under a tent, the lawn in sun behind.", "linen"),
    ],
  },
  {
    id: "ray",
    title: "Away from the stove",
    note: "Chef Ray himself, in the studio and on a day outdoors.",
    shots: [
      shot("gallery-13", "Chef Ray", "Chef Ray Gennaro, in the studio."),
      shot("gallery-14", "In the doorway", "Laughing in an open doorway, in daylight.", "ember", 4 / 5),
      shot("gallery-15", "On camera", "Being filmed outside, between cooks.", "ember"),
      shot("gallery-16", "Outside", "Talking outdoors against the evergreens.", "ember"),
    ],
  },
  {
    // Research-collection crops (content/media.ts): each frame appears only
    // once Eric records its rights and approval, so this set fills in one
    // photograph at a time and stays hidden while empty. Screenshot-sized:
    // the enlarged view never shows them larger than their own pixels.
    id: "shared",
    title: "Shared by Ray",
    maxWidth: 1180,
    note: "Plates and moments Ray has posted from his own work, shown no larger than he posted them.",
    shots: [
      shot("gallery-17", "On ice", "Lobster, oysters and shrimp on ice, with lemon and cups of red sauce.", "tide", 706 / 884),
      shot("gallery-18", "Lobster and pasta", "A lobster tail and shrimp over ribbons of pasta.", "linen", 705 / 742),
      shot("gallery-19", "From above", "Short pasta in red sauce with cheese and basil, seen from above.", "linen", 1),
      shot("gallery-20", "Fried burrata", "Fried burrata opened in tomato sauce, with basil.", "linen", 693 / 831),
      shot("gallery-21", "In stemmed glasses", "Strawberries, cake and cream in stemmed glasses.", "linen", 706 / 785),
      shot("gallery-22", "Octopus", "Charred octopus over a stew with olives.", "smoke", 1),
      shot("gallery-23", "Bowls in a row", "Finishing a row of bowls with herbs, one by one.", "ember", 1),
      shot("gallery-24", "For the table", "Plated salads and toasts set out on a kitchen island.", "ember", 1),
    ],
  },
];

/** Every frame, in reading order. */
export const gallery: Shot[] = collections.flatMap((c) => c.shots);

/**
 * Pack frames into justified rows: each row fills the width, and every frame
 * in it shares one height because its width is proportional to its ratio.
 * The number of rows is the one that brings each row's summed ratio closest to
 * `target` (higher = shorter rows); frames are then shared out so the rows are
 * as even as possible. No row is left half-empty, and a collection with fewer
 * frames per row shows them larger, which varies the scale down the page.
 */
export function packRows<T extends { ratio: number }>(shots: T[], target = 2.4): T[][] {
  if (!shots.length) return [];
  const total = shots.reduce((t, s) => t + s.ratio, 0);
  const count = Math.max(1, Math.min(shots.length, Math.round(total / target)));
  const each = total / count;
  const rows: T[][] = [];
  let row: T[] = [];
  let sum = 0;
  shots.forEach((s, i) => {
    const left = shots.length - i; // frames still to place, this one included
    const rowsLeft = count - rows.length;
    // Close the row before this frame if adding it would overshoot the even
    // share by more than stopping short does, and enough frames remain.
    if (row.length && rowsLeft > 1 && left >= rowsLeft - 1 && Math.abs(sum + s.ratio - each) > Math.abs(sum - each)) {
      rows.push(row);
      row = [];
      sum = 0;
    }
    row.push(s);
    sum += s.ratio;
  });
  rows.push(row);
  return rows;
}

export type ReadyShot = Shot & { src: string; collection: string; width?: number; height?: number; pending: boolean };

function ready(s: Shot, collection: string): ReadyShot[] {
  const a = slotImage(s.slot)?.image;
  if (!a) return [];
  const ratio = a.width && a.height ? a.width / a.height : s.ratio;
  return [{ ...s, src: a.src, alt: a.alt, ratio, collection, width: a.width, height: a.height, pending: a.pending }];
}

/** The collections with their delivered frames; empty collections are dropped.
 *  A registered asset supplies the image path, its own alt text and its true
 *  shape (content/media.ts). */
export function deliveredCollections(): (Omit<Collection, "shots"> & { shots: ReadyShot[] })[] {
  return collections
    .map((c) => ({ ...c, shots: c.shots.flatMap((s) => ready(s, c.title)) }))
    .filter((c) => c.shots.length > 0);
}

/** Every delivered frame, in reading order. */
export function deliveredShots(): ReadyShot[] {
  return deliveredCollections().flatMap((c) => c.shots);
}
