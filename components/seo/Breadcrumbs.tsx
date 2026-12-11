import { site } from "@/lib/site";
import { breadcrumbNode, graph, webPageNode } from "@/lib/structured-data";

// Structured data for an interior page (no visual output; the header already
// orients the visitor): its BreadcrumbList and, after launch, its own WebPage
// node (type, place in the site, last content change). The last item is the page.
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const here = items[items.length - 1]!;
  const nodes = [breadcrumbNode(here.path, items), ...(site.prelaunch ? [] : [webPageNode(here.path, here.name, true)])];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(nodes)) }} />;
}

/** The home page's own node (it has no breadcrumb trail). */
export function HomePageJsonLd() {
  if (site.prelaunch) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph([webPageNode("/", site.publicName, false)])) }} />;
}
