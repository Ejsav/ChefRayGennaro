// Words for the home page. Baseline: the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "01. HOME"), revised under Eric's directive of 2026-12-08 (recorded in
// docs/COPY_DECK.md, which is now the working deck). The section order is
// fixed: hero, premise, chef in motion, experiences, food, story, process,
// finale. Change wording in docs/COPY_DECK.md first, then here.

export const home = {
  seo: {
    title: "Chef Ray Gennaro | Private Chef & Dining in Connecticut",
    description:
      "Discover intimate private dining, custom menus and chef-led gatherings with Chef Ray Gennaro, rooted in New Haven's Italian-American food tradition.",
  },

  hero: {
    eyebrow: "Chef Ray Gennaro · Connecticut",
    lines: ["A table worth", "gathering around."] as [string, string],
    deck: "Private dining, inspired by New Haven's Italian-American culinary traditions. Chef Ray brings thoughtful menus, genuine hospitality and the pleasure of a beautifully prepared meal to your own table.",
    primary: { href: "/inquire", label: "Plan an evening" },
    secondary: { href: "/chef", label: "Meet Chef Ray" },
    caption: "Ray, at work.",
    scrollCue: "Discover the table",
  },

  premise: {
    eyebrow: "The feeling",
    lines: ["Good food.", "Better company."] as [string, string],
    body: [
      "Some of the best meals happen at home. Chef Ray brings the care of a professional kitchen to intimate dinners, special occasions and the people you most enjoy sharing a meal with.",
    ],
    pull: "The best seat is the one where you can enjoy your own party.",
    cta: { href: "/experiences", label: "Discover the experiences" },
  },

  motion: {
    eyebrow: "At the stove",
    lines: ["The craft behind", "every plate."] as [string, string],
    body: "From the first ingredients to the final touches, Ray's approach is rooted in technique, attention to detail and a genuine love of cooking for others.",
    videoLabel: "An evening with Ray",
    cta: { href: "/chef", label: "His story" },
  },

  experiences: {
    eyebrow: "Ways to gather",
    lines: ["Make the occasion", "your own."] as [string, string],
    intro: "An intimate dinner, a milestone worth celebrating or an afternoon spent learning something new. Explore the different ways to experience Chef Ray's cooking.",
    cta: { href: "/experiences", label: "All experiences" },
  },

  food: {
    eyebrow: "The food",
    lines: ["Italian-American roots.", "A personal approach."] as [string, string],
    body: "Rooted in familiar Italian-American flavors and guided by the season, Ray's cooking brings together thoughtful ingredients, traditional techniques and the character of the occasion.",
    // Captions say only what each photograph shows.
    frames: {
      "food-pass": { label: "The finish", caption: "Olive oil over the finished meatballs, the last touch before the plate goes out." },
      "food-table": { label: "Fried golden", caption: "A rice ball on tomato sauce, with grated cheese and basil." },
      "food-market": { label: "Where it starts", caption: "Toasted bread and olive oil." },
    },
    note: "The menus on this site are examples of an approach, not a fixed list of dishes or a quotation.",
    cta: { href: "/menus", label: "Browse sample menus" },
    portfolio: { href: "/gallery", label: "See more of Ray's work" },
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
    lines: ["Let's plan something", "worth remembering."] as [string, string],
    body: "Tell us a little about your occasion, your guests and the experience you have in mind. We'll take it from there.",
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
