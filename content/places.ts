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
      title: "Private Chef in Connecticut | Ray Gennaro",
      description:
        "Private dinners, gatherings and culinary instruction with New Haven-rooted chef Ray Gennaro in Connecticut. Discuss a custom experience.",
    },
    eyebrow: "Connecticut · Private chef",
    lines: ["Home is a good", "place to gather."],
    deck: "Private dining with the warmth of an Italian-American kitchen, right where you live.",
    sections: [
      {
        heading: "Connecticut is where Ray's story begins.",
        body: [
          "The food traditions of New Haven are part of Ray's cooking. So is the experience of restaurant service and the pleasure of feeding people in a room where everyone knows each other.",
          "A private dinner can turn a familiar space into the setting for a memorable night. The plan begins with the guests, the food and the way you want the evening to unfold.",
        ],
      },
      {
        heading: "The evening, made for your space.",
        body: [
          "Homes are different. Kitchens are different. That's why we discuss equipment, service needs, dietary considerations and timing before confirming the plan.",
        ],
      },
      {
        heading: "A reason to set the table.",
        body: [],
        labels: ["Dinner with friends", "Family celebrations", "A hands-on cooking experience"],
      },
      {
        heading: "Start in Connecticut.",
        body: ["Tell us where you'll gather, when you're thinking, and how many people are coming. We'll take it from there."],
      },
    ],
    cta: "Plan a Connecticut evening",
    faqs: [
      { q: "Can I ask about an event outside New Haven?", a: "Yes. Ray is based in Connecticut. Share the town and venue, and we can review availability and the practical details." },
      { q: "Can the menu accommodate dietary needs?", a: "Include all known allergies and preferences in your request. Menu possibilities are discussed individually before an engagement is confirmed." },
      { q: "Is there a set price?", a: "Every proposal depends on the menu, number of guests, service needs, travel and setting. We discuss costs before you make a commitment." },
    ],
    inquiry: "dinner",
    plate: { tone: "ember", label: "At the counter", alt: "Chef Ray Gennaro at work in a Connecticut kitchen.", slot: "food-pass" },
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
    lines: ["A private table", "in the city."],
    deck: "New York has no shortage of places to eat. Sometimes the occasion calls for a table of your own.",
    sections: [
      {
        heading: "Dinner on your terms.",
        body: [
          "The best part of hosting at home is being fully present for the people you've invited. For an apartment, townhouse or private space in New York, start with the occasion and the kind of meal you want to share.",
          "If Ray is available for your date, a proposal can address the kitchen, building access, equipment, staffing and travel together with the food.",
        ],
      },
      {
        heading: "The space shapes the plan.",
        body: ["Tell us about the kitchen, service access and building rules. The practical details are part of planning a good evening."],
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
    lines: ["Let the long", "evening happen."],
    deck: "A house full of friends, a summer table, and food made for the company you're keeping.",
    sections: [
      {
        heading: "A gathering that feels like summer.",
        body: [
          "Some houses are made for long dinners. If you're planning a special meal in the Hamptons, tell us about your setting and the people you'll host. Availability, travel and service requirements are considered before a proposal is offered.",
        ],
      },
      {
        heading: "More conversation. Less logistics.",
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
    lines: ["A different place.", "The same good feeling."],
    deck: "A dinner worth bringing people together for, wherever the gathering happens.",
    sections: [
      {
        heading: "Tell us about the setting.",
        body: [
          "Planning a destination meal begins with the place, the date, the kitchen and the guests. If a Florida engagement is possible, any travel and service requirements will be included in a written proposal before arrangements are made.",
        ],
      },
      {
        heading: "The meal should fit the moment.",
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
    lines: ["A table with a view", "of the water."],
    deck: "Some settings make a meal feel entirely different. Tell us what you're imagining.",
    sections: [
      {
        heading: "Every detail travels with the plan.",
        body: [
          "Cooking in a waterfront or onboard setting can involve provisioning, access, equipment and service constraints. A realistic plan begins by understanding the site, the kitchen and the people responsible for it.",
        ],
      },
      {
        heading: "Begin with the practical details.",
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
    lines: ["Dinner, a little farther", "from everything."],
    deck: "A private island changes the setting, but the purpose of the meal stays beautifully familiar.",
    sections: [
      {
        heading: "An unusual setting requires thoughtful planning.",
        body: [
          "Ray's private-dining history includes a private-island culinary experience reported by Connecticut media in 2021. It is one part of a career that has taken his cooking beyond the restaurant.",
          "New island or remote-location requests are reviewed individually. Access, facilities, sourcing, staffing and travel are considered before an engagement can be offered.",
        ],
      },
      {
        heading: "Start with where and when.",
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
    title: "Private Chef in Connecticut & Travel by Request | Chef Ray Gennaro",
    description:
      "Chef Ray Gennaro is based in Connecticut and considers private dining and culinary experiences in other settings by arrangement.",
  },
  eyebrow: "Place matters",
  lines: ["The right table can be", "almost anywhere."] as [string, string],
  intro:
    "Connecticut is home. If your occasion is somewhere else, tell us where and what you have in mind. Location, timing and facilities are part of the conversation before an engagement is confirmed.",
  tiles: [
    {
      title: "Connecticut",
      description: "From New Haven to the shoreline and beyond, home is where this story began.",
      link: "Private chef in Connecticut",
      href: "/private-chef/connecticut",
      show: true,
    },
    {
      title: "A special destination",
      description: "An estate, a waterfront home or a place with a story of its own. Share the details and we'll explore the possibilities.",
      link: "Ask about a destination",
      href: "/inquire?experience=destination",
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
    lines: ["Wherever the table is,", "the details matter."] as [string, string],
    body: "The location is only the beginning. Tell us about the company, the occasion and the kind of meal you want to share.",
    cta: "Ask about your location",
  },
} as const;
