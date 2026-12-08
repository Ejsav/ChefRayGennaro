// The four experiences, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "01. HOME › III" for the cards and "02. EXPERIENCES" for the full blocks).
// No prices, guest counts, team sizes or notice periods are published: the
// deck forbids them until Ray approves them in writing.
//
// Experience IV is CONDITIONAL in the deck: its full block is published only
// once Ray confirms current travel service (site.confirmed.travel). Until then
// the home card points to Where We Cook, whose destination tile is READY.

import type { PlateTone } from "@/components/ui/Plate";
import { site } from "@/lib/site";

export type Experience = {
  slug: string;
  numeral: string;
  name: string;
  /** home card (deck › home › III) */
  card: { description: string; link: string };
  /** full block (deck › 02. EXPERIENCES) */
  eyebrow: string;
  headline: string;
  lead: string;
  body: string[];
  /** who it serves, in one sentence */
  forWhom: string;
  /** how planning begins, in one or two sentences */
  begins: string;
  detailsHeading: string;
  details: string[];
  cta: string;
  /** the value the inquiry's "What are you thinking about?" step is pre-set to */
  inquiry: "dinner" | "celebration" | "lesson" | "destination";
  /** CONDITIONAL in the deck: needs an operational confirmation from Ray */
  conditional?: keyof typeof site.confirmed;
  plate: { label: string; tone: PlateTone; slot?: string; alt: string };
};

