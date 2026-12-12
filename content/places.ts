// Where We Cook, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "05. WHERE WE COOK INDEX" to "11. PRIVATE ISLANDS").
//
// Connecticut is READY. Every other place is CONDITIONAL: its page is not
// published (it answers 404, is left out of the sitemap and is never linked)
// until Ray confirms that service area and Eric flips the matching switch in
// site.confirmed (lib/site.ts).

import type { PlateTone } from "@/components/ui/Plate";
import { site } from "@/lib/site";

export type Place = {
  slug: string;
  name: string;
  /** CONDITIONAL in the deck: the confirmation this page waits for */
  conditional?: keyof typeof site.confirmed;
  seo: { title: string; description: string };
  eyebrow: string;
  lines: [string, string];
  deck: string;
  sections: { heading: string; body: string[]; labels?: string[] }[];
  cta: string;
  faqs: { q: string; a: string }[];
  /** the inquiry's "What are you thinking about?" value */
  inquiry: "dinner" | "destination";
  plate?: { tone: PlateTone; label: string; alt: string; slot: string };
};

const all: Place[] = [
  {
    slug: "connecticut",
    name: "Connecticut",
    seo: {
      title: "Italian-American Private Chef in Connecticut | Chef Ray Gennaro",
      description:
        "Chef Ray Gennaro is a private chef based in New Haven, Connecticut, cooking private dinners, celebrations, private events, lessons and catering across the state. Plan your event with him.",
    },
    eyebrow: "Private chef · Connecticut",
    lines: ["A private chef", "for Connecticut"],
    deck: "Private dinners, celebrations, private events, cooking lessons and catering, at home or wherever you gather in the state, from a chef raised in New Haven's Italian-American restaurant kitchens.",
    sections: [
      {
        heading: "Raised in New Haven's kitchens",
        body: [
          "Chef Ray grew up in his family's Italian-American restaurant kitchens in New Haven, cooked in restaurants across Connecticut and now runs his own private dining business, Chef Ray's Gourmet.",
          "A private dinner turns your own home into the setting. Planning starts with your guests, the food and how you want the evening to feel.",
        ],
      },
      {
        heading: "Planned around your setting",
        body: [
          "Every home, venue and kitchen is different, so equipment, service, dietary needs and timing are discussed with you before anything is confirmed.",
        ],
      },
      {
        heading: "Occasions people plan",
        body: [],
        labels: ["Dinner with friends", "Birthdays and anniversaries", "Rehearsal and welcome dinners", "Family celebrations", "Executive dinners", "Private cooking lessons", "Catering and trays"],
      },
      {
        heading: "How to begin",
        body: ["Tell Chef Ray the town, the date or a flexible window and an estimated guest count. He'll follow up to discuss the menu, availability and pricing."],
      },
    ],
    cta: "Plan Your Event",
    faqs: [
      { q: "Does Chef Ray cook outside New Haven?", a: "Yes. Chef Ray is based in New Haven and cooks across Connecticut. Share your town and venue, and he'll confirm availability and the practical details. Destination inquiries beyond the state are welcome too." },
      { q: "Can the menu accommodate dietary needs?", a: "Include every allergy and preference in your inquiry. What can be safely accommodated is discussed with you before the menu is agreed." },
      { q: "How much does a private chef cost in Connecticut?", a: "Pricing depends on your menu, guest count, location and service requirements. Share a few details about your event so Chef Ray can prepare a personalized proposal." },
    ],
    inquiry: "dinner",
    plate: { tone: "ember", label: "In the open air", alt: "Chef Ray Gennaro outdoors in daylight.", slot: "place-connecticut" },
  },
  {
    slug: "new-york-city",
    name: "New York City",
    conditional: "newYorkCity",
    seo: {
      title: "Private Chef for New York City Gatherings | Chef Ray Gennaro",
      description:
        "Ask Connecticut chef Ray Gennaro about an intimate dinner or special culinary gathering in New York City, subject to availability and travel arrangements.",
    },
    eyebrow: "By arrangement · New York City",
    lines: ["A private table", "in the city"],
    deck: "New York has no shortage of places to eat. Sometimes the occasion calls for a table of your own.",
    sections: [
      {
        heading: "Dinner on your terms",
        body: [
          "The best part of hosting at home is being fully present for the people you've invited. For an apartment, townhouse or private space in New York, start with the occasion and the kind of meal you want to share.",
          "If Ray is available for your date, a proposal can address the kitchen, building access, equipment, staffing and travel together with the food.",
        ],
      },
      {
        heading: "The space shapes the plan",
        body: ["Tell Chef Ray about the kitchen, service access and building rules. The practical details are part of planning a good evening."],
      },
    ],
    cta: "Ask about a New York dinner",
    faqs: [
      { q: "Is Ray based in New York City?", a: "No. Ray is based in Connecticut. New York requests are considered individually, subject to availability and practical arrangements." },
      { q: "What if the kitchen is small?", a: "Share details of the kitchen and building. We can discuss what type of menu or setup may be possible." },
    ],
    inquiry: "destination",
  },
  {
    slug: "hamptons",
    name: "The Hamptons",
    conditional: "hamptons",
    seo: {
      title: "Private Chef for Hamptons Gatherings | Chef Ray Gennaro",
      description: "Inquire about private dining for a Hamptons home or gathering with Chef Ray Gennaro, subject to travel and availability.",
    },
    eyebrow: "By arrangement · The Hamptons",
    lines: ["Let the long", "evening happen"],
    deck: "A house full of friends, a summer table, and food made for the company you're keeping.",
    sections: [
      {
        heading: "A gathering that feels like summer",
        body: [
          "Some houses are made for long dinners. If you're planning a special meal in the Hamptons, tell Chef Ray about your setting and the people you'll host. Availability, travel and service requirements are considered before a proposal is offered.",
        ],
      },
      {
        heading: "More conversation and less logistics",
        body: ["A clear plan covers kitchen facilities, sourcing, timing, staff and cleanup responsibilities so everyone understands the evening before it begins."],
      },
    ],
    cta: "Ask about a Hamptons gathering",
    faqs: [
      { q: "Do you offer multi-day stays?", a: "Multi-day and destination requests may be discussed individually. Nothing is confirmed until the scope and arrangements are agreed." },
      { q: "Can the menu use seasonal ingredients?", a: "Seasonal sourcing is a starting point. Specific ingredients depend on availability and the agreed menu." },
    ],
    inquiry: "destination",
  },
  {
    slug: "florida",
    name: "Florida",
    conditional: "florida",
    seo: {
      title: "Destination Private Dining in Florida | Chef Ray Gennaro",
      description: "Ask about a destination dinner or special gathering in Florida with Connecticut-based chef Ray Gennaro, subject to availability.",
    },
    eyebrow: "By arrangement · Florida",
    lines: ["A different place", "with the same good feeling"],
    deck: "A dinner worth bringing people together for, wherever the gathering happens.",
    sections: [
      {
        heading: "Tell Chef Ray about the setting",
        body: [
          "Planning a destination meal begins with the place, the date, the kitchen and the guests. If a Florida engagement is possible, any travel and service requirements will be included in a written proposal before arrangements are made.",
        ],
      },
      {
        heading: "The meal should fit the moment",
        body: ["Seasonal seafood, pasta, vegetables and the flavors your guests enjoy can all be part of the conversation. The menu itself is developed for the occasion."],
      },
    ],
    cta: "Ask about Florida availability",
    faqs: [
      { q: "Is Florida a regular service area?", a: "Ray is based in Connecticut. Florida requests are considered individually and are not guaranteed." },
      { q: "How are travel costs handled?", a: "Any applicable travel and accommodation costs are discussed in the proposal before booking." },
    ],
    inquiry: "destination",
  },
  {
    slug: "yachts",
    name: "On the water",
    conditional: "water",
    seo: {
      title: "Private Dining for Waterfront & Yacht Settings | Chef Ray Gennaro",
      description: "Discuss a distinctive waterfront or yacht dining idea with Chef Ray Gennaro. Travel, facilities and availability are assessed individually.",
    },
    eyebrow: "By arrangement · On the water",
    lines: ["A table with a view", "of the water"],
    deck: "Some settings make a meal feel entirely different. Tell Chef Ray what you're imagining.",
    sections: [
      {
        heading: "Every detail travels with the plan",
        body: [
          "Cooking in a waterfront or onboard setting can involve provisioning, access, equipment and service constraints. A realistic plan begins by understanding the site, the kitchen and the people responsible for it.",
        ],
      },
      {
        heading: "Begin with the practical details",
        body: ["Share the vessel or venue type, access arrangements, guest count, date and whether the experience takes place at dock or underway. We will determine whether the request can be accommodated."],
      },
    ],
    cta: "Ask about dining on the water",
    faqs: [
      { q: "Has Ray worked as a yacht chef?", a: "This website does not claim previous yacht employment. Onboard requests are reviewed individually before availability or capability is confirmed." },
      { q: "Can you provide staff onboard?", a: "Staffing and service scope depend on the location, facilities and specific arrangements. Please include requirements in your inquiry." },
    ],
    inquiry: "destination",
  },
  {
    slug: "private-islands",
    name: "Private islands",
    conditional: "islands",
    seo: {
      title: "Private Island Dining by Request | Chef Ray Gennaro",
      description: "Chef Ray Gennaro's private-dining history includes a private-island experience. Discuss future unusual-location dining requests individually.",
    },
    eyebrow: "Distinctive places · By arrangement",
    lines: ["Dinner, a little farther", "from everything"],
    deck: "A private island changes the setting, but the purpose of the meal stays beautifully familiar.",
    sections: [
      {
        heading: "An unusual setting requires thoughtful planning",
        body: [
          "Ray's private-dining history includes a private-island culinary experience reported by Connecticut media in 2021. It is one part of a career that has taken his cooking beyond the restaurant.",
          "New island or remote-location requests are reviewed individually. Access, facilities, sourcing, staffing and travel are considered before an engagement can be offered.",
        ],
      },
      {
        heading: "Start with where and when",
        body: ["Send the approximate location, the guest count, the dates and the kind of experience you have in mind. That is enough to begin a realistic conversation."],
      },
    ],
    cta: "Ask about a remote setting",
    faqs: [
      { q: "Are private island experiences available now?", a: "Availability is not advertised as guaranteed. Share the details and Ray can determine whether a new engagement is possible." },
      { q: "What should I include in the inquiry?", a: "The date, location, transport access, kitchen facilities, number of people and approximate schedule are especially helpful." },
    ],
    inquiry: "destination",
  },
];

