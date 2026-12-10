// Single source of truth for brand facts used in UI, metadata and JSON-LD.
// Chef Ray Gennaro is a real person: every fact below marked PENDING is a
// placeholder carried over from the template and must be confirmed by Ray
// before launch. The full list lives in docs/FACTS_PENDING.md.

// The canonical origin. The official address is www.chefraygennaro.com
// (attached to the `chef-ray-gennaro` project; the apex redirects to it).
// Explicit env wins; a production build on Vercel always uses the official
// address, so canonical URLs, the sitemap, structured data and llms.txt never
// name the vercel.app host or the redirecting apex.
export const officialOrigin = "https://www.chefraygennaro.com";
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "production" ? officialOrigin : vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000");

/**
 * A local review build (`NEXT_PUBLIC_REVIEW=1 npm run build`), for Eric and
 * Ray to see what the switches above and the pending photographs would
 * release. It shows every gated section and every photograph not rejected,
 * each marked as unapproved, under a banner, and noindexed. next.config.ts
 * refuses to build it on Vercel, so it can never be deployed.
 */
export const reviewBuild = process.env.NEXT_PUBLIC_REVIEW === "1";

export const site = {
  /**
   * The pre-launch switch. While true:
   *  - every page is noindexed and the sitemap is empty;
   *  - no structured data describing Ray or his business is published
   *    (breadcrumbs, which describe only navigation, still are);
   *  - a quiet bar above the navigation says the site is a preview whose
   *    content awaits Chef Ray's approval.
   * The inquiry is real either way (lib/leads.ts). Set to false only when
   * Eric confirms launch and docs/FACTS_PENDING.md is empty.
   */
  // Launched by Eric, 2026-12-08, with the facts in docs/FACTS_PENDING.md still open.
  // A local review build (below) behaves as a preview: noindexed, no
  // structured data, and the notice bar says it is not for publication.
  prelaunch: reviewBuild,
  name: "Ray Gennaro",
  /** How the copy refers to him after first mention. */
  shortName: "Chef Ray",
  house: "Private Chef",
  url: origin.replace(/\/$/, ""),
  // CONFIRM: set NEXT_PUBLIC_CONTACT_EMAIL once the inbox exists. Until then
  // no address is shown anywhere; every "write to us" becomes a request link.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  /** The public name, used on first mention (copy deck: "Chef Ray Gennaro"). */
  publicName: "Chef Ray Gennaro",
  /**
   * His full legal name: the principal of CHEF RAY GENNARO LLC in the
   * Connecticut Secretary of the State's records (stateRecord), and the son
   * named in his father's obituary (obituary). Used in the biography and in
   * structured data; the public brand stays "Chef Ray Gennaro".
   */
  legalName: "Raymond Gennaro Aurioso",
  /** The registered business (stateRecord) and the trading name of his private dining and catering (rayPosts). */
  company: "Chef Ray Gennaro LLC",
  brand: "Chef Ray's Gourmet",
  // Home base, from the approved copy deck (docs/ray-master). Anything beyond
  // Connecticut is "considered by arrangement" until Ray confirms it.
  region: "Connecticut",
  serviceArea: ["Connecticut"],
  /**
   * Current service boundaries the record does not establish (travel, the
   * water, islands, other states). These are real conflicts, not unresolved
   * details: the 2021 island concept is history, and nothing shows Ray offers
   * these today. Destination requests stay inquiry-only (docs/EXECUTIVE.md).
   * Flip one to true only on Eric's word that Ray offers it now.
   */
  confirmed: {
    /** current travel service: Experience IV and destination wording */
    travel: false,
    /** waterfront and onboard dining: the "On the water" tile and page */
    water: false,
    /** new private-island engagements */
    islands: false,
    /** New York City as a service area */
    newYorkCity: false,
    /** the Hamptons as a service area */
    hamptons: false,
    /** Florida as a service area */
    florida: false,
  },
  /** The home-base line (mobile menu, footer): where he is based, and that travel is discussed. */
  announcement: "Based in New Haven, Connecticut · Destination inquiries welcome",
  description:
    "Chef Ray Gennaro is a private chef raised in his family's Italian-American restaurant kitchens in New Haven. Private dining, weddings and celebrations, private events and destination dining, with menus written for each occasion.",
  // The optional music behind the Sound button (components/system/Ambience).
  // Off until a visitor asks; streamed only then.
  // CONFIRM: the licence for this recording covers use on a commercial site.
  ambience: "/audio/kitchen-music.mp3",
  social: {
    // Ray's own account: the research collection is screenshots of its posts
    // (docs/media/RESEARCH_COLLECTION.md). The direct contact that does not
    // depend on the inquiry's email channel.
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "chefraygennaro",
  },
} as const;

/** The builder of the site, credited quietly in the footer. */
export const builder = {
  name: "Eric Jokl",
  // CONFIRM: the builder's own site. Used for the footer credit only.
  url: process.env.NEXT_PUBLIC_BUILDER_URL || "https://ericjokl.com",
} as const;

// Navigation (flagship directive of 2026-12-10): the header names the reasons
// people hire Chef Ray, then the food, the work and the man, and one action.
// Classes, press, community, service area and FAQs stay one step away in the
// mobile menu's second row and the footer. Labels match wherever they appear.
export const nav = [
  { href: "/experiences", label: "Experiences" },
  { href: "/weddings", label: "Weddings" },
  { href: "/destination-dining", label: "Destination Dining" },
  { href: "/menus", label: "Menus" },
  { href: "/gallery", label: "Portfolio" },
  { href: "/chef", label: "Meet the Chef" },
  { href: "/inquire", label: "Plan Your Event" },
] as const;

/** The smaller second row of the mobile menu. */
export const secondaryNav = [
  { href: "/classes", label: "Cooking Classes" },
  { href: "/press", label: "Press" },
  { href: "/community", label: "Community" },
  { href: "/private-chef", label: "Service Area" },
  { href: "/questions", label: "FAQs" },
] as const;

/** The one primary action, in the header, the mobile bar and every close. */
export const primaryAction = { href: "/inquire", label: "Plan Your Event" } as const;

export const footerNav = {
  explore: [
    { href: "/experiences", label: "Private Dining" },
    { href: "/weddings", label: "Weddings & Celebrations" },
    { href: "/destination-dining", label: "Destination Dining" },
    { href: "/experiences#private-events", label: "Private Events" },
    { href: "/classes", label: "Cooking Classes" },
    { href: "/menus", label: "Sample Menus" },
  ],
  ray: [
    { href: "/chef", label: "Meet the Chef" },
    { href: "/gallery", label: "Portfolio" },
    { href: "/press", label: "Press" },
    { href: "/community", label: "Community" },
    { href: "/private-chef", label: "Service Area" },
    { href: "/questions", label: "FAQs" },
  ],
  begin: [
    { href: "/inquire", label: "Plan Your Event" },
    { href: "/inquire?experience=catering&from=/", label: "Catering & Trays" },
    { href: "/inquire?intent=media", label: "Press Inquiries" },
  ],
} as const;


