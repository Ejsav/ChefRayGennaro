import type { SourceId } from "@/content/research";
import type { PlateTone } from "@/components/ui/Plate";

// Service landing pages: /weddings and /destination-dining (flagship
// directive of 2026-12-10). Both are written as honest invitations. Nothing
// here claims weddings as an established line of business, a wedding of any
// particular size, staff, rentals, venues, travel or yacht service. Historical
// facts are attributed to their source (content/research.ts) and told as
// history. No photograph is captioned as a wedding or as a paid engagement.

export type ServiceSection = {
  id: string;
  eyebrow: string;
  heading: string;
  body: string[];
  list?: { heading: string; items: string[] };
  plate?: { label: string; tone: PlateTone; slot: string; alt: string };
  sources?: SourceId[];
};

export type ServiceLanding = {
  path: string;
  /** Breadcrumb and JSON-LD service name */
  name: string;
  seo: { title: string; description: string };
  eyebrow: string;
  lines: [string, string];
  intro: string;
  intro2: string;
  lead: { label: string; tone: PlateTone; slot: string; alt: string };
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  sections: ServiceSection[];
  share: { heading: string; intro: string; items: string[] };
  audience: { heading: string; body: string };
  faqs: { q: string; a: string }[];
  close: { lines: [string, string]; body: string; cta: string };
};

export const weddings: ServiceLanding = {
  path: "/weddings",
  name: "Weddings & Celebrations",
  seo: {
    title: "Rehearsal Dinners & Weddings in Connecticut | Chef Ray Gennaro",
    description:
      "Rehearsal dinners, welcome dinners, intimate weddings and milestone celebrations cooked by Chef Ray Gennaro, a private chef raised in his family's New Haven restaurant kitchens.",
  },
  eyebrow: "Weddings & Celebrations",
  lines: ["The meals that gather", "everyone together"],
  intro:
    "Rehearsal dinners, welcome dinners and intimate weddings are often the meals your guests remember longest. Chef Ray cooks them the way he learned in his family's restaurant kitchens, with a menu written for the occasion and the people at the table.",
  intro2:
    "Planning a larger wedding? Tell Chef Ray the date, the setting and the guest count. He'll tell you honestly how he could help and what else the day would need.",
  lead: { label: "Service under a tent", tone: "linen", slot: "weddings-lead", alt: "Chef Ray Gennaro serving from a row of chafing dishes under a tent, a sunlit lawn behind him." },
  primary: { href: "/inquire?service=wedding&from=/weddings", label: "Discuss Your Wedding" },
  secondary: { href: "/menus", label: "See Sample Menus" },
  sections: [
    {
      id: "occasions",
      eyebrow: "The occasions",
      heading: "From the rehearsal dinner to the last toast",
      body: [
        "A wedding is rarely one meal. There's the dinner the night before, the welcome for guests who traveled, the celebration itself and the family gathering that follows. Chef Ray can cook one of them or several, each planned around the setting and the number of guests.",
      ],
      list: {
        heading: "Occasions to talk about",
        items: [
          "Rehearsal dinners",
          "Welcome dinners for arriving guests",
          "Intimate weddings and elopement dinners",
          "Engagement parties and showers",
          "Anniversaries and vow renewals",
          "Family meals across a wedding weekend",
        ],
      },
    },
    {
      id: "menu",
      eyebrow: "The menu",
      heading: "A menu written for the two of you",
      body: [
        "Menus start from the Italian-American cooking Chef Ray grew up with in his father's New Haven kitchens and go wherever your celebration leads. That might mean seafood laid out for the table, pasta passed family-style or a seated dinner of several courses.",
        "Dishes you love, family recipes you want honored and every dietary need among your guests are part of the first conversation.",
      ],
      plate: { label: "Seafood for the table", tone: "tide", slot: "weddings-table", alt: "A seafood platter of lobster, oysters and shrimp on ice, with lemon wedges and cups of red sauce." },
    },
    {
      id: "larger",
      eyebrow: "Larger gatherings",
      heading: "Planning around a bigger guest list",
      body: [
        "For a larger celebration, the format matters as much as the menu. A buffet or family-style service can suit a full room, and a seated dinner can suit a smaller one.",
        "Anything beyond the cooking, such as rentals, extra service staff or timing with your venue, is discussed with you and set out in your proposal where it can be arranged. You'll know what is included, and what isn't, before you confirm anything.",
      ],
      plate: { label: "A full room at dinner", tone: "smoke", slot: "weddings-room", alt: "A full banquet room of guests at round tables, mid-meal." },
    },
  ],
  share: {
    heading: "What to tell Chef Ray",
    intro: "You don't need every answer to start. These details help him reply with something useful.",
    items: [
      "The date, or a range of dates",
      "The venue or property and its kitchen",
      "An estimated guest count",
      "The style of service you imagine",
      "Your planner or coordinator, if you have one",
      "Dietary needs and allergies",
    ],
  },
  audience: {
    heading: "For couples, families and planners",
    body: "Couples, parents planning on their behalf, wedding planners and venue coordinators are all welcome to write. Chef Ray will coordinate timing and logistics with whoever is managing the day, and the proposal sets out who handles what.",
  },
  faqs: [
    {
      q: "Can Chef Ray cook our rehearsal dinner at home?",
      a: "Yes. A rehearsal dinner or a welcome dinner at your home, or at the property where the wedding weekend takes place, suits the way Chef Ray works. Share the date, the setting and the guest count, and he'll follow up about the menu and the format.",
    },
    {
      q: "Does Chef Ray cater full weddings?",
      a: "It depends on the size, the setting and what the day needs. Rehearsal dinners, welcome dinners and intimate weddings suit the way he works. For a larger wedding, share the guest count and the venue and he'll tell you honestly whether, and how, he can help.",
    },
    {
      q: "Can Chef Ray work with our planner or venue?",
      a: "Yes. Planning can run through your planner or venue coordinator, and your proposal sets out who is responsible for what.",
    },
    {
      q: "How far ahead should we get in touch?",
      a: "As early as you can. Nothing is reserved until a proposal is agreed, so it helps to write as soon as you have a date or a range of dates.",
    },
    {
      q: "How is a wedding or celebration priced?",
      a: "Each one is priced individually, based on the menu, the guest count, the service and the setting. Pricing is discussed with you and set out in a proposal before anything is confirmed.",
    },
  ],
  close: {
    lines: ["Tell Chef Ray", "about your celebration"],
    body: "The date, the setting and a rough guest count are enough to begin. He'll follow up personally.",
    cta: "Discuss Your Wedding",
  },
};

