// Words for the home page, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "01. HOME"). The section order is fixed by the design system: hero,
// premise, chef in motion, experiences, food, story, process, finale.
// Change wording in the deck first, then here.

export const home = {
  seo: {
    title: "Chef Ray Gennaro | Private Chef & Dining in Connecticut",
    description:
      "Discover intimate private dining, custom menus and chef-led gatherings with Chef Ray Gennaro, rooted in New Haven's Italian-American food tradition.",
  },

  hero: {
    eyebrow: "Chef Ray Gennaro · Connecticut",
    lines: ["A table worth", "gathering around."] as [string, string],
    deck: "Private dining shaped by the people at the table. Italian-American roots, seasonal cooking, and the warmth of being welcomed into a kitchen that feels like home.",
    primary: { href: "/inquire", label: "Plan an evening" },
    secondary: { href: "/chef", label: "Meet Ray" },
    caption: "Ray, at work.",
    scrollCue: "Discover the table",
  },

  premise: {
    eyebrow: "The feeling",
    lines: ["Come hungry.", "Stay awhile."] as [string, string],
    body: [
      "Some meals are worth going out for. Others are worth staying in for. The ones you remember usually have less to do with the room than with the people around the table.",
      "Chef Ray Gennaro brings years of working in New Haven-area kitchens to private gatherings, building meals around the occasion, the ingredients, and the way you want your guests to feel.",
    ],
    pull: "The best seat is the one where you can enjoy your own party.",
    cta: { href: "/experiences", label: "Discover the experiences" },
  },

  motion: {
    eyebrow: "The person behind the plates",
    lines: ["Good cooking", "is personal."] as [string, string],
    body: "You can see it in the way Ray handles a pan, finishes a dish, and talks to the people he's cooking for. The food matters. So does the feeling in the room.",
    videoLabel: "An evening with Ray",
    cta: { href: "/chef", label: "His story" },
  },

  experiences: {
    eyebrow: "Ways to gather",
    lines: ["One chef. A thousand", "reasons to set the table."] as [string, string],
    intro: "Every gathering starts somewhere different. These are a few of the ways Ray can be part of yours.",
    cta: { href: "/experiences", label: "All experiences" },
  },

  food: {
    eyebrow: "The food",
    lines: ["Familiar roots.", "Room to surprise you."] as [string, string],
    body: "Ray's cooking begins with the Italian-American food he grew up around. From there, the occasion and ingredients lead the way. Think a long pasta course, fresh seafood, a pan coming off the heat at just the right moment, and a dessert nobody wants to share.",
    note: "The menus on this site are examples of an approach, not a fixed list of dishes or a quotation.",
    cta: { href: "/menus", label: "Browse sample menus" },
  },

  story: {
    eyebrow: "Meet Ray",
    lines: ["From a family kitchen", "to your table."] as [string, string],
    body: [
      "Ray started cooking in his family's New Haven restaurant when he was young. The rhythm of service, the generosity of Italian-American family meals, and the discipline of professional kitchens shaped the way he cooks today.",
      "His career has taken him through restaurants, private dining and teaching. What connects it all is simple: make good food, pay attention to the details, and make people feel welcome.",
    ],
    cta: { href: "/chef", label: "Read Ray's story" },
  },

  process: {
    eyebrow: "From the first conversation",
    lines: ["A good evening starts", "long before dinner."] as [string, string],
    intro: "You don't need to arrive with a finished plan. Just tell us what you are imagining.",
    cta: { href: "/inquire", label: "Start planning" },
  },

  finale: {
    eyebrow: "Your next gathering",
    lines: ["Give everyone something", "to talk about tomorrow."] as [string, string],
    body: "The milestone matters. The company matters. And a really good dinner has a way of making both feel a little more special.",
    primary: { href: "/inquire", label: "Plan an evening" },
    secondary: { href: "/questions", label: "Ask a question" },
  },
} as const;

// Copy deck, global: the shared inquiry close used at the foot of inner pages.
export const sharedClose = {
  eyebrow: "The next gathering",
  lines: ["Tell us what you", "have in mind."] as [string, string],
  body: "A date, a place, a reason to gather. You bring the idea. We will start with a conversation.",
  primary: { href: "/inquire", label: "Plan an evening" },
} as const;
