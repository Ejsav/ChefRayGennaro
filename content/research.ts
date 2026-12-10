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
    read: "The funeral home's notice read through a search index on 2026-12-08; the Legacy page could not be opened. Used only for his restaurants, his birthplace and the name of his son, Raymond Aurioso.",
  },
  stateRecord: {
    id: "stateRecord", outlet: "Connecticut Secretary of the State", date: "2021-05-24", kind: "record",
    title: "Business registration: CHEF RAY GENNARO LLC",
    read: "As recorded in the research report of 2026-12-06 (docs/ray-master/04_RESEARCH_AND_APPROVAL), which names Raymond Gennaro Aurioso as the company's principal. Used for the company name, its 2021 formation and his full name.",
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
  { when: "Early years", what: "Works the line at Gennaro's Ristorante D'Amalfi, his father's restaurant in New Haven, from a young age.", sources: ["register", "patch"] },
  { when: "Training", what: "Studies culinary arts at Johnson & Wales University.", sources: ["courant", "rayPosts"] },
  { when: "After college", what: "Runs Christina's Cafe, which his father passed to him.", sources: ["register"] },
  { when: "Restaurant years", what: "Cooks in kitchens including the Waverly Inn in Chester, La Foresta in Killingworth and Consiglio's in New Haven, then privately for clients around the country.", sources: ["register"] },
  { when: "2020", what: "Starts the CT Food & Fire Project, cooking for Connecticut fire departments, and Chef Ray's Gourmet, his private dining and catering business.", sources: ["chronicle", "rayPosts"] },
  { when: "2021", what: "Registers Chef Ray Gennaro LLC in Connecticut, and develops a private-island dining concept off Long Island.", sources: ["stateRecord", "register"] },
  { when: "2025", what: "Joins The Vinnie Penn Project on air in January, is featured on News 12 for his menu at Michelina's in March, and in the Hartford Courant for his house calls in December.", sources: ["vinniePenn", "news12", "courant"] },
  { when: "2026", what: "Leads Italian cooking demonstrations at Consiglio's in New Haven throughout the year.", sources: ["consiglios"] },
];

/** /chef › In print and on air. */
export const record = {
  eyebrow: "In print and on air",
  heading: "Chef Ray in the press",
  items: [
    {
      kind: "In print",
      outlet: "Hartford Courant",
      title: "“A CT chef is dubbed the Michael Jordan of cooking”",
      detail: "Pam McLoughlin on Chef Ray's house calls and what his clients say about them. December 14, 2025.",
      href: sources.courant.url as string | undefined,
    },
    {
      kind: "On air",
      outlet: "iHeartRadio, Hartford",
      title: "In the studio",
      detail: "Chef Ray at the iHeartRadio studio in Hartford, December 2025.",
      href: undefined as string | undefined,
      slot: "record-radio",
    },
  ],
  more: { href: "/press", label: "View Press Coverage" },
  note: "Headlines are the publications' own.",
};

// ── /press ───────────────────────────────────────────────────────────────

export type Coverage = { source: SourceId; kind: string; summary: string };

