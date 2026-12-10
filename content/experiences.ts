// The five experiences (flagship directive of 2026-12-10): private dining,
// weddings and celebrations, destination dining, private events, and cooking
// lessons. The first four are the home cards; weddings and destination dining
// also have pages of their own (content/services.ts).
// No prices, guest counts, team sizes or notice periods are published: the
// deck forbids them until Ray approves them in writing. Services the record
// does not establish as standing offers (weddings beyond a celebration
// dinner, travel, events at scale) are written as invitations to discuss,
// never as confirmed capabilities.

import type { PlateTone } from "@/components/ui/Plate";
import { site } from "@/lib/site";

export type Experience = {
  slug: string;
  numeral: string;
  name: string;
  /** home card */
  card: { description: string; link: string };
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
  /** the value the inquiry's service field is pre-set to */
  inquiry: "dinner" | "celebration" | "wedding" | "event" | "lesson" | "destination";
  /** a page of its own, where the full story is told */
  page?: { href: string; label: string };
  /** CONDITIONAL in the deck: needs an operational confirmation from Ray */
  conditional?: keyof typeof site.confirmed;
  plate: { label: string; tone: PlateTone; slot?: string; alt: string };
};

const all: Experience[] = [
  {
    slug: "private-table",
    numeral: "I",
    name: "Private Dining",
    card: {
      description: "A multi-course dinner in your home, a vacation house or a private estate, planned around your guests.",
      link: "Explore Private Dining",
    },
    eyebrow: "At home or wherever you're staying",
    headline: "A restaurant-quality dinner at your own table",
    lead: "Invite the people you want around the table and leave the cooking, the service and the kitchen to Chef Ray.",
    body: [
      "Chef Ray writes the menu around your guests, the season and the occasion, then cooks it in your kitchen, so you spend the evening at the table rather than at the stove.",
      "The Hartford Courant described him bringing his own equipment, setting the table and leaving the kitchen as clean as he found it. Before anything is confirmed, you receive a proposal that sets out the menu, the service and the practical details.",
    ],
    forWhom: "Hosts who would rather stay in, whether it's dinner for a few friends, a family milestone, a date night or guests at a house you've taken for the season.",
    begins: "Share the date, the town and roughly how many guests. Chef Ray follows up to talk through the menu, and a proposal sets out the details before anything is confirmed.",
    detailsHeading: "What to expect",
    details: [
      "Your own space, with no reservations and no restaurant noise",
      "A menu written for your guests and the occasion",
      "Professional preparation and service in your kitchen",
      "Allergies and dietary needs discussed before the menu is set",
      "A clear proposal before you book",
    ],
    cta: "Plan a Private Dinner",
    inquiry: "dinner",
    plate: { label: "Finishing at the table", tone: "linen", slot: "exp-private-table", alt: "Chef Ray Gennaro finishing bowls of soup at a set dining table in a home." },
  },
  {
    slug: "celebrations",
    numeral: "II",
    name: "Weddings & Celebrations",
    card: {
      description: "Rehearsal and welcome dinners, intimate weddings, anniversaries and family milestones.",
      link: "Explore Weddings & Celebrations",
    },
    eyebrow: "For the occasions people remember",
    headline: "Make the food part of the memory",
    lead: "Rehearsal dinners, welcome dinners, intimate weddings, engagement parties, anniversaries and family milestones, each with a menu built around the occasion.",
    body: [
      "The best celebrations feel easy for the guests and for the hosts. Planning starts with the occasion, the setting, the guest list and the kind of meal you want to share.",
      "A seated dinner, family-style platters or a relaxed buffet is chosen to suit the space and the day. Any extra help, rentals or services are discussed with you and included in your proposal where available.",
    ],
    forWhom: "Couples, families and planners arranging a wedding-weekend dinner, an intimate wedding or a milestone worth gathering for.",
    begins: "Start with the occasion, the setting and an estimated guest count. The format and the service are worked out with you, and with your planner if you have one, then set out in a proposal.",
    detailsHeading: "Planned around your occasion",
    details: [
      "The occasion and the atmosphere you want",
      "Menu direction and dietary needs",
      "A seated, family-style or buffet service",
      "Coordination with your venue or planner",
      "A personalized proposal and schedule",
    ],
    cta: "Plan a Celebration",
    inquiry: "celebration",
    page: { href: "/weddings", label: "Explore Weddings & Celebrations" },
    plate: { label: "Under the tent", tone: "linen", slot: "exp-occasion", alt: "Chef Ray Gennaro serving from chafing dishes under a tent, a sunlit lawn behind him." },
  },
  {
    slug: "beyond-the-usual-table",
    numeral: "III",
    name: "Destination Dining",
    card: {
      description: "A waterfront house, an island, a vacation property or a setting farther from home. Tell Chef Ray where.",
      link: "Explore Destination Dining",
    },
    eyebrow: "Travel and distinctive settings",
    headline: "A private table, wherever you're gathering",
    lead: "A summer house on the water, a property you've taken for a week or a setting with a story of its own. Some of the best occasions begin with the place.",
    body: [
      "Chef Ray's work has long reached beyond his own kitchen. The New Haven Register reported that he cooked privately for clients around the country, and in 2021 he developed a private-island dining concept off Long Island.",
      "Every destination is planned on its own terms. The kitchen, sourcing, travel and timing are worked out with you before a proposal is offered.",
    ],
    forWhom: "Hosts, families, planners and estate or house managers with a setting in mind beyond an ordinary dining room.",
    begins: "Describe the place, the dates, how guests reach it and what the kitchen offers. Chef Ray will tell you what's possible and how he would approach it.",
    detailsHeading: "What Chef Ray will want to know",
    details: [
      "The setting and how people reach it",
      "The kitchen and service facilities",
      "The number of guests and the length of the stay",
      "Dates, travel and any local requirements",
    ],
    cta: "Discuss a Destination",
    inquiry: "destination",
    page: { href: "/destination-dining", label: "Explore Destination Dining" },
    plate: { label: "On the water", tone: "tide", slot: "exp-island-water", alt: "Chef Ray Gennaro, smiling, seated aboard a boat with open water behind him." },
  },
  {
    slug: "private-events",
    numeral: "IV",
    name: "Private Events",
    card: {
      description: "Executive dinners, retreats, private parties and hospitality for guests you want to look after.",
      link: "Explore Private Events",
    },
    eyebrow: "Hospitality for your guests",
    headline: "Dinner that does the hosting for you",
    lead: "An executive dinner, a team or family retreat, a private party or a weekend of guests at a house you've taken.",
    body: [
      "When the guests matter, the food sets the tone. Chef Ray plans a menu and a service format around the purpose of the gathering, the schedule and the space.",
      "From a plated dinner for a board to a buffet for a full room, the scale, staffing and practical details are discussed openly and set out in a proposal before anything is confirmed.",
    ],
    forWhom: "Companies, executive assistants, family offices, house managers and hosts arranging hospitality for guests.",
    begins: "Share the purpose of the event, the date, the location and an estimated guest count. Chef Ray follows up with questions and a proposal.",
    detailsHeading: "Planned around the occasion",
    details: [
      "A plated dinner, family-style service or a buffet",
      "Single evenings or meals across a multi-day stay",
      "Dietary needs gathered from every guest in advance",
      "One point of contact from first call to cleanup",
    ],
    cta: "Plan a Private Event",
    inquiry: "event",
    plate: { label: "A buffet, laid out", tone: "smoke", slot: "exp-private-events", alt: "Chef Ray Gennaro, smiling, setting out a long buffet of salads and trays in a bright function room." },
  },
  {
    slug: "cooking-with-ray",
    numeral: "V",
    name: "Cooking Lessons",
    card: {
      description: "Learn Italian techniques in your own kitchen, then sit down to what you made.",
      link: "Explore Cooking Lessons",
    },
    eyebrow: "Learn by doing",
    headline: "Get your hands in the flour",
    lead: "A private lesson in your own kitchen for friends, family or a small group.",
    body: [
      "A lesson turns dinner into something everyone takes part in. Chef Ray shows you how, explains why and lets you try, and then you sit down together to eat what you made.",
      "Private lessons are arranged individually. Public demonstrations at Consiglio's in New Haven are booked directly with Consiglio's, and the dates are on the Classes page.",
    ],
    forWhom: "Friends, families, teams and groups who would rather cook than be cooked for, at any skill level.",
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
];

/** The four home cards: the reasons people hire Chef Ray. Lessons have their own home section. */
export const experienceCards = all.slice(0, 4);

/** The blocks published on /experiences: conditional ones only once confirmed. */
export const experiences = all.filter((e) => !e.conditional || site.confirmed[e.conditional]);

/** Where a home card leads: its own page if it has one, otherwise its block on /experiences. */
export function experienceHref(e: Experience): string {
  if (e.conditional && !site.confirmed[e.conditional]) return "/private-chef";
  return e.page?.href ?? `/experiences#${e.slug}`;
}

export const experiencesPage = {
  seo: {
    title: "Private Dining, Weddings, Events & Destination Dining | Chef Ray Gennaro",
    description:
      "Private dinners, weddings and celebrations, private events, destination dining and cooking lessons with Chef Ray Gennaro. Every menu is written for the occasion.",
  },
  eyebrow: "Experiences",
  lines: ["Private dining, celebrations", "and destination events"] as [string, string],
  intro:
    "A dinner at home, a wedding weekend, a gathering at a house by the water or an evening of hospitality for your guests. Every menu is written for the occasion, and planning starts with a short conversation.",
  intro2: "Pricing depends on the menu, the guest count, the location and the service. Your proposal sets it out before anything is confirmed.",
  end: {
    lines: ["Not sure which", "one fits?"] as [string, string],
    body: "Describe your occasion in your own words. Chef Ray will help you choose the right format.",
    cta: "Plan Your Event",
  },
} as const;