const all: Experience[] = [
  {
    slug: "private-table",
    numeral: "I",
    name: "The Private Table",
    card: {
      description: "A dinner at home, with a menu made around the company you're keeping.",
      link: "Explore private dining",
    },
    eyebrow: "In your home",
    headline: "Your place. A completely different kind of night.",
    lead: "Stay home, invite the people you love, and let dinner become the occasion.",
    body: [
      "An intimate dinner has its own rhythm. Someone arrives with a bottle they have been saving. The first course becomes a conversation. Time slows down between plates.",
      "Ray works with you to shape a menu around the people gathering, the season and the home. A proposal lays out the food, service arrangements and practical details before anything is confirmed.",
    ],
    forWhom: "Hosts who would rather stay in: a dinner for friends, family or a few people worth cooking for.",
    begins: "Share the date, roughly how many are coming and what you have in mind. Ray follows up to shape the menu, and a written proposal sets out the details before anything is confirmed.",
    detailsHeading: "What we plan together",
    details: [
      "A menu and service style that fit the occasion",
      "Guest preferences and dietary needs",
      "Kitchen setup and any equipment required",
      "Staffing and timing, where needed",
      "A clear proposal for the complete engagement",
    ],
    cta: "Plan a private dinner",
    inquiry: "dinner",
    plate: { label: "Linguine and shrimp", tone: "linen", slot: "exp-private-table", alt: "Linguine with shrimp in a white bowl on a white tablecloth." },
  },
  {
    slug: "celebrations",
    numeral: "II",
    name: "Celebrations & Gatherings",
    card: {
      description: "Birthdays, anniversaries and meaningful occasions, with food that belongs at the center of the night.",
      link: "Explore celebrations",
    },
    eyebrow: "For something worth celebrating",
    headline: "Make the food part of the memory.",
    lead: "A birthday, an anniversary, a family celebration, or simply the pleasure of getting everyone in one room.",
    body: [
      "The best gatherings feel effortless to guests, even when there is a lot to think through behind the scenes. We start with the mood, the setting, the guest list and what the host wants to enjoy.",
      "From a seated meal to a more relaxed gathering, the format is considered with the space and the practical needs of the event. Staffing, rentals and additional services are discussed as part of the proposal, where available.",
    ],
    forWhom: "Birthdays, anniversaries, family milestones, and any gathering where the host wants to enjoy it too.",
    begins: "Start with the occasion, the setting and a rough guest count. The format, the service and any extra help are worked out together and set out in a proposal.",
    detailsHeading: "A gathering shaped around you",
    details: [
      "Occasion and atmosphere",
      "Menu direction and dietary considerations",
      "Seated or relaxed service style",
      "Coordination with your venue or planner if required",
      "An individual proposal and schedule",
    ],
    cta: "Discuss an occasion",
    inquiry: "celebration",
    plate: { label: "Under the tent", tone: "linen", slot: "exp-occasion", alt: "Chef Ray Gennaro serving from chafing dishes under a tent, a sunlit lawn behind him." },
  },
  {
    slug: "cooking-with-ray",
    numeral: "III",
    name: "Cooking With Ray",
    card: {
      description: "A chance to learn techniques, share a few laughs and cook something worth making again.",
      link: "Explore cooking lessons",
    },
    eyebrow: "Learn by doing",
    headline: "Get your hands in the flour.",
    lead: "Cooking is better when somebody shows you how, then lets you try.",
    body: [
      "Ray teaches Italian cooking in hands-on classes and demonstrations. A lesson creates a different kind of gathering: everyone participates, picks up a technique, and leaves with something to make again.",
      "For private instruction or group demonstrations, tell us what you want to learn and the setting you have in mind. Availability, format and location are confirmed individually.",
    ],
    forWhom: "Friends, families and groups who would rather cook than be cooked for, at whatever level they are.",
    begins: "Tell us what you would like to learn, who will be cooking and where. Availability, format and location are confirmed individually.",
    detailsHeading: "Ideas for a session",
    details: [
      "Fresh pasta and foundational sauces",
      "Techniques for a confident home kitchen",
      "Seasonal dishes and group cooking",
      "A tailored skill level and format",
    ],
    cta: "Ask about a lesson",
    inquiry: "lesson",
    plate: { label: "Around the counter", tone: "smoke", slot: "exp-kitchen-lessons", alt: "Chef Ray Gennaro cooking behind a marble counter while guests, seen from behind, gather on the other side." },
  },
  {
    slug: "beyond-the-usual-table",
    numeral: "IV",
    name: "Beyond the Usual Table",
    card: {
      description: "Have a destination or an unusual setting in mind? Start with the idea and we'll talk through what's possible.",
      link: "Explore special settings",
    },
    eyebrow: "Travel and distinctive settings",
    headline: "Have somewhere different in mind?",
    lead: "A waterfront house, a special destination, an unusual space. Some evenings begin with the place.",
    body: [
      "Ray's private-dining work has included a private-island experience. If you have a location outside a conventional home or restaurant in mind, share the details and we can discuss whether it is a fit.",
      "Remote locations bring their own planning needs. Kitchen facilities, sourcing, access, travel and local requirements all need to be understood before an engagement is offered.",
    ],
    forWhom: "Anyone with a setting in mind beyond an ordinary home or dining room.",
    begins: "Describe the place, how people reach it and what the kitchen offers. Whether it is a fit is discussed before anything is offered.",
    detailsHeading: "What we'd need to understand",
    details: [
      "The setting and how people reach it",
      "Kitchen and service facilities",
      "Number of guests and length of the occasion",
      "Timing, travel and local practical requirements",
    ],
    cta: "Ask about a destination",
    inquiry: "destination",
    conditional: "travel",
    plate: { label: "Somewhere different", tone: "tide", slot: "exp-island-water", alt: "Chef Ray Gennaro speaking outdoors against tall evergreens." },
  },
];

/** Every experience, for the home cards (all four are READY there). */
export const experienceCards = all;

/** The blocks published on /experiences: conditional ones only once confirmed. */
export const experiences = all.filter((e) => !e.conditional || site.confirmed[e.conditional]);

/** Where a home card leads: its block if published, otherwise the READY alternative. */
export function experienceHref(e: Experience): string {
  if (e.conditional && !site.confirmed[e.conditional]) return "/private-chef";
  return `/experiences#${e.slug}`;
}

export const experiencesPage = {
  seo: {
    title: "Private Dining & Culinary Experiences | Chef Ray Gennaro",
    description:
      "Explore private dinners, celebrations, cooking lessons and special culinary gatherings with Connecticut chef Ray Gennaro.",
  },
  eyebrow: "Experiences",
  lines: ["Every table has", "its own story."] as [string, string],
  intro:
    "Dinner for a few friends. A birthday worth lingering over. A kitchen filled with people learning something new. The right meal has a way of becoming part of the memory.",
  intro2: "Tell us what you want the evening to feel like. We can build from there.",
  end: {
    lines: ["Not sure which", "one fits?"] as [string, string],
    body: "That's fine. Tell us what you're planning in your own words. The first step is a conversation, not choosing a package.",
    cta: "Tell us about it",
  },
} as const;