export const pressPage = {
  seo: {
    title: "Press & Media | Chef Ray Gennaro, Private Chef in New Haven, Connecticut",
    description: "Chef Ray Gennaro in the Hartford Courant, the New Haven Register, News 12, WTNH and on iHeartRadio, with a fact sheet for editors and media inquiries.",
  },
  eyebrow: "Press & media",
  lines: ["In the press", "and on air"] as [string, string],
  lead: "Newspaper features, television, radio and a published recipe. Each item links to the original.",
  coverage: [
    { source: "courant", kind: "Feature", summary: "Chef Ray's in-home dinners, for which he brings his own equipment, cooks for groups of up to twenty and leaves the kitchen clean. The feature also covers his classes and his meals for firefighters." },
    { source: "news12", kind: "Television", summary: "Michelina's Apizza & Ristorante on State Street, New Haven, and Chef Ray's menu there, which ranges across American, Spanish and Italian cooking." },
    { source: "register", kind: "Feature", summary: "Chef Ray's path from his father's kitchens to restaurants across Connecticut, and his 2021 private-island dining concept. The price in the headline was for that concept, not a current rate." },
    { source: "patch", kind: "News", summary: "A summary of the Register's report." },
    { source: "chronicle", kind: "Community", summary: "The CT Food & Fire Project, with deliveries to fire departments including Willimantic's." },
    { source: "wtnh", kind: "Television", summary: "A three-course dinner Chef Ray delivered to New Haven's Hill Station." },
  ] satisfies Coverage[],
  onAir: [
    { source: "vinniePenn", kind: "Radio", summary: "Chef Ray on L'Ora Italiana, the show's Italian-American segment, January 2025." },
    { source: "communityAccess", kind: "Podcast", summary: "“Connecticut Food and Fire,” an episode of the Connecticut program Community Access." },
  ] satisfies Coverage[],
  studio: { slot: "press-studio", caption: "At the iHeartRadio studio in Hartford, December 2025" },
  recipe: { source: "edible" as SourceId, summary: "Chef Ray's smoked burrata, wrapped in prosciutto and basil, fried golden and served over marinara with pesto and Parmesan." },
  kit: {
    eyebrow: "For editors and producers",
    heading: "Media fact sheet",
    short:
      "Chef Ray Gennaro (Raymond Gennaro Aurioso) is a Connecticut chef who grew up in his father's restaurant kitchens around New Haven. He cooks private dinners, celebrations and events through Chef Ray's Gourmet, teaches cooking demonstrations and classes in New Haven County, and cooks for the state's fire departments through the CT Food & Fire Project.",
    facts: [
      ["Full name", "Raymond Gennaro Aurioso"],
      ["Based in", "New Haven, Connecticut"],
      ["Business", "Chef Ray's Gourmet (Chef Ray Gennaro LLC), private dining, celebrations, catering and trays"],
      ["Training", "Johnson & Wales University, culinary arts"],
      ["Teaches", "Consiglio's, New Haven, and The Kitchen Company, North Haven"],
      ["Community", "CT Food & Fire Project, since 2020"],
      ["Published recipe", "Fumo Burrata Fritta, Edible Nutmeg"],
    ] as [string, string][],
    photos: "Photography on this site is Chef Ray's own or by Stealth Paradyse Studios. Please ask before using any image.",
    cta: { href: "/inquire?intent=media", label: "Request an Interview or Photos" },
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
  lines: ["Cooking classes", "with Chef Ray"] as [string, string],
  lead: "Join an Italian cooking demonstration in New Haven, or book a private lesson in your own kitchen. Chef Ray teaches the way he cooks, explaining the reason behind every step.",
  consiglios: {
    eyebrow: "At Consiglio's, New Haven",
    heading: "An evening of Italian cooking at Consiglio's",
    body: "Chef Ray leads Italian cooking demonstrations at Consiglio's on Wooster Street. Each evening includes a four-course dinner, the cooking demonstration and a recipe booklet to take home. Consiglio's lists tickets at $85 per person, and registration is through Consiglio's.",
    datesHeading: "Upcoming dates",
    datesNote: "Dates as listed by Consiglio's. Seats and times are confirmed by Consiglio's when you register.",
    cta: { href: sources.consiglios.url, label: "Register with Consiglio's" },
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
  noUpcoming: "No upcoming dates are listed right now. Consiglio's posts new evenings on its calendar, or you can ask about a private lesson.",
  pastHeading: "Past demonstrations",
  menuHeading: "On the class menus",
  menuNote: "Dishes from Consiglio's menus for Chef Ray's demonstrations. Each evening has its own menu.",
  menu: ["Lobster bisque", "Penne alla vodka", "Tuscan shrimp", "Chicken Marsala", "Broccoli rabe", "Shrimp Provençal", "Tiramisu", "Crème brûlée"],
  kitchenCompany: {
    eyebrow: "At The Kitchen Company, North Haven",
    heading: "Hands-on classes",
    body: "Chef Ray has taught hands-on classes at The Kitchen Company in North Haven, where guests cook alongside him. Ask about the next one.",
    cta: { href: "/inquire?experience=cooking-with-ray", label: "Ask About the Next Class" },
  },
  private: {
    eyebrow: "A class of your own",
    heading: "A lesson in your own kitchen",
    body: "A private lesson at home for friends, family or a team, with a menu you choose together, cook together and then sit down to share. Tell Chef Ray who's coming and what you'd like to learn.",
    cta: { href: "/inquire?experience=cooking-with-ray", label: "Ask About a Private Lesson" },
    slot: "classes-portrait",
  },
};

/** /experiences › Where Ray teaches: a pointer to /classes. */
export const teaching = {
  eyebrow: "Public classes",
  heading: "Classes in New Haven County",
  body: "Chef Ray leads cooking demonstrations at Consiglio's in New Haven and has taught hands-on classes at The Kitchen Company in North Haven. Public classes are booked through the venue.",
  slot: "teach-venue-experiences",
  cta: { href: "/classes", label: "Explore Cooking Classes" },
};

// ── /community ───────────────────────────────────────────────────────────

export const communityPage = {
  seo: {
    title: "The CT Food & Fire Project | Chef Ray Gennaro",
    description: "Since 2020, Chef Ray Gennaro has cooked dinners for Connecticut fire departments through the CT Food & Fire Project, and mentored young cooks in New Haven.",
  },
  eyebrow: "Community",
  lines: ["Cooking for", "those who serve"] as [string, string],
  lead: "Some of Chef Ray's most meaningful meals go to firehouses across Connecticut and to young cooks learning the trade.",
  fire: {
    eyebrow: "The CT Food & Fire Project",
    heading: "A proper dinner for the crew on shift",
    body: [
      "Chef Ray started the CT Food & Fire Project in 2020 to cook for Connecticut's fire departments. He has told The Chronicle that one donation can feed the whole crew on shift, however many are there, and that his goal is to reach every fire department in Connecticut.",
      "His deliveries have included dinners for the Willimantic fire department and a three-course meal for New Haven's Hill Station, covered by The Chronicle and WTNH.",
    ],
    sources: ["chronicle", "wtnh", "courant"] as SourceId[],
    cta: { href: "/inquire?intent=community", label: "Get Involved" },
    slot: "community-firehouse",
  },
  mentoring: {
    eyebrow: "Culinary mentorship",
    heading: "Passing the craft on",
    body: "Chef Ray has mentored young cooks through the Share Your Skills mentoring program, in sessions at Michelina's on State Street in New Haven.",
    sources: ["rayPosts"] as SourceId[],
  },
};

// ── /experiences › Also by arrangement ───────────────────────────────────

export const alsoByArrangement = {
  eyebrow: "Catering & more",
  heading: "Catering, gifts and group demonstrations",
  lead: "Each of these is arranged individually through the inquiry. Nothing is sold or booked instantly on this site.",
  items: [
    { name: "Catering and trays", body: "Family-style trays for holidays, homes and offices across Connecticut. Tell Chef Ray the date, the number of people and what you'd like, and he'll follow up with options.", href: "/inquire?experience=catering", label: "Request a Catering Quote" },
    { name: "Demonstrations for groups", body: "A cooking demonstration for a workplace, a club or a celebration, with dinner to follow.", href: "/inquire?experience=cooking-with-ray", label: "Ask About a Demonstration" },
    { name: "A gift experience", body: "Give someone a dinner or a lesson with Chef Ray. Tell him who it's for, and he'll arrange it with you.", href: "/inquire?experience=gift", label: "Ask About a Gift" },
    { name: "Food truck", body: "Food truck service has been part of Chef Ray's offerings. Ask whether it suits your event.", href: "/inquire?experience=catering", label: "Ask About the Food Truck" },
  ],
  slot: "catering-tray",
};

// ── /menus › Dishes Ray has named ────────────────────────────────────────

export const namedDishes = {
  eyebrow: "From Chef Ray's kitchen",
  heading: "Dishes Chef Ray has cooked and taught",
  note: "Dishes from Chef Ray's kitchen and his class menus. They show his range, and your own menu is written for your event.",
  groups: [
    { title: "From his kitchen", dishes: ["Fried burrata", "Clams casino", "Pan-fried polenta", "Seafood risotto", "Loaded shells", "Sausage and peppers", "Chicken Parmesan", "Stuffed lobster"] },
    { title: "From his classes", dishes: classesPage.menu },
  ],
  recipe: { label: "Read his recipe for Fumo Burrata Fritta in Edible Nutmeg", href: sources.edible.url },
  slot: "menu-posted",
};
