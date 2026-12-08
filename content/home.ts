// Words for the home page. Rebuilt under Eric's homepage directive of
// 2026-12-08: every factual line rests on a source in content/research.ts
// (named beside it here), says no more than the source does, and is
// attributed where it is a publication's or Ray's own account. Sections, in
// order: hero, the Courant feature, experiences, the cuisine, the film, the
// chef's story, the CT Food & Fire Project, teaching, recognition, selected
// work, the close.

export const home = {
  seo: {
    title: "Chef Ray Gennaro | Private Chef in New Haven, Connecticut",
    description:
      "Private dinners, celebrations, catering and cooking classes with Chef Ray Gennaro: raised in his father's Italian restaurants in New Haven, trained at Johnson & Wales, featured in the Hartford Courant.",
  },

  hero: {
    eyebrow: "Private chef · New Haven, Connecticut",
    lines: ["A table worth", "gathering around."] as [string, string],
    // Sources: register (on the line at his father's restaurant), courant (Johnson & Wales).
    deck: "Raised on the line of his father's Italian restaurants in New Haven and trained at Johnson & Wales, Chef Ray Gennaro cooks private dinners and celebrations in Connecticut homes, and teaches in New Haven.",
    primary: { href: "/inquire", label: "Plan an evening" },
    secondary: { href: "/chef", label: "Meet Chef Ray" },
    credit: { href: "#courant", label: "As featured in the Hartford Courant" },
    scrollCue: "Read the feature",
  },

  // Source: courant (the clipping itself shows headline, byline, the quote and the details listed).
  courant: {
    eyebrow: "As featured in the Hartford Courant",
    headline: "The Jordan of cooking",
    subhead: "Chef Ray makes house calls, never leaves a mess",
    byline: "By Pam McLoughlin · December 14, 2025",
    body: "In a Hartford Courant profile, Pam McLoughlin follows Chef Ray Gennaro into clients' homes: his background in his family's restaurants, the private dinners he cooks today and the care he takes over every kitchen he works in.",
    details: [
      "Brings his own equipment",
      "Sets the table",
      "Cooks for up to twenty",
      "Leaves the kitchen as clean as he found it",
    ],
    detailsNote: "As the Courant reported.",
    quote: "He's a five-star rating.",
    quoteBy: "Julie Cestaro, a client, quoted in the Courant",
    headlineNote: "The headline's comparison is the newspaper's.",
    primary: { href: "/chef", label: "Discover Chef Ray's story" },
    secondary: { href: "/press", label: "Explore press and media" },
    read: "Read the article",
    zoom: "Enlarge the clipping",
  },

  experiences: {
    eyebrow: "Ways to book Ray",
    lines: ["Make the occasion", "your own."] as [string, string],
    intro: "A dinner in your home, a celebration for a crowd, a class at your own counter or something further afield. Every menu starts with a conversation.",
    cta: { href: "/experiences", label: "All experiences" },
    catering: { href: "/inquire?experience=catering", label: "Catering and trays" },
  },

  cuisine: {
    eyebrow: "The cuisine",
    lines: ["Italian roots.", "A world of flavor."] as [string, string],
    // Sources: obituary/register (the family restaurants); his menus and class menus (consiglios).
    body: "Ray learned to cook in his family's Italian-American restaurants, and his menus still begin there: antipasti to share, pasta, seafood, a carefully finished main course and dessert. Each one is written for its evening, never lifted from a list.",
    frames: {
      "home-cuisine-lead": { course: "Secondi", note: "The main course" },
      "home-cuisine-sea": { course: "Pesce", note: "From the sea" },
      "home-cuisine-pasta": { course: "Primi", note: "Pasta, finished at the table" },
      "home-cuisine-antipasti": { course: "Antipasti", note: "To begin, to share" },
      "home-cuisine-dolci": { course: "Dolci", note: "To finish" },
      "home-cuisine-trays": { course: "Per la festa", note: "By the tray, for a crowd" },
    },
    classMenuLabel: "On his class menus at Consiglio's",
    credit: "Photographs: Stealth Paradyse Studios, and Ray's own.",
    primary: { href: "/menus", label: "Explore the menus" },
    secondary: { href: "/gallery", label: "See the portfolio" },
  },

  motion: {
    eyebrow: "At the stove",
    lines: ["The craft behind", "every plate."] as [string, string],
    body: "Bruschetta coming off the board, a skillet at full heat, plates on their way to the table: an evening's cooking in a home kitchen, as Ray shared it.",
    videoLabel: "Ray at the stove",
    cta: { href: "/gallery", label: "More of Ray's work" },
  },

  // Sources: obituary (Chef Gennaro, born in Amalfi; his restaurants), register (the line from a young age; Christina's Cafe; restaurants; private work),
  // courant and rayPosts (Johnson & Wales; 1996 in Ray's own account), rayPosts (Chef Ray's Gourmet).
  story: {
    eyebrow: "The chef behind the experience",
    lines: ["A lifetime", "in the kitchen."] as [string, string],
    body: "Ray grew up in the kitchens of his father, Chef Gennaro, who was born in Amalfi and ran restaurants of his own around New Haven. Ray was on the line at Gennaro's from a young age. Everything since has built on that: training, years in restaurant kitchens, then a business of his own.",
    ladder: [
      { term: "The family line", text: "Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi: his father's restaurants." },
      { term: "Training", text: "Culinary arts at Johnson & Wales University. Ray dates his associate's degree to 1996." },
      { term: "The kitchens", text: "Christina's Cafe, which his father passed to him, then the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven." },
      { term: "His own table", text: "Years cooking privately for clients around the country, and today Chef Ray's Gourmet: private dinners, celebrations, catering and trays." },
    ],
    printNote: "Gennaro's Ristorante D'Amalfi, from a print Ray has shared.",
    primary: { href: "/chef", label: "Discover Ray's story" },
    secondary: { href: "/chef#timeline", label: "The career, year by year" },
  },

  // Sources: chronicle (begun in 2020; a donation fed a whole crew; every department), wtnh (Hill Station), courant (meals for firefighters).
  fire: {
    eyebrow: "Beyond the kitchen",
    lines: ["Cooking for those", "who serve."] as [string, string],
    body: "Through the CT Food & Fire Project, which he started in 2020, Ray brings dinner to Connecticut's fire departments. He told The Chronicle that a single donation fed a whole crew on shift, and that he means to reach every department in the state.",
    aside: "WTNH followed the three-course dinner he brought to New Haven's Hill Station.",
    caption: "Trays for the crew, at a New Haven firehouse.",
    primary: { href: "/community", label: "Discover the CT Food & Fire Project" },
    secondary: { href: "/inquire?intent=community", label: "A department or sponsor can write to Ray" },
  },

  // Sources: consiglios (demonstrations, format, dates), courant (The Kitchen Company), rayPosts (Share Your Skills).
  craft: {
    eyebrow: "Sharing the craft",
    lines: ["More than", "a meal."] as [string, string],
    body: "Ray teaches the way he cooks, with the reasons behind every step.",
    items: [
      { term: "Demonstrations at Consiglio's", text: "On Wooster Street in New Haven: a four-course dinner, the demonstration and a recipe booklet to take home." },
      { term: "Hands-on at The Kitchen Company", text: "Classes in North Haven where the guests cook alongside him, as the Courant reported." },
      { term: "Mentoring", text: "Young cooks, through the Share Your Skills mentoring program." },
    ],
    nextLabel: "Next at Consiglio's",
    nextNote: "As listed by Consiglio's, which takes the bookings.",
    noneNext: "New dates are posted by Consiglio's. Ask Ray about a class in your own kitchen.",
    primary: { href: "/classes", label: "Explore classes and events" },
    secondary: { href: "/community", label: "His mentoring" },
  },

  recognition: {
    eyebrow: "Recognition",
    lines: ["In print", "and on air."] as [string, string],
    studio: "At an iHeartRadio studio in Hartford, December 2025, as Ray posted it.",
    cta: { href: "/press", label: "All press and media" },
  },

  work: {
    eyebrow: "Selected work",
    lines: ["The rooms", "he cooks in."] as [string, string],
    intro: "A function room set for a buffet, a commercial kitchen at full service, a banquet hall, a client's own counter. The places change from one week to the next; the standard does not.",
    captions: {
      "home-work-kitchen": "From the pass",
      "home-work-room": "The room he cooked for",
      "home-work-buffet": "A buffet, laid out",
      "home-work-table": "Courses, plated in a home kitchen",
    },
    cta: { href: "/gallery", label: "See the full portfolio" },
  },

  finale: {
    eyebrow: "Begin with a conversation",
    lines: ["Tell Ray what", "you have in mind."] as [string, string],
    body: "A date, a place, how many at the table and what you are celebrating. That is enough to start planning the menu together.",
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
