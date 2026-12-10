// Words for the home page. Rebuilt under the flagship directive of
// 2026-12-10: what a client can hire Chef Ray for comes first, then the
// evidence (the Courant feature, the food, the film), then the man, the work,
// his teaching and community, and the inquiry. Every factual line still rests
// on a source in content/research.ts (named beside it), says no more than the
// source does, and is attributed where it is a publication's or Ray's own
// account. Headings are single phrases, set over two lines with the second in
// italic brass; they carry no terminal period.

export const home = {
  seo: {
    title: "Chef Ray Gennaro | Private Chef for Private Dining, Weddings & Events",
    description:
      "Private dining, weddings and celebrations, private events and destination dining with Chef Ray Gennaro, a private chef raised in his family's Italian-American restaurant kitchens in New Haven.",
  },

  // The opening (flagship directive §5–8, §40). Chosen over four other
  // directions recorded in docs/EXECUTIVE.md §18: the service line names the
  // three things people hire him for, the headline is one sentence with no
  // place and no room in it, and the deck runs from the smallest occasion to
  // the largest in the reader's own terms.
  hero: {
    eyebrow: "Private chef · Weddings & celebrations · Destination dining",
    lines: ["Private dining for the occasions", "that matter most"] as [string, string],
    deck: "Menus written around your guests and cooked wherever you gather, from an intimate dinner at home to a wedding weekend, an estate celebration or a table by the water.",
    base: "Based in New Haven, Connecticut · Destination inquiries welcome",
    // The hero takes the visitor straight to the form on this page.
    primary: { href: "#request-a-quote", label: "Plan Your Event" },
    secondary: { href: "/experiences", label: "Explore Experiences" },
    credit: { href: "#courant", label: "Featured in the Hartford Courant" },
    scrollCue: "Read the feature",
  },

  experiences: {
    eyebrow: "Experiences",
    lines: ["From a dinner for eight", "to a wedding weekend"] as [string, string],
    intro: "Every menu is written for the occasion, the setting and the people at the table. Tell Chef Ray what you're planning and he'll suggest the right format.",
    cta: { href: "/experiences", label: "Explore All Experiences" },
    catering: { href: "#request-a-quote", label: "Request Catering", service: "catering" },
  },

  // Source: courant (the clipping itself shows headline, byline, the quote and the details listed).
  courant: {
    eyebrow: "In the Hartford Courant",
    headline: "The Jordan of cooking",
    subhead: "Chef Ray makes house calls, never leaves a mess",
    byline: "By Pam McLoughlin · December 14, 2025",
    body: "For a December 2025 feature, the Courant's Pam McLoughlin followed Chef Ray into his clients' homes and wrote about the dinners he cooks there, his family's restaurant background and the care he takes in every kitchen.",
    details: [
      "Brings his own equipment",
      "Sets the table",
      "Cooks for up to twenty",
      "Leaves the kitchen as clean as he found it",
    ],
    detailsNote: "From the article",
    quote: "He's a five-star rating.",
    quoteBy: "Julie Cestaro, a client, in the Hartford Courant",
    primary: { href: "#request-a-quote", label: "Plan Your Event" },
    secondary: { href: "/chef", label: "Meet Chef Ray" },
    read: "Read the article",
    zoom: "Enlarge the clipping",
  },

  cuisine: {
    eyebrow: "The cuisine",
    lines: ["Italian-American roots", "in every menu"] as [string, string],
    // Sources: obituary/register (the family restaurants); his menus and class menus (consiglios).
    body: "Chef Ray learned to cook in his family's restaurants in New Haven, and his menus still begin there, with antipasti to share, pasta, seafood, a main course and dessert. Each private menu is then written for your occasion and your guests.",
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
    credit: "Photography by Stealth Paradyse Studios and Chef Ray Gennaro",
    primary: { href: "/menus", label: "View Sample Menus" },
    secondary: { href: "#request-a-quote", label: "Plan Your Event" },
  },

  motion: {
    eyebrow: "At the stove",
    lines: ["The craft behind", "every plate"] as [string, string],
    body: "Bruschetta coming off the board, a skillet at full heat and plates on their way to the table, filmed during an evening in a home kitchen.",
    videoLabel: "Chef Ray at the stove",
    cta: { href: "/gallery", label: "View the Portfolio" },
  },

  // Sources: obituary (Chef Gennaro, born in Amalfi; his restaurants), register (the line from a young age; Christina's Cafe; restaurants; private work),
  // courant and rayPosts (Johnson & Wales), rayPosts (Chef Ray's Gourmet).
  story: {
    eyebrow: "Meet the chef",
    lines: ["A lifetime", "in the kitchen"] as [string, string],
    body: "Chef Ray grew up in the kitchens of his father, Chef Gennaro, who was born in Amalfi and ran restaurants around New Haven. He worked the line at Gennaro's from a young age, trained at Johnson & Wales, cooked in Connecticut restaurant kitchens and went on to build a private dining business of his own.",
    ladder: [
      { term: "The family restaurants", text: "Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi, each owned by his father" },
      { term: "Training", text: "Culinary arts at Johnson & Wales University" },
      { term: "The kitchens", text: "Christina's Cafe, which his father passed to him, then the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven" },
      { term: "His own business", text: "Years cooking privately for clients around the country, then Chef Ray's Gourmet, his private dining and catering business" },
    ],
    // Names who is pictured (Ray himself, not his father); never a venue.
    printNote: "Chef Ray Gennaro",
    primary: { href: "/chef", label: "Meet Chef Ray" },
    secondary: { href: "/chef#timeline", label: "Explore His Culinary Career" },
  },

  // Sources: chronicle (begun in 2020; a donation fed a whole crew; every department), wtnh (Hill Station), courant (meals for firefighters).
  fire: {
    eyebrow: "Community",
    lines: ["Cooking for those", "who serve"] as [string, string],
    body: "Chef Ray started the CT Food & Fire Project in 2020 to bring dinner to Connecticut's fire departments. He has told The Chronicle that a single donation can feed a whole crew on shift, and that his goal is to reach every department in the state.",
    aside: "WTNH covered the three-course dinner he brought to New Haven's Hill Station.",
    caption: "Trays for the crew at a New Haven firehouse",
    primary: { href: "/community", label: "Explore the Project" },
    secondary: { href: "/inquire?intent=community&from=/", label: "Get Involved" },
  },

  // Sources: consiglios (demonstrations, format, dates), courant (The Kitchen Company), rayPosts (Share Your Skills).
  craft: {
    eyebrow: "Classes & mentorship",
    lines: ["Learn to cook", "with Chef Ray"] as [string, string],
    body: "Chef Ray teaches the way he cooks, explaining the reason behind every step.",
    items: [
      { term: "An evening of Italian cooking at Consiglio's", text: "On Wooster Street in New Haven, with a four-course dinner, a cooking demonstration and a recipe booklet to take home." },
      { term: "Hands-on classes at The Kitchen Company", text: "Classes in North Haven where guests cook alongside him." },
      { term: "Culinary mentorship", text: "Guidance for young cooks through the Share Your Skills mentoring program." },
    ],
    nextLabel: "Next at Consiglio's",
    nextNote: "Booked through Consiglio's",
    noneNext: "Consiglio's posts new dates on its own calendar. You can also ask about a private lesson in your kitchen.",
    primary: { href: "/classes", label: "Explore Cooking Classes" },
    secondary: { href: "#request-a-quote", label: "Ask About a Private Lesson", service: "lesson" },
  },

  recognition: {
    eyebrow: "Press",
    lines: ["In print", "and on air"] as [string, string],
    studio: "At the iHeartRadio studio in Hartford, December 2025",
    cta: { href: "/press", label: "View Press Coverage" },
  },

  work: {
    eyebrow: "Portfolio",
    lines: ["A closer look", "at the work"] as [string, string],
    intro: "A plated first course for a full table, a commercial kitchen at full speed, a banquet room in the middle of dinner and courses finished in a client's home. Every event asks for something different.",
    captions: {
      "home-work-kitchen": "From the pass",
      "home-work-room": "A banquet room, mid-meal",
      "home-work-buffet": "Salads plated for the table",
      "home-work-table": "Courses finished in a home kitchen",
    },
    cta: { href: "/gallery", label: "View the Portfolio" },
  },

  // The homepage inquiry (lead generation directive of 2026-12-09): the form
  // itself, so a visitor can ask without leaving the page. Trust lines come
  // from sources already cited on the site: register (private clients),
  // courant (the feature; Johnson & Wales).
  quote: {
    eyebrow: "Plan your event",
    lines: ["Tell Chef Ray", "what you're planning"] as [string, string],
    body: "A name, a phone number and the kind of occasion are enough to begin. Chef Ray will follow up to talk through the menu, the setting and his availability.",
    trust: [
      "Has cooked privately for clients around the country, the New Haven Register reported",
      "Featured in the Hartford Courant, December 2025",
      "Trained at Johnson & Wales and raised in his family's New Haven restaurant kitchens",
    ],
    reassurance: "Menus, availability and pricing are discussed with you before anything is confirmed.",
  },
} as const;

// The shared close used at the foot of inner pages.
export const sharedClose = {
  eyebrow: "Plan your event",
  lines: ["Let's talk about", "your occasion"] as [string, string],
  body: "Tell Chef Ray what you're planning. Menus, availability and pricing are discussed with you before anything is confirmed.",
  primary: { href: "/inquire", label: "Plan Your Event" },
} as const;
