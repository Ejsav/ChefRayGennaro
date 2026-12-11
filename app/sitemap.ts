import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { publicRoutes } from "@/lib/routes";

// Every indexable page from the route registry (lib/routes.ts), each with the
// date its own content last changed. No priority or changefreq: Google and
// Bing ignore both. Empty in a preview build, where nothing is indexed (lib/seo.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  if (site.prelaunch) return [];
  return publicRoutes().map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified: r.updated,
  }));
}
