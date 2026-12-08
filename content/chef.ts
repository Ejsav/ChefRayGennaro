// The chef, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "04. THE CHEF"). Biographical approval from Ray is still required
// (docs/FACTS_PENDING.md). Photographs are current frames of his work, not
// archival pictures: none is presented as a picture of the years described.

import type { PlateTone } from "@/components/ui/Plate";

export type Chapter = {
  id: string;
  numeral: string;
  kicker: string;
  heading: string;
  body: string[];
  caption: string;
  plate: { slot: string; tone: PlateTone; alt: string };
};

export const chefPage = {
  seo: {
    title: "Meet Chef Ray Gennaro | New Haven Roots",
    description:
      "Meet Chef Ray Gennaro, a Connecticut chef shaped by New Haven's Italian-American kitchens, restaurant cooking, private dining and teaching.",
  },
  eyebrow: "The chef",
  lines: ["Good food has always", "been personal to Ray."] as [string, string],
  deck: "Long before private dining, there was the family kitchen. Before the big nights, there were long days on the line.",
  cta: "Plan an evening with Ray",
  /** "Verified-press aside, only if publisher quotation/link use is permitted".
   *  Left empty until Ray and the publishers permit the links. */
  press: [] as { label: string; href: string }[],
} as const;

export const chapters: Chapter[] = [
  {
    id: "where-it-started",
    numeral: "I",
    kicker: "Where it started",
    heading: "Raised around the table.",
    body: [
      "Ray grew up around the food and energy of New Haven's Italian-American restaurant world. He started working at his family's restaurant while he was still a kid, learning early that cooking is both a craft and a way of taking care of people.",
      "A family meal was never just what appeared on the plate. It was the work behind it, the stories around it and the feeling that there was always room for one more.",
    ],
    caption: "New Haven roots",
    plate: { slot: "chapter-roots", tone: "ember", alt: "Meatballs in tomato sauce in a black skillet." },
  },
  {
    id: "the-kitchen",
    numeral: "II",
    kicker: "The kitchen",
    heading: "The lessons of the line.",
    body: [
      "Professional kitchens bring their own kind of education: speed, patience, preparation, the discipline of making something right again and again.",
      "Ray's path has included restaurants in the New Haven area and beyond. Those years helped shape a style that values flavor without forgetting the people being fed.",
    ],
    caption: "The craft",
    plate: { slot: "chapter-kitchen", tone: "smoke", alt: "Shrimp searing in a steel pan on the stove." },
  },
  {
    id: "the-private-table",
    numeral: "III",
    kicker: "The private table",
    heading: "A different kind of service.",
    body: [
      "Cooking for someone in their own space changes the conversation. You learn what they enjoy, what they are celebrating and what will make the evening feel natural to them.",
      "Ray's work in private dining has also reached beyond the usual dining room, including a reported private-island dining experience. The setting may change, but the intention stays the same: cook with care and make the gathering matter.",
    ],
    caption: "Dining by arrangement",
    plate: { slot: "chapter-private", tone: "tide", alt: "Chef Ray Gennaro cooking for guests under a tent at night." },
  },
  {
    id: "the-teacher",
    numeral: "IV",
    kicker: "The teacher",
    heading: "Some things are better shared.",
    body: [
      "Ray also teaches. He has led Italian cooking demonstrations at Consiglio's Restaurant in New Haven, sharing the kind of practical kitchen knowledge you can take home and use again.",
      "The point isn't to make cooking complicated. It's to understand why the small things make a difference.",
    ],
    caption: "At the stove",
    plate: { slot: "chapter-teacher", tone: "linen", alt: "Chef Ray Gennaro teaching during a cooking class." },
  },
  {
    id: "today",
    numeral: "V",
    kicker: "Today",
    heading: "Still cooking for the people at the table.",
    body: [
      "Whether it's a small dinner or a gathering with more to celebrate, Ray brings the same attention to the food and the people enjoying it.",
    ],
    caption: "Today",
    plate: { slot: "chapter-today", tone: "ember", alt: "Chef Ray Gennaro outdoors at an event." },
  },
];
