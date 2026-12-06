// The four ways to have Chef Ray cook for you. PENDING: services, scales and
// notice periods are carried over from the template until Ray confirms them;
// no price is published until he sets his own.

import type { PlateTone } from "@/components/ui/Plate";

export type Experience = {
  slug: string;
  numeral: string;
  name: string;
  kicker: string;
  /** one line for the home page card */
  teaser: string;
  summary: string;
  body: string[];
  includes: string[];
  scale: string;
  notice: string;
  /** how this experience is priced. PENDING: no figure is published until
   * Ray sets his own prices (docs/FACTS_PENDING.md #6). */
  from: string;
  /** what the written proposal covers */
  priceNote: string;
  /** what the place needs to have, in plain terms */
  venue: string[];
  plate: { label: string; tone: PlateTone; slot?: string; src?: string; alt: string };
};

export const experiences: Experience[] = [
  {
    slug: "the-private-table",
    numeral: "I",
    name: "The Private Table",
    kicker: "In your residence",
    teaser: "Your dining room, run like the best restaurant you have never been able to book.",
    summary:
      "One table, one night, one menu that will not exist again. The chef takes the kitchen for the afternoon; you keep the dining room and every one of your guests.",
    body: [
      "The menu starts with a phone call about people, not food: who is coming, what they always order, what they secretly never would. The dishes are written around the answers.",
      "On the night the team works out of sight, serves without hovering and hands the kitchen back spotless. What stays behind is a printed card at every place, so the evening can be remembered course by course.",
    ],
    includes: [
      "A menu written for this table and this date",
      "Ingredients bought that week from producers the chef knows",
      "Cooks and servers, sized to the guest list",
      "A sommelier and paired wines, if you would like them",
      "A printed menu at every place",
    ],
    scale: "Two to twenty-four guests",
    notice: "Two to three weeks",
    from: "Quoted per evening",
    priceNote: "The written proposal prices the menu, ingredients, cooking, service and clean-up, with wine, rentals and extra staff as separate lines.",
    venue: [
      "A working stove and oven, and a little counter space",
      "Access for the team about three hours before guests arrive",
      "Plates, glasses and linen, or they are brought in",
    ],
    plate: { label: "The first course", tone: "ember", alt: "Chef Ray Gennaro plating the first course in a private home kitchen.", slot: "exp-private-table" },
  },
  {
    slug: "on-location",
    numeral: "II",
    name: "On Location",
    kicker: "Outdoors · Events · Venues without a kitchen",
    teaser: "A lawn, a tent, a firehouse bay: wherever the guests are, the kitchen follows.",
    summary:
      "Where there is no kitchen, the menu is a logistics plan first. Burners, chafing dishes, ice and spares are packed before the first guest arrives, so the table never finds out what it took.",
    body: [
      "Outdoor parties, fundraisers and events at venues without a kitchen are planned as one operation: what is cooked ahead, how it travels, how it is held hot, who serves, and a second plan for anything the weather can spoil.",
      "The chef works with your planner or venue as part of the crew, from one afternoon on a lawn to a full evening under a tent.",
    ],
    includes: [
      "A written plan for the site: power, cover, set-up and service",
      "A menu built to travel and to hold",
      "Cooking and serving equipment brought in",
      "A team sized to the guest list",
      "One point of contact for your planner or venue",
    ],
    scale: "By arrangement",
    notice: "Four weeks or more",
    from: "Quoted per event",
    priceNote: "The written proposal prices the menu, the team, equipment, transport and set-up, each as its own line.",
    venue: [
      "Cover for the cooking line: a tent, a pavilion or a bay",
      "Power on site, or room for the team to bring it",
      "Access for the team about three hours before guests arrive",
    ],
    plate: { label: "Service, under canvas", tone: "tide", alt: "Chef Ray Gennaro serving from chafing dishes under a tent, a sunlit lawn behind him.", slot: "exp-island-water" },
  },
  {
    slug: "the-kitchen-lessons",
    numeral: "III",
    name: "The Kitchen Lessons",
    kicker: "Private cooking classes",
    teaser: "An afternoon at your own counter, flour to the elbows.",
    summary:
      "A private class in your kitchen: pasta rolled and cut by hand, fish cooked over fire, a sauce built properly from the pan. It ends with everyone sitting down to what they made.",
    body: [
      "Classes are for a family, a handful of friends or a team that would rather cook together than book another restaurant. Nobody needs to be good at it; the plan follows whoever turns up.",
      "Each guest leaves with printed recipes and the one thing a recipe cannot teach: the feel of a dough that is ready.",
    ],
    includes: [
      "A class planned around who is cooking",
      "Ingredients and every specialist tool",
      "Dinner at the end, made by the class",
      "Printed recipes for every guest",
    ],
    scale: "One to twelve participants",
    notice: "Two weeks",
    from: "Quoted per class",
    priceNote: "The written proposal prices the class, every ingredient and tool, and the dinner at the end, with wine and larger groups as separate lines.",
    venue: [
      "A counter long enough for everyone to stand at",
      "A stove and an oven; a pasta table or machine is brought in",
      "No more than twelve cooks, so everyone actually cooks",
    ],
    plate: { label: "Flour, eggs, hands", tone: "linen", alt: "Chef Ray Gennaro guiding a guest's hands shaping fresh pasta at a marble counter.", slot: "exp-kitchen-lessons" },
  },
  {
    slug: "the-occasion",
    numeral: "IV",
    name: "The Occasion",
    kicker: "Celebrations · Launches · Hosted evenings",
    teaser: "Milestones up to eighty guests, run like a dinner for eight.",
    summary:
      "Big birthdays, engagements, anniversaries, a dinner for the people who built the company. The bigger the night, the more planning it takes to keep it feeling small.",
    body: [
      "A large evening is choreography: courses timed around the speeches, a team that moves without being noticed, plates that reach the far end of the table as hot as the near one.",
      "The chef plans it with you or with your planner, scales the kitchen, service and rentals to the guest list, and keeps one rule throughout: it should still feel like someone's home.",
    ],
    includes: [
      "Menu design, with a tasting if you would like one",
      "Kitchen, service and rentals, all in one proposal",
      "Coordination with your planner and venue",
      "Seated, shared or standing service",
    ],
    scale: "Up to eighty guests",
    notice: "Four weeks or more",
    from: "Quoted per event",
    priceNote: "The written proposal prices the menu, kitchen team and service staff, with rentals, tenting, bar service and a menu tasting itemised.",
    venue: [
      "A kitchen, or space and power for a temporary one",
      "Room for the service team to work out of sight",
      "A site visit or a floor plan at least three weeks ahead",
    ],
    plate: { label: "The long table", tone: "smoke", alt: "Guests seated along a long marble counter at one of Chef Ray Gennaro's evenings.", slot: "exp-occasion" },
  },
];
