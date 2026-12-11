import type { Metadata } from "next";
import { site } from "@/lib/site";

// The share card (app/opengraph-image.tsx) and the Open Graph defaults from
// the root layout. Next replaces a parent's openGraph object whole when a page
// sets its own, so a page's title and URL would otherwise drop the card, the
// site name, the type and the locale. Every page goes through pageMeta.
export const shareCard = { url: "/opengraph-image", width: 1200, height: 630, alt: "Chef Ray Gennaro | Private chef in Connecticut" };
const openGraphDefaults = { type: "website" as const, siteName: site.publicName, locale: "en_US", images: [shareCard] };

// Search, honestly. Until launch (site.prelaunch) no page is indexed, so no
// search engine presents unapproved copy about a real person. Links are still
// followed. After launch every page is indexable.
export function pageMeta(meta: Metadata): Metadata {
  const withCard: Metadata = meta.openGraph ? { ...meta, openGraph: { ...openGraphDefaults, ...meta.openGraph } as Metadata["openGraph"] } : meta;
  return site.prelaunch ? { ...withCard, robots: { index: false, follow: true } } : withCard;
}
