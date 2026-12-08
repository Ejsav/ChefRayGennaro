// Single source of truth for brand facts used in UI, metadata and JSON-LD.
// Chef Ray Gennaro is a real person: every fact below marked PENDING is a
// placeholder carried over from the template and must be confirmed by Ray
// before launch. The full list lives in docs/FACTS_PENDING.md.

// The canonical origin. Explicit env wins; on Vercel we fall back to the
// project's live production address so canonical URLs, the sitemap and
// structured data never point at a domain that isn't serving the site yet.
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000");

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
  /** The announcement line above the navigation (copy deck, global). */
  announcement: "Based in Connecticut · Available by arrangement",
  description:
    "Discover intimate private dining, custom menus and chef-led gatherings with Chef Ray Gennaro, rooted in New Haven's Italian-American food tradition.",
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

// Copy deck, global: header navigation in this order.
// Grouped navigation (directive of 2026-12-08, section 16): the header keeps
// the paths people come for; the footer carries the rest.
export const nav = [
  { href: "/experiences", label: "Experiences" },
  { href: "/classes", label: "Classes" },
  { href: "/menus", label: "Menus" },
  { href: "/gallery", label: "Portfolio" },
  { href: "/chef", label: "Meet Ray" },
  { href: "/press", label: "Press" },
  { href: "/inquire", label: "Inquire" },
] as const;

/** The smaller second row of the mobile menu. */
export const secondaryNav = [
  { href: "/community", label: "Community" },
  { href: "/private-chef", label: "Where We Cook" },
  { href: "/questions", label: "Questions" },
] as const;

/** The header and mobile action button. */
export const primaryAction = { href: "/inquire", label: "Plan an evening" } as const;

// Copy deck, global: footer columns.
export const footerNav = {
  explore: [
    { href: "/experiences", label: "Experiences" },
    { href: "/classes", label: "Classes & Demonstrations" },
    { href: "/menus", label: "Menus & Dishes" },
    { href: "/gallery", label: "From Ray's Kitchen" },
    { href: "/private-chef", label: "Where We Cook" },
    { href: "/questions", label: "Questions" },
  ],
  ray: [
    { href: "/chef", label: "Meet Ray" },
    { href: "/chef#timeline", label: "Career" },
    { href: "/press", label: "Press & Media" },
    { href: "/community", label: "Community" },
  ],
  begin: [
    { href: "/inquire", label: "Plan an Evening" },
    { href: "/inquire?experience=catering", label: "Catering & Trays" },
    { href: "/inquire?intent=media", label: "Press Requests" },
  ],
} as const;


