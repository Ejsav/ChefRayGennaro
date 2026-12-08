// What the public record says about Ray, and the copy built on it.
//
// Published under Eric's directive of 2026-12-08 ("Do not make an entire
// editorial section disappear because one photograph or minor factual detail
// remains unresolved"). The rules that replace the old switches:
//   · every factual sentence rests on a source below, and says no more than
//     the source does; where a fact is a publication's or Ray's own account,
//     the copy says whose;
//   · where sources disagree, the copy uses the broader wording (an age
//     becomes "from a young age"; the start of the business is attributed);
//   · historical prices, capacities and offers are reported as history, in
//     the past tense and attributed, never as what Ray charges today;
//   · no award, endorsement, partnership or client is implied by a brand,
//     a headline or a location tag;
//   · nothing about an event is called upcoming unless a dated listing
//     says so, and dated items are filtered against today's date.
//
// The full register (sources, the facts each supports, conflicts and how
// each was resolved) is docs/EXECUTIVE.md; earlier classification in
// docs/FACTS_PENDING.md.

export type SourceKind = "journalism" | "broadcast" | "listing" | "record" | "recipe" | "first-party";

export type Source = {
  id: string;
  outlet: string;
  title: string;
  /** ISO date, or a year, when the source states one */
  date?: string;
  author?: string;
  url?: string;
  kind: SourceKind;
  /** how this project read it (docs/EXECUTIVE.md, "Research method") */
  read: string;
};

const indexed = "Read through a search index on 2026-12-08; the publisher's page could not be opened from the build environment.";

