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
   * CONDITIONAL sections of the copy deck stay unpublished until Ray confirms
   * each capability in writing (docs/ray-master/04_RESEARCH_AND_APPROVAL).
   * Flip one to true only on Eric's word that Ray has confirmed it.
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
    // Research of 2026-12-08 (docs/FACTS_PENDING.md, rows R-01 to R-29). Each
    // releases copy and photographs already built (docs/RESEARCH_GATES.md).
    /** the family restaurants by name, and the archival photograph (R-01–R-04, R-08) */
    heritage: false,
    /** the Johnson & Wales credential (R-05, R-06) */
    education: false,
    /** In print and on air: the Hartford Courant feature and the radio visit (R-09, R-11) */
    press: false,
    /** naming Consiglio's and The Kitchen Company as places Ray teaches (row 6, R-12, R-13) */
    venues: false,
    /** mentoring and meals for firefighters (R-14, R-15, R-24) */
    community: false,
    /** catering, holiday trays and Connecticut delivery (R-19) */
    catering: false,
    /** gift certificates (R-20) */
    giftCertificates: false,
    /** food truck service (R-23) */
    foodTruck: false,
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
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "", // CONFIRM: handle without @; hidden while empty
  },
} as const;

/** The builder of the site, credited quietly in the footer. */
export const builder = {
  name: "Eric Jokl",
  // CONFIRM: the builder's own site. Used for the footer credit only.
  url: process.env.NEXT_PUBLIC_BUILDER_URL || "https://ericjokl.com",
} as const;

// Copy deck, global: header navigation in this order.
export const nav = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
  { href: "/menus", label: "Menus" },
  { href: "/gallery", label: "Portfolio" },
  { href: "/chef", label: "Meet Ray" },
  { href: "/private-chef", label: "Where We Cook" },
  { href: "/inquire", label: "Inquire" },
] as const;

/** The header and mobile action button. */
export const primaryAction = { href: "/inquire", label: "Plan an evening" } as const;

// Copy deck, global: footer columns.
export const footerNav = {
  explore: [
    { href: "/experiences", label: "Experiences" },
    { href: "/menus", label: "Sample Menus" },
    { href: "/gallery", label: "From Ray's Kitchen" },
    { href: "/chef", label: "Meet Ray" },
    { href: "/private-chef", label: "Where We Cook" },
    { href: "/questions", label: "Questions" },
  ],
  begin: [
    { href: "/inquire", label: "Plan an Evening" },
    { href: "/inquire", label: "Contact by Inquiry" },
  ],
} as const;


/** Whether a research switch is on (always, in a review build). */
export function isConfirmed(key: keyof typeof site.confirmed): boolean {
  return reviewBuild || site.confirmed[key];
}

