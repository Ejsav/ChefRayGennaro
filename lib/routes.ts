// The public route registry: the one list of pages that are meant to be found.
// It drives the sitemap (app/sitemap.ts) and the discovery checks
// (tests/e2e/discovery.spec.ts, scripts/seo/audit.mjs). A page that is not
// here is not in the sitemap; a page here must answer 200, be indexable and
// carry a self-referencing canonical.
//
// `updated` is the date the page's own content last changed: the latest
// commit touching any of its `sources` (scripts/seo/lastmod.mjs reports drift
// and rewrites it with --write). It is what the sitemap publishes as lastmod.
// It is never the build time: Google and Bing use lastmod only while it stays
// consistently accurate, so a date that moves on every deploy is worse than none.
//
// Keep one route per line: scripts/seo/lastmod.mjs reads this file as text.

import { places } from "@/content/places";

export type PublicRoute = {
  path: string;
  /** YYYY-MM-DD: the last change to this page's own content */
  updated: string;
  /** files whose content this page renders (repository paths or prefixes) */
  sources: readonly string[];
};

const home = ["app/page.tsx", "content/home.ts", "content/experiences.ts", "components/home/", "components/sections/Hero.tsx", "components/sections/ChefInMotion.tsx", "components/sections/ExperiencesPreview.tsx", "components/sections/HomeInquiry.tsx"];

export const staticRoutes: readonly PublicRoute[] = [
  { path: "/", updated: "2026-12-11", sources: home },
  { path: "/experiences", updated: "2026-12-11", sources: ["app/experiences/page.tsx", "content/experiences.ts", "components/sections/ResearchServices.tsx", "components/sections/HowItWorks.tsx"] },
  { path: "/weddings", updated: "2026-12-11", sources: ["app/weddings/page.tsx", "content/services.ts", "components/sections/ServiceLanding.tsx"] },
  { path: "/destination-dining", updated: "2026-12-11", sources: ["app/destination-dining/page.tsx", "content/services.ts", "components/sections/ServiceLanding.tsx"] },
  { path: "/menus", updated: "2026-12-11", sources: ["app/menus/page.tsx", "content/menus.ts", "components/sections/MenuCard.tsx", "components/sections/NamedDishes.tsx"] },
  { path: "/chef", updated: "2026-12-11", sources: ["app/chef/page.tsx", "content/chef.ts", "components/sections/Chapters.tsx", "components/sections/Timeline.tsx", "components/sections/Record.tsx"] },
  { path: "/gallery", updated: "2026-12-11", sources: ["app/gallery/page.tsx", "content/gallery.ts", "components/sections/Gallery.tsx"] },
  { path: "/classes", updated: "2026-12-11", sources: ["app/classes/page.tsx", "content/research.ts"] },
  { path: "/press", updated: "2026-12-11", sources: ["app/press/page.tsx", "content/research.ts"] },
  { path: "/community", updated: "2026-12-11", sources: ["app/community/page.tsx", "content/research.ts"] },
  { path: "/private-chef", updated: "2026-12-11", sources: ["app/private-chef/page.tsx", "content/places.ts"] },
  { path: "/questions", updated: "2026-12-11", sources: ["app/questions/page.tsx", "content/faq.ts"] },
  { path: "/inquire", updated: "2026-12-11", sources: ["app/inquire/page.tsx", "content/faq.ts", "components/inquiry/"] },
  { path: "/privacy", updated: "2026-12-10", sources: ["app/privacy/page.tsx"] },
  { path: "/terms", updated: "2026-12-11", sources: ["app/terms/page.tsx"] },
];

/** Every published place page shares one template and one content file. */
export const placeRoute: PublicRoute = { path: "/private-chef/[place]", updated: "2026-12-11", sources: ["app/private-chef/[place]/page.tsx", "content/places.ts"] };

/** Every indexable public page, in sitemap order. Unpublished places are absent. */
export function publicRoutes(): PublicRoute[] {
  return [
    ...staticRoutes,
    ...places.map((p) => ({ ...placeRoute, path: `/private-chef/${p.slug}` })),
  ];
}
