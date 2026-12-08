// The chef: the copy deck's chapters (docs/ray-master/01_WEBSITE_BLUEPRINT,
// "04. THE CHEF") with the documented record woven in under the directive of
// 2026-12-08. Every added fact rests on a source in content/research.ts and
// says whose account it is where that matters. The first chapter shows the
// archival print Ray posted with his biography, uncaptioned and never named
// as a person or a year; the rest are current frames of his work.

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
  timeline: { eyebrow: "Career", heading: "From the family line to his own table.", note: "Dates are as broad as the sources allow. Each line names where it comes from." },
} as const;

export const chapters: Chapter[] = [
  {
    id: "where-it-started",
    numeral: "I",
    kicker: "Where it started",
    heading: "Raised around the table.",
    body: [
      "Ray grew up in his father's restaurant kitchens around New Haven. Chef Gennaro, born in Amalfi, owned and cooked in restaurants of his own, among them Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi.",
      "Ray was on the line at Gennaro's from a young age, learning early that cooking is both a craft and a way of taking care of people.",
      "A family meal was never just what appeared on the plate. It was the work behind it, the stories around it and the feeling that there was always room for one more.",
    ],
    caption: "New Haven roots",
    plate: { slot: "chapter-roots", tone: "ember", alt: "An archival photograph lettered Gennaro's Ristorante d'Amalfi: a chef in whites and a tall toque behind a table of seafood and roasted dishes." },
  },
  {
    id: "the-kitchen",
    numeral: "II",
    kicker: "The kitchen",
    heading: "The lessons of the line.",
    body: [
      "He trained in culinary arts at Johnson & Wales University, then came home to run Christina's Cafe, which his father passed to him after college.",
      "Kitchens across Connecticut followed, including the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven. More recently News 12 visited Michelina's on State Street, where Ray's menu ranged across American, Spanish and Italian cooking.",
      "Professional kitchens bring their own kind of education: speed, patience, preparation, the discipline of making something right again and again. Those years shaped a style that values flavor without forgetting the people being fed.",
    ],
    caption: "The craft",
    plate: { slot: "chapter-kitchen", tone: "smoke", alt: "Chef Ray Gennaro at the stove during a class, pans going, seen from the side." },
  },
  {
    id: "the-private-table",
    numeral: "III",
    kicker: "The private table",
    heading: "A different kind of service.",
    body: [
      "Cooking for someone in their own space changes the conversation. You learn what they enjoy, what they are celebrating and what will make the evening feel natural to them.",
      "After years cooking privately for clients around the country, Ray now does it through his own business, Chef Ray's Gourmet. When the Hartford Courant followed his house calls in December 2025, it found him bringing his own equipment, cooking for groups of up to twenty and leaving the kitchen clean.",
      "The setting can change from one engagement to the next, but the intention stays the same: cook with care and make the gathering matter.",
    ],
    caption: "Dining by arrangement",
    plate: { slot: "chapter-private", tone: "tide", alt: "Chef Ray Gennaro spooning green sauce onto a row of plated courses in a bright home kitchen." },
  },
  {
    id: "the-teacher",
    numeral: "IV",
    kicker: "The teacher",
    heading: "Some things are better shared.",
    body: [
      "Ray also teaches: Italian cooking demonstrations at Consiglio's in New Haven, each a four-course dinner with a recipe booklet to take home, and hands-on classes at The Kitchen Company in North Haven. It is the kind of practical kitchen knowledge you can take home and use again.",
      "The point isn't to make cooking complicated. It's to understand why the small things make a difference.",
    ],
    caption: "At the stove",
    plate: { slot: "chapter-teacher", tone: "linen", alt: "Chef Ray Gennaro facing a cooking class from behind the counter, a knife in his hand." },
  },
  {
    id: "today",
    numeral: "V",
    kicker: "Today",
    heading: "Still cooking for the people at the table.",
    body: [
      "Whether it's a small dinner or a gathering with more to celebrate, Ray brings the same attention to the food and the people enjoying it.",
      "Beyond the private table he caters and delivers trays across Connecticut. Since 2020 he has cooked for the state's fire departments through the CT Food & Fire Project, and he has mentored young cooks through the Share Your Skills program.",
    ],
    caption: "Today",
    plate: { slot: "chapter-today", tone: "ember", alt: "Chef Ray Gennaro outside a firehouse." },
  },
];
