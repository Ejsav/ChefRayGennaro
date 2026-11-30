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
  prelaunch: true,
  name: "Ray Gennaro",
  /** How the copy refers to him after first mention. */
  shortName: "Chef Ray",
  /** Two letters for the seal (components/ui/Monogram). */
  initials: ["R", "G"] as const,
  house: "Private Chef",
  url: origin.replace(/\/$/, ""),
  // CONFIRM: set NEXT_PUBLIC_CONTACT_EMAIL once the inbox exists. Until then
  // no address is shown anywhere; every "write to us" becomes a request link.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  // PENDING: home base and service area are template placeholders.
  region: "New York",
  serviceArea: ["New York", "The Hamptons", "Palm Beach", "Yachts", "Private islands", "Private aviation, by arrangement"],
  responseNote: "Every inquiry is read by Chef Ray's office and answered personally.",
  // PENDING: the description is a placeholder until the approved copy deck lands.
  description:
    "Chef Ray Gennaro — private chef. Private dinners for one table, cooking classes and celebrations, by arrangement.",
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

export const nav = [
  { href: "/experiences", label: "Experiences" },
  { href: "/menus", label: "Menus" },
  { href: "/chef", label: "The Chef" },
  { href: "/gallery", label: "Gallery" },
  { href: "/inquire", label: "Inquire" },
] as const;

// Secondary navigation (footer): everything a visitor or a search engine
// should reach in two clicks.
export const footerNav = [
  { href: "/experiences", label: "Experiences" },
  { href: "/menus", label: "Sample menus" },
  { href: "/chef", label: "The Chef" },
  { href: "/gallery", label: "Gallery" },
  { href: "/private-dining", label: "Where he cooks" },
  { href: "/questions", label: "Questions" },
  { href: "/inquire", label: "Request an evening" },
] as const;
