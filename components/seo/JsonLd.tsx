import { site } from "@/lib/site";
import { graph, personNode, serviceNode, websiteNode } from "@/lib/structured-data";

// The site-wide graph: Ray as a Person, his practice as a ProfessionalService
// with its offer catalogue, and the WebSite. Built from the entity registry
// (content/entity.ts) by lib/structured-data.ts. Nothing is published in a
// preview build (site.prelaunch).
export function JsonLd() {
  if (site.prelaunch) return null;
  const data = graph([personNode(), serviceNode(), websiteNode()]);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