/** Published places: Connecticut, plus any conditional place Ray has confirmed. */
export const places = all.filter((p) => !p.conditional || site.confirmed[p.conditional]);

export const placesIndex = {
  seo: {
    title: "Service Area: Connecticut and Destination Inquiries | Chef Ray Gennaro",
    description:
      "Chef Ray Gennaro is a private chef based in New Haven, Connecticut. He cooks across the state, and destination inquiries are welcome and considered individually.",
  },
  eyebrow: "Service area",
  lines: ["Based in Connecticut", "and open to destinations"] as [string, string],
  intro:
    "Chef Ray cooks across Connecticut, at home or wherever you gather. If your occasion is somewhere else, share the location and what you have in mind. Travel, timing and facilities are discussed with you before anything is confirmed.",
  tiles: [
    {
      title: "Connecticut",
      description: "Private dinners, celebrations, private events, lessons and catering across the state.",
      link: "Private Chef in Connecticut",
      href: "/private-chef/connecticut",
      show: true,
    },
    {
      title: "Destination Dining",
      description: "An estate, a waterfront home, a retreat or somewhere with a story of its own. Share the details, and Chef Ray will tell you what's possible.",
      link: "Explore Destination Dining",
      href: "/destination-dining",
      show: true,
    },
    {
      title: "On the water",
      description: "A distinctive setting requires extra planning. Let's start with the logistics and the idea.",
      link: "Discuss the setting",
      href: "/private-chef/yachts",
      show: site.confirmed.water,
    },
  ].filter((t) => t.show),
  close: {
    lines: ["Tell Chef Ray", "where you're gathering"] as [string, string],
    body: "Share the location, the occasion and an estimated guest count, and Chef Ray will follow up.",
    cta: "Plan Your Event",
  },
} as const;
