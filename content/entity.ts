// The verified entity registry: who Chef Ray Gennaro is and how his business
// is identified, in one place, with the source for every assertion. Structured
// data (lib/structured-data.ts) is generated from it; brand facts themselves
// stay in lib/site.ts and their evidence in content/research.ts.
//
// Rules: only what a source in content/research.ts (or Ray's own first-party
// account) supports; nothing private (no street address, coordinates, phone
// numbers or client names); external identifiers only when they demonstrably
// belong to Ray. Unknown is recorded as unknown, never guessed.

import { site } from "@/lib/site";
import { pressPage, sources, type Source, type SourceId } from "@/content/research";

/** The date this registry was last checked against its sources. */
export const entityVerifiedOn = "2026-12-11";

export const entity = {
  person: {
    publicName: site.publicName,
    legalName: site.legalName,
    alternateNames: [site.legalName, site.name],
    givenName: "Raymond",
    familyName: "Aurioso",
    jobTitle: "Private Chef",
    /** where he is based, as the site states it publicly (copy deck) */
    homeLocation: "New Haven, Connecticut",
    alumniOf: { name: "Johnson & Wales University", sources: ["courant", "rayPosts"] as SourceId[] },
    /** a licensed studio portrait (content/media.ts) */
    imageAsset: "ray-portrait-2601492",
    knowsAbout: ["Italian-American cooking", "Private dining", "Weddings and celebrations", "Private events", "Catering", "Cooking instruction"],
  },
  business: {
    name: site.publicName,
    brand: site.brand,
    legalName: site.company,
    /** Connecticut Secretary of the State record (stateRecord) */
    foundingDate: "2021-05-24",
    foundingSource: "stateRecord" as SourceId,
    /**
     * Locality only: where the business is based, as the site says on every
     * page. Ray serves clients where they are; there is no public premises,
     * so no street address or coordinates are ever published.
     */
    base: { addressLocality: "New Haven", addressRegion: "CT", addressCountry: "US" },
    areaServed: site.serviceArea,
  },
  /**
   * Profiles that are Ray's own (schema.org sameAs). Each must represent him,
   * not merely mention him: articles about him go in `press` instead.
   */
  profiles: [
    ...(site.social.instagram ? [{ platform: "Instagram", url: `https://www.instagram.com/${site.social.instagram}/`, evidence: "Ray's own account (rayPosts); linked from every page of the site" }] : []),
    { platform: "Edible Nutmeg", url: "https://ediblenutmeg.ediblecommunities.com/chef-ray-gennaro", evidence: "The publication's page for Chef Ray as a contributor (edible)" },
  ],
  /**
   * Google Business Profile. Unknown until Ray confirms the listing: set
   * NEXT_PUBLIC_GBP_URL to the listing's public Maps URL (and GOOGLE_PLACE_ID
   * for the reviews integration, lib/google-reviews.ts). When set, the
   * business's structured data names it as `hasMap` and `sameAs`.
   */
  googleBusinessProfile: {
    mapsUrl: process.env.NEXT_PUBLIC_GBP_URL || null,
  },
};

/** Coverage about Ray that the press page lists, with its source. */
export function pressReferences(): (Source & { url: string })[] {
  const ids = [...pressPage.coverage, ...pressPage.onAir].map((c) => c.source as SourceId);
  return [...ids, pressPage.recipe.source].map((id): Source => sources[id]).filter((s): s is Source & { url: string } => !!s.url);
}
