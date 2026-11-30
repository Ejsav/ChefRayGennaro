import type { Metadata } from "next";
import { site } from "@/lib/site";

// Search, honestly. Until launch (site.prelaunch) no page is indexed, so no
// search engine presents unapproved copy about a real person. Links are still
// followed. After launch every page is indexable.
export function pageMeta(meta: Metadata): Metadata {
  return site.prelaunch ? { ...meta, robots: { index: false, follow: true } } : meta;
}
