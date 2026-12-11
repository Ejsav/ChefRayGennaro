import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// One rule for every crawler: everything public may be crawled, including by
// search, answer-engine and AI-assistant crawlers. Only the inquiry API and
// private invitations are closed (both also send noindex). Whether to refuse
// model-training crawlers (GPTBot, Google-Extended, Applebot-Extended,
// ClaudeBot, CCBot) is the owner's decision; none of them is refused today.
// See docs/discovery/PLATFORMS.md before changing this.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/invite/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
