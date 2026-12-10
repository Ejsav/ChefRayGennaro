// The chef: the copy deck's chapters (docs/ray-master/01_WEBSITE_BLUEPRINT,
// "04. THE CHEF") with the documented record woven in under the directive of
// 2026-12-08. Every added fact rests on a source in content/research.ts and
// says whose account it is where that matters. The first chapter shows the
// archival print Ray posted with his biography: Ray's father, Chef Gennaro
// Aurioso (identified by Eric, 2026-12-09; the name as the obituary gives it),
// captioned beneath the print so its lettering stays clear, and never dated.
// The rest are current frames of his work.

import type { PlateTone } from "@/components/ui/Plate";

export type Chapter = {
  id: string;
  numeral: string;
  kicker: string;
  heading: string;
  body: string[];
  caption: string;
  plate: { slot: string; tone: PlateTone; alt: string };
  /** A caption set beneath the photograph, for a print whose own lettering must not be covered. */
  printCaption?: string;
};

export const chefPage = {
  seo: {
    title: "Meet Chef Ray Gennaro | Private Chef from New Haven, Connecticut",
    description:
      "Chef Ray Gennaro (Raymond Gennaro Aurioso) grew up in his family's Italian-American restaurant kitchens in New Haven, trained at Johnson & Wales and now cooks private dinners, celebrations and events.",
  },
  eyebrow: "Meet the chef",
  lines: ["Chef Ray", "Gennaro"] as [string, string],
  deck: "Raised in his family's Italian-American restaurant kitchens in New Haven, trained at Johnson & Wales and shaped by years in Connecticut restaurants, Chef Ray now brings that experience to private dinners, celebrations, events and classes.",
  /** His full name, from the state business record and his father's obituary (content/research.ts). */
  fullName: "Chef Ray Gennaro's full name is Raymond Gennaro Aurioso. He is the son of Chef Gennaro Aurioso.",
  cta: "Plan Your Event",
  timeline: { eyebrow: "Culinary career", heading: "A culinary career, year by year", note: "Each entry links to its sources." },
} as const;

export const chapters: Chapter[] = [
  {
    id: "where-it-started",
    numeral: "I",
    kicker: "Where it started",
    heading: "Raised around the table",
    body: [
      "Chef Ray Gennaro, whose full name is Raymond Gennaro Aurioso, grew up in his family's restaurant kitchens around New Haven. His father, Chef Gennaro, was born in Amalfi and owned and cooked in restaurants of his own, among them Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi.",
      "Ray worked the line at Gennaro's from a young age. It's where he learned that cooking is a craft, and a way of looking after people.",
    ],
    caption: "New Haven roots",
    plate: { slot: "chapter-roots", tone: "ember", alt: "An archival photograph of Chef Ray's father, Chef Gennaro Aurioso, in chef's whites and a tall toque behind a table of seafood and roasted dishes, lettered Gennaro's Ristorante d'Amalfi." },
    printCaption: "Chef Ray's father, Chef Gennaro Aurioso, at Gennaro's Ristorante D'Amalfi in New Haven.",
  },
  {
    id: "the-kitchen",
    numeral: "II",
    kicker: "The kitchen",
    heading: "The lessons of the line",
    body: [
      "He studied culinary arts at Johnson & Wales University, then came home to run Christina's Cafe, which his father passed to him after college.",
      "Restaurant kitchens across Connecticut followed, including the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven. More recently, News 12 featured his menu at Michelina's on State Street, which ranged across American, Spanish and Italian cooking.",
      "Those years taught him speed, preparation and consistency, and shaped a style that puts flavor first without forgetting the people at the table.",
    ],
    caption: "The craft",
    plate: { slot: "chapter-kitchen", tone: "smoke", alt: "Chef Ray Gennaro at the stove during a class, pans going, seen from the side." },
  },
  {
    id: "the-private-table",
    numeral: "III",
    kicker: "Private dining",
    heading: "Cooking in his clients' homes",
    body: [
      "After years cooking privately for clients around the country, Ray founded Chef Ray's Gourmet, his private dining and catering business in Connecticut.",
      "Cooking in someone's home means learning what they enjoy, what they're celebrating and how they want the evening to feel. The Hartford Courant's December 2025 feature on his house calls described him bringing his own equipment, cooking for groups of up to twenty and leaving the kitchen clean.",
    ],
    caption: "Private dining",
    plate: { slot: "chapter-private", tone: "tide", alt: "Chef Ray Gennaro spooning green sauce onto a row of plated courses in a bright home kitchen." },
  },
  {
    id: "the-teacher",
    numeral: "IV",
    kicker: "The teacher",
    heading: "Some things are better shared",
    body: [
      "Ray also teaches. He leads Italian cooking demonstrations at Consiglio's in New Haven, each with a four-course dinner and a recipe booklet to take home, and has taught hands-on classes at The Kitchen Company in North Haven.",
      "His aim is practical. He shows why the small things make a difference, so guests can cook the dish again at home.",
    ],
    caption: "Facing the class",
    plate: { slot: "chapter-teacher", tone: "linen", alt: "Chef Ray Gennaro facing a cooking class from behind the counter, a knife in his hand." },
  },
  {
    id: "today",
    numeral: "V",
    kicker: "Today",
    heading: "Still cooking for the people at the table",
    body: [
      "Today Chef Ray cooks private dinners, celebrations and private events, offers catering and trays across Connecticut, and welcomes inquiries from farther afield.",
      "Since 2020 he has cooked for the state's fire departments through the CT Food & Fire Project, and he has mentored young cooks through the Share Your Skills program. His work has been featured in the Hartford Courant and the New Haven Register, and on News 12 and WTNH.",
    ],
    caption: "Today",
    plate: { slot: "chapter-today", tone: "ember", alt: "Chef Ray Gennaro outside a firehouse." },
  },
];
