import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { places } from "@/content/places";

// Before launch the sitemap is empty: nothing should be found in search until
// Ray has approved the content (see lib/seo.ts). After launch it lists every page.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  if (site.prelaunch) return [];
  return [
    page("/", 1),
    page("/experiences", 0.9),
    page("/weddings", 0.9),
    page("/destination-dining", 0.9),
    page("/menus", 0.8),
    page("/chef", 0.8, "yearly"),
    page("/gallery", 0.7),
    page("/classes", 0.8),
    page("/press", 0.7),
    page("/community", 0.6),
    page("/private-chef", 0.8),
    // only published places: conditional ones stay out until confirmed
    ...places.map((p) => page(`/private-chef/${p.slug}`, 0.8)),
    page("/questions", 0.7),
    page("/inquire", 0.9, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