export const destinationDining: ServiceLanding = {
  path: "/destination-dining",
  name: "Destination Dining",
  seo: {
    title: "Destination Private Chef for Waterfront Homes | Chef Ray Gennaro",
    description:
      "A private chef for waterfront homes, vacation properties, retreats and distinctive settings. Chef Ray Gennaro is based in New Haven, Connecticut, and destination inquiries are welcome.",
  },
  eyebrow: "Destination Dining",
  lines: ["A private table,", "wherever you gather"],
  intro:
    "A summer house on the water, a property you've taken for the week, a retreat or a setting with a story of its own. Some of the best occasions begin with the place, and the food should feel as though it belongs there.",
  intro2:
    "Chef Ray is based in New Haven, Connecticut. Every destination is considered on its own terms, and he'll tell you plainly what's possible before anything is planned.",
  lead: { label: "On the water", tone: "tide", slot: "destination-lead", alt: "Chef Ray Gennaro, smiling, seated aboard a boat beside a varnished wooden mast, with open water and a wooded shoreline behind him." },
  primary: { href: "/inquire?service=destination&from=/destination-dining", label: "Discuss a Destination" },
  secondary: { href: "/experiences", label: "Explore Experiences" },
  sections: [
    {
      id: "history",
      eyebrow: "Beyond his own kitchen",
      heading: "Cooking where the occasion is",
      body: [
        "Chef Ray's work has long reached past the dining room. The New Haven Register reported that after his restaurant years he cooked privately for clients around the country, and that in 2021 he developed a private-island dining concept off Long Island.",
        "That's history rather than a standing offer. What it shows is how he approaches a setting. The place comes first, and the menu is built around it.",
      ],
      sources: ["register"],
    },
    {
      id: "menu",
      eyebrow: "The menu",
      heading: "Food that suits the setting",
      body: [
        "A waterfront table calls for seafood, and Chef Ray's Italian-American cooking has plenty of it. A mountain house or a winter retreat calls for something else. Menus are written once he knows the place, the season and the people around the table.",
        "Sourcing depends on where you are, so it's planned with the kitchen, the local markets and the timing in mind.",
      ],
      plate: { label: "From the sea", tone: "tide", slot: "destination-sea", alt: "A lobster tail and two shrimp over ribbons of pasta in a pale sauce, with parsley." },
    },
    {
      id: "planning",
      eyebrow: "Planning",
      heading: "Worked out before it's promised",
      body: [
        "A destination raises practical questions that a dinner at home doesn't. How guests and supplies reach the place, what the kitchen can handle, how long the stay lasts and what local rules apply all shape what's possible.",
        "Those questions are answered with you first. Travel, timing and any extra help are then set out in a proposal, so nothing is assumed and nothing is promised that can't be delivered.",
      ],
    },
  ],
  share: {
    heading: "What Chef Ray will want to know",
    intro: "Describe the setting as fully as you can. The more he knows, the more useful his reply.",
    items: [
      "Where the setting is and how people reach it",
      "The kitchen and its equipment",
      "The number of guests and the length of the stay",
      "Your dates, or a range of dates",
      "The kind of meals you imagine",
      "Any local requirements you already know about",
    ],
  },
  audience: {
    heading: "For hosts and the people who plan for them",
    body: "Hosts and families are welcome to write directly, and so are the people who arrange things on their behalf, including assistants, house and estate managers, family offices, concierges, event planners and charter representatives. Tell Chef Ray who is coordinating and the best way to reach them.",
  },
  faqs: [
    {
      q: "Will Chef Ray travel?",
      a: "Destination inquiries are welcome and each is considered individually. Share the place, the dates and the number of guests, and he'll tell you what's possible.",
    },
    {
      q: "Does Chef Ray cook on boats?",
      a: "In a 2024 Instagram post, Chef Ray offered his private-chef service \"on land or at sea.\" Whether a particular boat works today depends on its galley, the guests and the plan, so describe it in your inquiry and it will be discussed with you.",
    },
    {
      q: "Can an assistant or manager make the inquiry?",
      a: "Yes. Many occasions are arranged by someone other than the host. Name the person coordinating in the inquiry, and Chef Ray will work with them directly.",
    },
    {
      q: "How is a destination event priced?",
      a: "Individually. The menu, the guest count, travel, the length of the stay and the service all shape the proposal, which is agreed before anything is confirmed.",
    },
  ],
  close: {
    lines: ["Tell Chef Ray", "where you'll be gathering"],
    body: "The place, the dates and the number of guests are enough to begin. He'll follow up personally.",
    cta: "Discuss a Destination",
  },
};
