// The four experiences. First written from the approved copy deck
// (docs/ray-master), revised in the copy and conversion pass of 2026-12-09 so
// each block says what it is, who it's for, what to expect and how planning
// begins.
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
    name: "Private Dinners",
    card: {
      description: "Dinner in your home, with a menu created around your guests.",
      link: "Explore Private Dining",
    },
    eyebrow: "In your home",
    headline: "Restaurant-quality dining, at your own table.",
    lead: "Stay home, invite the people you love and let Chef Ray take care of dinner.",
    body: [
      "Chef Ray plans a menu around your guests, the season and the occasion, then cooks it in your kitchen, so you can spend the evening at the table instead of at the stove.",
      "Before anything is confirmed, you receive a proposal that sets out the menu, the service and the practical details.",
    ],
    forWhom: "Hosts who would rather stay in: dinner with friends, family, a date night or a few people worth cooking for.",
    begins: "Share the date, the town and roughly how many guests. Chef Ray follows up to talk through the menu, and a proposal sets out the details before anything is confirmed.",
    detailsHeading: "What you can expect",
    details: [
      "Your own space, with no reservations and no restaurant noise",
      "A menu created for your guests and the occasion",
      "Professional preparation in your kitchen",
      "More time with your guests",
      "Dietary needs discussed before the menu is set",
      "A clear proposal before you book",
    ],
    cta: "Plan a Private Dinner",
    inquiry: "dinner",
    plate: { label: "Finishing at the table", tone: "linen", slot: "exp-private-table", alt: "Chef Ray Gennaro finishing bowls of soup at a set dining table in a home." },
  },
  {
    slug: "celebrations",
    numeral: "II",
    name: "Celebrations & Gatherings",
    card: {
      description: "Birthdays, anniversaries and family milestones, with food at the center of the celebration.",
      link: "Explore Celebrations",
    },
    eyebrow: "For something worth celebrating",
    headline: "Make the food part of the memory.",
    lead: "Birthdays, anniversaries, family celebrations and milestones, with a menu built around the occasion.",
    body: [
      "The best celebrations feel easy for the guests and for the host. Planning starts with the occasion, the setting, the guest list and what you'd like to enjoy.",
      "From a seated dinner to a relaxed buffet, the format is chosen to suit your space. Any extra help, rentals or services are discussed with you and included in your proposal where available.",
    ],
    forWhom: "Birthdays, anniversaries, family milestones and any gathering where the host wants to enjoy it too.",
    begins: "Start with the occasion, the setting and an estimated guest count. The format and service are worked out with you and set out in a proposal.",
    detailsHeading: "Planned around your occasion",
    details: [
      "The occasion and the atmosphere you want",
      "Menu direction and dietary needs",
      "A seated or relaxed service style",
      "Coordination with your venue or planner if needed",
      "A personalized proposal and schedule",
    ],
    cta: "Plan a Celebration",
    inquiry: "celebration",
    plate: { label: "Under the tent", tone: "linen", slot: "exp-occasion", alt: "Chef Ray Gennaro serving from chafing dishes under a tent, a sunlit lawn behind him." },
  },
  {
    slug: "cooking-with-ray",
    numeral: "III",
    name: "Private Cooking Lessons",
    card: {
      description: "Learn Italian techniques in your own kitchen, then sit down to what you made.",
      link: "Explore Cooking Lessons",
    },
    eyebrow: "Learn by doing",
    headline: "Get your hands in the flour.",
    lead: "A private lesson in your own kitchen for friends, family or a small group.",
    body: [
      "A lesson turns dinner into something everyone takes part in. Chef Ray shows you how, explains why and lets you try, and then you sit down together to eat what you made.",
      "Private lessons are arranged individually. Public demonstrations at Consiglio's in New Haven are booked directly with Consiglio's; you'll find the dates on the Classes page.",
    ],
    forWhom: "Friends, families and groups who would rather cook than be cooked for, at any skill level.",
    begins: "Tell Chef Ray what you'd like to learn, who will be cooking and where. The format, date and location are confirmed with you individually.",
    detailsHeading: "Ideas for your lesson",
    details: [
      "Fresh pasta and foundational sauces",
      "Techniques for a confident home kitchen",
      "Seasonal dishes and group cooking",
      "A format suited to your group's skill level",
    ],
    cta: "Ask About a Private Lesson",
    inquiry: "lesson",
    plate: { label: "Around the counter", tone: "smoke", slot: "exp-kitchen-lessons", alt: "Chef Ray Gennaro cooking behind a marble counter while guests, seen from behind, gather on the other side." },
  },
  {
    slug: "beyond-the-usual-table",
    numeral: "IV",
    name: "Destinations & Unusual Settings",
    card: {
      description: "Have a destination or an unusual setting in mind? Share the idea and Chef Ray will let you know what's possible.",
      link: "Explore Special Settings",
    },
    eyebrow: "Travel and distinctive settings",
    headline: "Have somewhere different in mind?",
    lead: "A waterfront house, a special destination or an unusual space. Some events begin with the place.",
    body: [
      "Chef Ray's past private-dining work includes a private-island dining concept, reported by the New Haven Register in 2021. Whether a destination or unusual setting is possible today is discussed individually.",
      "Remote locations bring their own planning needs: kitchen facilities, sourcing, access and travel all need to be understood before anything is offered.",
    ],
    forWhom: "Anyone with a setting in mind beyond an ordinary home or dining room.",
    begins: "Describe the place, how guests reach it and what the kitchen offers. Whether it's a fit is discussed before anything is offered.",
    detailsHeading: "What Chef Ray will need to know",
    details: [
      "The setting and how people reach it",
      "Kitchen and service facilities",
      "Number of guests and length of the occasion",
      "Timing, travel and local practical requirements",
    ],
    cta: "Ask About a Destination",
    inquiry: "destination",
    conditional: "travel",
    plate: { label: "Somewhere different", tone: "tide", slot: "exp-island-water", alt: "Chef Ray Gennaro, smiling, seated aboard a boat with open water behind him." },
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
  lines: ["Private Dining &", "Culinary Experiences."] as [string, string],
  intro:
    "A private dinner at home, a celebration, a private cooking lesson or catering for a crowd. Every menu is created for your occasion, and planning starts with a short inquiry.",
  intro2: "Pricing depends on your menu, guest count, location and service requirements. Your proposal sets it out before anything is confirmed.",
  end: {
    lines: ["Not sure which", "one fits?"] as [string, string],
    body: "Describe your event in your own words. Chef Ray will help you choose the right format.",
    cta: "Request a Quote",
  },
} as const;