export const sources = {
  courant: {
    id: "courant", outlet: "Hartford Courant", author: "Pam McLoughlin", date: "2025-12-14", kind: "journalism",
    title: "A CT chef is dubbed the Michael Jordan of cooking. Here's what customers say makes him unique.",
    url: "https://www.yahoo.com/lifestyle/articles/ct-chef-dubbed-michael-jordan-101500433.html",
    read: `${indexed} Syndicated copy; the print pages were also seen in Ray's repost of 2025-12-15.`,
  },
  register: {
    id: "register", outlet: "New Haven Register", date: "2021", kind: "journalism",
    title: "At $1,000 per person, this CT chef will cook for you on a private island",
    url: "https://www.nhregister.com/shoreline/article/At-1-000-per-person-this-CT-chef-will-cook-for-16373574.php",
    read: `${indexed} Its account of Ray's career is summarised in the 2026-12-06 research report and by Patch.`,
  },
  patch: {
    id: "patch", outlet: "Patch, New Haven", date: "2021", kind: "journalism",
    title: "New Haven Chef Starts High-End Private Dining Service",
    url: "https://patch.com/connecticut/newhaven/new-haven-chef-starts-high-end-private-dining-service",
    read: indexed,
  },
  news12: {
    id: "news12", outlet: "News 12 Connecticut", author: "Lori Golias", date: "2025-03-20", kind: "broadcast",
    title: "One viral Instagram post helps Michelina's Apizza & Ristorante in New Haven take off",
    url: "https://connecticut.news12.com/one-viral-instagram-post-helps-michelinas-apizza-ristorante-in-new-haven-take-off",
    read: indexed,
  },
  vinniePenn: {
    id: "vinniePenn", outlet: "The Vinnie Penn Project, iHeart", date: "2025-01-31", kind: "broadcast",
    title: "L'Ora Italiana: Chef Ray",
    url: "https://www.iheart.com/podcast/463-the-vinnie-penn-project-28222677/episode/lora-italiana-chef-ray-263080723/",
    read: indexed,
  },
  communityAccess: {
    id: "communityAccess", outlet: "Community Access", kind: "broadcast",
    title: "Connecticut Food and Fire",
    url: "https://music.amazon.co.uk/podcasts/44f096b7-356b-4b0b-ac6f-a22dddca6b12/episodes/8e4930b2-3f22-4220-8ec3-5466f02edb45/community-access-connecticut-food-and-fire",
    read: "Supplied by Eric. The episode page could not be opened from the build environment; only its title is used.",
  },
  edible: {
    id: "edible", outlet: "Edible Nutmeg", kind: "recipe",
    title: "Fumo Burrata Fritta",
    url: "https://ediblenutmeg.ediblecommunities.com/recipes/fumo-burrata-fritta",
    read: `${indexed} Ray has a contributor page there (ediblenutmeg.ediblecommunities.com/chef-ray-gennaro).`,
  },
  chronicle: {
    id: "chronicle", outlet: "The Chronicle, Willimantic", kind: "journalism",
    title: "Made Fresh With Love: Special food deliveries to fire departments",
    url: "https://www.thechronicle.com/news/made-fresh-with-love-special-food-deliveries-to-fire-departments/article_fb973864-14fa-4fe1-9f29-a93370a30239.html",
    read: indexed,
  },
  wtnh: {
    id: "wtnh", outlet: "WTNH News 8", kind: "broadcast",
    title: "Connecticut chef donates meals to fallen firefighter's former station",
    url: "https://www.wtnh.com/news/connecticut/new-haven/connecticut-chef-donates-meals-to-fallen-firefighters-former-station/",
    read: indexed,
  },
  consiglios: {
    id: "consiglios", outlet: "Consiglio's Restaurant", kind: "listing",
    title: "Italian cooking classes",
    url: "https://www.consigliosrestaurant.com/cooking-classes",
    read: "Listings read through a search index on 2026-12-08, and as recorded in the research report of 2026-12-06.",
  },
  obituary: {
    id: "obituary", outlet: "New Haven Register (Legacy.com); North Haven Funeral Home", date: "2013", kind: "record",
    title: "Gennaro Aurioso, obituary",
    url: "https://www.legacy.com/us/obituaries/nhregister/name/gennaro-aurioso-obituary?id=17875183",
    read: "The funeral home's notice read through a search index on 2026-12-08; the Legacy page could not be opened. Used only for his restaurants and birthplace.",
  },
  stateRecord: {
    id: "stateRecord", outlet: "Connecticut Secretary of the State", date: "2021-05-24", kind: "record",
    title: "Business registration: CHEF RAY GENNARO LLC",
    read: "As recorded in the research report of 2026-12-06 (docs/ray-master/04_RESEARCH_AND_APPROVAL).",
  },
  rayPosts: {
    id: "rayPosts", outlet: "Ray's Instagram, @chefraygennaro", kind: "first-party",
    title: "Biography (2025-08-10), the studio visit (2025-12-09), mentoring (2025-11-30) and service posts",
    url: "https://www.instagram.com/chefraygennaro/",
    read: "Screenshots in the research collection Eric supplied (docs/media/RESEARCH_COLLECTION.md).",
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;

// ── /chef ────────────────────────────────────────────────────────────────

/** The career in order. Each line names its sources; dates are as broad as the sources allow. */
export const timeline: { when: string; what: string; sources: SourceId[] }[] = [
  { when: "Early years", what: "On the line at Gennaro's Ristorante D'Amalfi, his father's restaurant in New Haven, from a young age.", sources: ["register", "patch"] },
  { when: "Training", what: "Culinary arts at Johnson & Wales University. Ray dates his associate's degree to 1996.", sources: ["courant", "rayPosts"] },
  { when: "After college", what: "Runs Christina's Cafe, which his father passed to him.", sources: ["register"] },
  { when: "Restaurant years", what: "Kitchens including the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven, then private work for clients around the country.", sources: ["register"] },
  { when: "2020", what: "Starts the CT Food & Fire Project, cooking for fire departments. Ray also dates Chef Ray's Gourmet to this year.", sources: ["chronicle", "rayPosts"] },
  { when: "2021", what: "Chef Ray Gennaro LLC is registered in Connecticut. The New Haven Register reports a private-island dining concept off Long Island, a venture of that year.", sources: ["stateRecord", "register"] },
  { when: "2025", what: "A guest on The Vinnie Penn Project in January; News 12 on his menu at Michelina's in March; a Hartford Courant feature on his house calls in December.", sources: ["vinniePenn", "news12", "courant"] },
  { when: "2026", what: "Cooking demonstrations at Consiglio's through the year, with more dates listed for early 2027.", sources: ["consiglios"] },
];

/** /chef › In print and on air. */
export const record = {
  eyebrow: "In print and on air",
  heading: "Where Ray's work has been noticed.",
  items: [
    {
      kind: "In print",
      outlet: "Hartford Courant",
      title: "“A CT chef is dubbed the Michael Jordan of cooking”",
      detail: "Pam McLoughlin on Ray's house calls and what his clients say about them, December 2025.",
      href: sources.courant.url as string | undefined,
    },
    {
      kind: "On air",
      outlet: "iHeartRadio, Hartford",
      title: "In the studio",
      detail: "Ray at the station's Hartford studio in December 2025, as he posted it.",
      href: undefined as string | undefined,
      slot: "record-radio",
    },
  ],
  more: { href: "/press", label: "All press and media" },
  note: "Headlines are the publishers' own.",
};

// ── /press ───────────────────────────────────────────────────────────────

export type Coverage = { source: SourceId; kind: string; summary: string };

export const pressPage = {
  seo: {
    title: "Press & Media | Chef Ray Gennaro",
    description: "Coverage of Connecticut chef Ray Gennaro in the Hartford Courant, the New Haven Register, News 12 and on iHeart, with a fact sheet and media requests.",
  },
  eyebrow: "Press & media",
  lines: ["What others have", "written and said."] as [string, string],
  lead: "Newspapers, television, radio and a published recipe. Each item links to the publisher, and each summary keeps to what the piece says.",
  coverage: [
    { source: "courant", kind: "Feature", summary: "Ray's in-home dinners: he brings his own equipment, cooks for groups of up to twenty and leaves the kitchen clean. The piece also covers his classes and his meals for firefighters. The comparison in the headline is the newspaper's." },
    { source: "news12", kind: "Television", summary: "Michelina's Apizza & Ristorante on State Street, New Haven, and Ray's menu there, which ranges across American, Spanish and Italian cooking." },
    { source: "register", kind: "Feature", summary: "Ray's path from his father's kitchens to restaurants across Connecticut, and a 2021 private-island dining concept. The price in the headline belonged to that concept, not to Ray's service today." },
    { source: "patch", kind: "News", summary: "A summary of the Register's report." },
    { source: "chronicle", kind: "Community", summary: "The CT Food & Fire Project, with deliveries to fire departments including Willimantic's." },
    { source: "wtnh", kind: "Television", summary: "A three-course dinner Ray delivered to New Haven's Hill Station." },
  ] satisfies Coverage[],
  onAir: [
    { source: "vinniePenn", kind: "Radio", summary: "Ray on L'Ora Italiana, the show's Italian-American segment, January 2025." },
    { source: "communityAccess", kind: "Podcast", summary: "An episode of the Connecticut programme Community Access, titled “Connecticut Food and Fire”." },
  ] satisfies Coverage[],
  studio: { slot: "press-studio", caption: "At an iHeartRadio studio in Hartford, December 2025, as Ray posted it." },
  recipe: { source: "edible" as SourceId, summary: "Ray's smoked burrata, wrapped in prosciutto and basil, fried golden and served over marinara with pesto and parmesan." },
  kit: {
    eyebrow: "For editors and producers",
    heading: "Fact sheet.",
    short:
      "Chef Ray Gennaro is a Connecticut chef who grew up in his father's restaurant kitchens around New Haven. He cooks private dinners and celebrations in clients' homes through Chef Ray's Gourmet, teaches cooking demonstrations and classes in New Haven County, and cooks for the state's fire departments through the CT Food & Fire Project.",
    facts: [
      ["Based in", "Connecticut"],
      ["Business", "Chef Ray's Gourmet: private dinners, celebrations, catering and trays"],
      ["Training", "Johnson & Wales University, culinary arts"],
      ["Teaches", "Consiglio's, New Haven; The Kitchen Company, North Haven"],
      ["Community", "CT Food & Fire Project, since 2020"],
      ["Published recipe", "Fumo Burrata Fritta, Edible Nutmeg"],
    ] as [string, string][],
    photos: "Photographs on this site are Ray's own or from his session with Stealth Paradyse Studios. Ask before using any of them.",
    cta: { href: "/inquire?intent=media", label: "Request an interview or photographs" },
  },
};

// ── /classes ─────────────────────────────────────────────────────────────

export type ClassDate = { date: string; venue: "Consiglio's"; note?: string };

export const classesPage = {
  seo: {
    title: "Cooking Classes & Demonstrations in New Haven | Chef Ray Gennaro",
    description: "Italian cooking demonstrations with Chef Ray Gennaro at Consiglio's in New Haven, hands-on classes in North Haven, and private lessons in your own kitchen.",
  },
  eyebrow: "Classes & demonstrations",
  lines: ["Cook alongside Ray,", "or watch him work."] as [string, string],
  lead: "Ray teaches the way he cooks: practical, generous and with the reasons behind every step. Join a demonstration in New Haven, or bring a class to your own kitchen.",
  consiglios: {
    eyebrow: "At Consiglio's, New Haven",
    heading: "Dinner, with the chef explaining it.",
    body: "Ray leads Italian cooking demonstrations at Consiglio's on Wooster Street. Each evening is a four-course dinner with the demonstration and a recipe booklet to take home. Consiglio's lists them at $85 a person and takes the bookings.",
    datesHeading: "Dates listed by Consiglio's",
    datesNote: "As listed on Consiglio's site on 6 December 2026. Seats and times are Consiglio's to confirm.",
    cta: { href: sources.consiglios.url, label: "See dates and book with Consiglio's" },
    slot: "teach-venue",
  },
  /** Dated listings (research report of 2026-12-06; search index of 2026-12-08). Filtered against today's date when the page renders. */
  dates: [
    { date: "2026-02-19", venue: "Consiglio's", note: "sold out" },
    { date: "2026-04-16", venue: "Consiglio's" },
    { date: "2026-05-07", venue: "Consiglio's" },
    { date: "2026-05-14", venue: "Consiglio's" },
    { date: "2026-06-04", venue: "Consiglio's" },
    { date: "2026-06-11", venue: "Consiglio's" },
    { date: "2026-06-18", venue: "Consiglio's" },
    { date: "2026-07-23", venue: "Consiglio's" },
    { date: "2026-09-10", venue: "Consiglio's" },
    { date: "2027-01-21", venue: "Consiglio's" },
    { date: "2027-01-28", venue: "Consiglio's" },
    { date: "2027-02-04", venue: "Consiglio's" },
    { date: "2027-02-11", venue: "Consiglio's" },
    { date: "2027-02-18", venue: "Consiglio's" },
  ] satisfies ClassDate[],
  noUpcoming: "No future dates are listed right now. Consiglio's posts new evenings on its own calendar, or ask Ray about a class of your own.",
  pastHeading: "Earlier demonstrations",
  menuHeading: "On the class menus",
  menuNote: "Dishes from Consiglio's published menus for Ray's demonstrations. Each evening has its own menu.",
  menu: ["Lobster bisque", "Penne alla vodka", "Tuscan shrimp", "Chicken Marsala", "Broccoli rabe", "Shrimp Provençal", "Tiramisu", "Crème brûlée"],
  kitchenCompany: {
    eyebrow: "At The Kitchen Company, North Haven",
    heading: "Hands-on classes.",
    body: "Ray has taught hands-on classes at The Kitchen Company in North Haven, as the Hartford Courant reported in December 2025. Ask Ray when the next one is.",
    cta: { href: "/inquire?experience=cooking-with-ray", label: "Ask about the next class" },
  },
  private: {
    eyebrow: "A class of your own",
    heading: "Your kitchen, your people.",
    body: "A lesson at home for friends, family or a team: a menu chosen together, cooked together, then eaten together. Tell Ray who is coming and what you would like to learn.",
    cta: { href: "/inquire?experience=cooking-with-ray", label: "Plan a private lesson" },
    slot: "classes-portrait",
  },
};

/** /experiences › Where Ray teaches: a pointer to /classes. */
export const teaching = {
  eyebrow: "Where Ray teaches",
  heading: "Classes in New Haven County.",
  body: "Ray leads cooking demonstrations at Consiglio's in New Haven and has taught hands-on classes at The Kitchen Company in North Haven. See the dates, or plan a class of your own.",
  slot: "teach-venue-experiences",
  cta: { href: "/classes", label: "Classes and dates" },
};

// ── /community ───────────────────────────────────────────────────────────

export const communityPage = {
  seo: {
    title: "Community: The CT Food & Fire Project | Chef Ray Gennaro",
    description: "Since 2020 Chef Ray Gennaro has cooked restaurant-quality meals for Connecticut fire departments through the CT Food & Fire Project, and mentored young cooks.",
  },
  eyebrow: "Community",
  lines: ["Cooking for the people", "who look after everyone."] as [string, string],
  lead: "Some of Ray's most important meals are never booked. They go to firehouses across Connecticut and to young cooks learning the work.",
  fire: {
    eyebrow: "The CT Food & Fire Project",
    heading: "A proper dinner for the crew on shift.",
    body: [
      "Ray started the CT Food & Fire Project in 2020 to cook for Connecticut's fire departments. He told The Chronicle that a department's donation fed the whole crew on shift, however many were there, and that he means to reach every fire department in Connecticut.",
      "The Chronicle followed his deliveries to departments including Willimantic's, and WTNH reported a three-course dinner he brought to New Haven's Hill Station.",
    ],
    sources: ["chronicle", "wtnh", "courant"] as SourceId[],
    cta: { href: "/inquire?intent=community", label: "A department or sponsor can write to Ray" },
    slot: "community-firehouse",
  },
  mentoring: {
    eyebrow: "Mentoring",
    heading: "Passing the work on.",
    body: "Ray has mentored young cooks through the Share Your Skills mentoring program, in sessions held at Michelina's on State Street in New Haven.",
    sources: ["rayPosts"] as SourceId[],
  },
};

// ── /experiences › Also by arrangement ───────────────────────────────────

export const alsoByArrangement = {
  eyebrow: "Also by arrangement",
  heading: "Beyond the dinner itself.",
  lead: "Ask about any of these through the inquiry. Each is arranged individually. Nothing is sold or booked on this site.",
  items: [
    { name: "Catering and trays", body: "Trays for holidays, homes and offices across Connecticut, from the family-style dishes Ray is known for.", href: "/inquire?experience=catering", label: "Ask about catering" },
    { name: "Demonstrations for groups", body: "A cooking demonstration for a workplace, a club or a celebration, with the dinner that goes with it.", href: "/inquire?experience=cooking-with-ray", label: "Ask about a demonstration" },
    { name: "An evening as a gift", body: "Give someone a dinner or a lesson with Ray. Tell him who it is for and he will arrange it with you.", href: "/inquire?experience=gift", label: "Ask about a gift" },
    { name: "Food truck", body: "Food truck service has appeared among Ray's services. Ask whether it suits your event.", href: "/inquire?experience=catering", label: "Ask about the truck" },
  ],
  slot: "catering-tray",
};

// ── /menus › Dishes Ray has named ────────────────────────────────────────

export const namedDishes = {
  eyebrow: "From Ray's own posts",
  heading: "Dishes Ray has named.",
  note: "Plates Ray has cooked and posted under these names, and dishes from his class menus. They show his range, not a menu to order from: every menu is written for its evening.",
  groups: [
    { title: "From his kitchen", dishes: ["Fried burrata", "Clams casino", "Pan-fried polenta", "Seafood risotto", "Loaded shells", "Sausage and peppers", "Chicken Parmesan", "Stuffed lobster"] },
    { title: "From his classes", dishes: classesPage.menu },
  ],
  recipe: { label: "Published recipe: Fumo Burrata Fritta, in Edible Nutmeg", href: sources.edible.url },
  slot: "menu-posted",
};

// ── Home › More of Ray's world ───────────────────────────────────────────

export const homeWorld = {
  eyebrow: "More of Ray's world",
  heading: "The kitchen is only part of it.",
  items: [
    { href: "/chef#where-it-started", kicker: "Heritage", title: "His father's restaurants", body: "Gennaro's Ristorante D'Amalfi, Christina's Cafe and the kitchens where Ray started." },
    { href: "/classes", kicker: "Classes", title: "Demonstrations in New Haven", body: "Four courses and the reasons behind them, at Consiglio's on Wooster Street." },
    { href: "/press", kicker: "Press", title: "In print and on air", body: "The Hartford Courant, News 12, iHeart and a recipe in Edible Nutmeg." },
    { href: "/community", kicker: "Community", title: "The CT Food & Fire Project", body: "Dinners for Connecticut's fire departments, since 2020." },
  ],
};
