// Words for the home page. Rebuilt under Eric's homepage directive of
// 2026-12-08 and revised in the copy and conversion pass of 2026-12-09: every factual line rests on a source in content/research.ts
// (named beside it here), says no more than the source does, and is
// attributed where it is a publication's or Ray's own account. Sections, in
// order: hero, the Courant feature, experiences, the cuisine, the film, the
// chef's story, the CT Food & Fire Project, teaching, recognition, selected
// work, the close.

export const home = {
  seo: {
    title: "Chef Ray Gennaro | Private Chef in New Haven, Connecticut",
    description:
      "Private dinners, celebrations, catering and cooking classes in Connecticut with Chef Ray Gennaro, raised in his family's Italian-American restaurant kitchens in New Haven and trained at Johnson & Wales.",
  },

  hero: {
    eyebrow: "Private chef · Connecticut",
    lines: ["Exceptional dining.", "In your own home."] as [string, string],
    // Sources: register (his father's restaurant kitchens), courant (Johnson & Wales), rayPosts (Chef Ray's Gourmet services).
    deck: "Raised in his family's Italian-American restaurant kitchens in New Haven and trained at Johnson & Wales, Chef Ray Gennaro creates personalized menus for private dinners, celebrations and catering across Connecticut.",
    // The hero takes the visitor straight to the form on this page.
    primary: { href: "#request-a-quote", label: "Request a Quote" },
    secondary: { href: "/experiences", label: "Explore Private Dining" },
    credit: { href: "#courant", label: "Featured in the Hartford Courant" },
    scrollCue: "Read the feature",
  },

  // Source: courant (the clipping itself shows headline, byline, the quote and the details listed).
  courant: {
    eyebrow: "In the Hartford Courant",
    headline: "The Jordan of cooking",
    subhead: "Chef Ray makes house calls, never leaves a mess",
    byline: "By Pam McLoughlin · December 14, 2025",
    body: "For the Courant's December 2025 feature, Pam McLoughlin followed Chef Ray into clients' homes: the private dinners he cooks today, his family's restaurant background and the care he takes in every kitchen he works in.",
    details: [
      "Brings his own equipment",
      "Sets the table",
      "Cooks for up to twenty",
      "Leaves the kitchen as clean as he found it",
    ],
    detailsNote: "From the article",
    quote: "He's a five-star rating.",
    quoteBy: "Julie Cestaro, a client, in the Hartford Courant",
    primary: { href: "#request-a-quote", label: "Request a Quote" },
    secondary: { href: "/chef", label: "Meet Chef Ray" },
    read: "Read the article",
    zoom: "Enlarge the clipping",
  },

  experiences: {
    eyebrow: "Private Dining & Culinary Experiences",
    lines: ["Private dining,", "made around you."] as [string, string],
    intro: "A dinner in your home, a celebration, a private cooking lesson or catering for a crowd. Every menu is created for your occasion.",
    cta: { href: "/experiences", label: "Explore All Experiences" },
    catering: { href: "#request-a-quote", label: "Request Catering", service: "catering" },
  },

  cuisine: {
    eyebrow: "The cuisine",
    lines: ["Italian roots,", "cooked for your table."] as [string, string],
    // Sources: obituary/register (the family restaurants); his menus and class menus (consiglios).
    body: "Chef Ray learned to cook in his family's Italian-American restaurants, and his menus still start there: antipasti to share, pasta, seafood, a main course and dessert. Every private menu is created for your event.",
    // Course names stay Italian where the exact dish is not established; the
    // note says only what the photograph shows. Two dishes are named outright
    // (identified by Eric, 2026-12-09): the arancini and the stuffed lobster tails.
    // No filling, cut, species or sauce is named that no source establishes.
    frames: {
      "home-cuisine-lead": { course: "Secondi", note: "Glazed, over sautéed greens" },
      "home-cuisine-sea": { course: "Pesce", note: "Seared fillet, golden broth" },
      "home-cuisine-pasta": { course: "Primi", note: "Spaghetti, olive oil, toasted crumbs" },
      "home-cuisine-antipasti": { course: "Arancini", note: "Golden Italian rice balls" },
      "home-cuisine-dolci": { course: "Dolci", note: "Strawberries and cream" },
      "home-cuisine-trays": { course: "Stuffed Lobster Tails", note: "Golden crumb stuffing, lemon and herbs" },
    },
    classMenuLabel: "On his class menus at Consiglio's",
    credit: "Photography: Stealth Paradyse Studios and Chef Ray Gennaro",
    primary: { href: "/menus", label: "View Sample Menus" },
    secondary: { href: "#request-a-quote", label: "Request a Quote" },
  },

  motion: {
    eyebrow: "At the stove",
    lines: ["The craft behind", "every plate."] as [string, string],
    body: "Bruschetta coming off the board, a skillet at full heat and plates on their way to the table, from an evening in a home kitchen.",
    videoLabel: "Chef Ray at the stove",
    cta: { href: "/gallery", label: "View the Portfolio" },
  },

  // Sources: obituary (Chef Gennaro, born in Amalfi; his restaurants), register (the line from a young age; Christina's Cafe; restaurants; private work),
  // courant and rayPosts (Johnson & Wales; 1996 in Ray's own account), rayPosts (Chef Ray's Gourmet).
  story: {
    eyebrow: "Meet the chef",
    lines: ["A lifetime", "in the kitchen."] as [string, string],
    body: "Chef Ray grew up in the kitchens of his father, Chef Gennaro, who was born in Amalfi and ran restaurants around New Haven. Ray worked the line at Gennaro's from a young age, trained at Johnson & Wales, cooked in Connecticut restaurant kitchens and went on to build a private dining business of his own.",
    ladder: [
      { term: "The family restaurants", text: "Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi, all his father's." },
      { term: "Training", text: "Culinary arts at Johnson & Wales University." },
      { term: "The kitchens", text: "Christina's Cafe, which his father passed to him, then the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven." },
      { term: "His own business", text: "Private cooking for clients around the country, and today Chef Ray's Gourmet: private dinners, celebrations, catering and trays." },
    ],
    // Names who is pictured (Ray himself, not his father); never a venue.
    printNote: "Chef Ray Gennaro",
    primary: { href: "/chef", label: "Meet Chef Ray" },
    secondary: { href: "/chef#timeline", label: "Explore His Culinary Career" },
  },

  // Sources: chronicle (begun in 2020; a donation fed a whole crew; every department), wtnh (Hill Station), courant (meals for firefighters).
  fire: {
    eyebrow: "Community",
    lines: ["Cooking for those", "who serve."] as [string, string],
    body: "Chef Ray started the CT Food & Fire Project in 2020 to bring dinner to Connecticut's fire departments. He has told The Chronicle that a single donation can feed a whole crew on shift, and that his goal is to reach every department in the state.",
    aside: "WTNH covered the three-course dinner he brought to New Haven's Hill Station.",
    caption: "Trays for the crew at a New Haven firehouse",
    primary: { href: "/community", label: "Explore the Project" },
    secondary: { href: "/inquire?intent=community&from=/", label: "Get Involved" },
  },

  // Sources: consiglios (demonstrations, format, dates), courant (The Kitchen Company), rayPosts (Share Your Skills).
  craft: {
    eyebrow: "Classes & mentorship",
    lines: ["Learn from", "Chef Ray."] as [string, string],
    body: "Chef Ray teaches the way he cooks, explaining the reason behind every step.",
    items: [
      { term: "An evening of Italian cooking at Consiglio's", text: "On Wooster Street in New Haven: a four-course dinner, a cooking demonstration and a recipe booklet to take home." },
      { term: "Hands-on classes at The Kitchen Company", text: "Classes in North Haven where guests cook alongside him." },
      { term: "Culinary mentorship", text: "Guidance for young cooks through the Share Your Skills mentoring program." },
    ],
    nextLabel: "Next at Consiglio's",
    nextNote: "Booked through Consiglio's",
    noneNext: "Consiglio's posts new dates on its own calendar. You can also ask about a private lesson in your kitchen.",
    primary: { href: "/classes", label: "Explore Cooking Classes" },
    secondary: { href: "#request-a-quote", label: "Request a Private Lesson", service: "lesson" },
  },

  recognition: {
    eyebrow: "Press",
    lines: ["In the press", "and on air."] as [string, string],
    studio: "At the iHeartRadio studio in Hartford, December 2025",
    cta: { href: "/press", label: "View Press Coverage" },
  },

  work: {
    eyebrow: "Portfolio",
    lines: ["A closer look at", "Chef Ray's work."] as [string, string],
    intro: "A function room set for a buffet, a commercial kitchen in full service, a banquet hall and a client's own counter.",
    captions: {
      "home-work-kitchen": "From the pass",
      "home-work-room": "A banquet room, mid-meal",
      "home-work-buffet": "A buffet, laid out",
      "home-work-table": "Courses, plated in a home kitchen",
    },
    cta: { href: "/gallery", label: "View His Work" },
  },

  // The homepage inquiry (lead generation directive of 2026-12-09): the form
  // itself, so a visitor can ask without leaving the page. Trust lines come
  // from sources already cited on the site: rayPosts (services), courant
  // (the feature; Johnson & Wales).
  quote: {
    eyebrow: "Request a Quote",
    lines: ["Let's plan your", "next occasion."] as [string, string],
    body: "Tell us a little about your event, and Chef Ray can help create an experience that's right for you.",
    trust: [
      "Personalized menus for private dinners, celebrations and catering across Connecticut",
      "Featured in the Hartford Courant, December 2025",
      "Trained at Johnson & Wales, raised in his family's New Haven restaurant kitchens",
    ],
    reassurance: "Menu ideas, availability and pricing are discussed with you before anything is confirmed.",
  },
} as const;

// The shared close used at the foot of inner pages.
export const sharedClose = {
  eyebrow: "Request a Quote",
  lines: ["Ready to plan", "your event?"] as [string, string],
  body: "Tell us a little about your occasion. Chef Ray can discuss menu ideas, availability and pricing with you before anything is confirmed.",
  primary: { href: "/inquire", label: "Request a Quote" },
} as const;
