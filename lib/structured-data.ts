// Typed builders for the site's JSON-LD, generated from the entity registry
// (content/entity.ts), the route registry (lib/routes.ts) and the content the
// pages render. Every node has a stable @id under the official origin, so the
// nodes on different pages describe one graph.
//
// What is deliberately absent: Review and AggregateRating (no self-serving
// ratings, ever; Google reviews, if shown, stay Google's), prices and offers
// with prices, street address and coordinates, and any claim a source in
// content/research.ts does not support.

import { site } from "@/lib/site";
import { mediaAsset } from "@/lib/media";
import { experiences, experienceHref } from "@/content/experiences";
import { entity, pressReferences } from "@/content/entity";
import { sources } from "@/content/research";
import { publicRoutes } from "@/lib/routes";

type Node = Record<string, unknown>;

export const ids = {
  chef: `${site.url}/#chef`,
  service: `${site.url}/#service`,
  website: `${site.url}/#website`,
  page: (path: string) => `${pageUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${pageUrl(path)}#breadcrumb`,
};

export const pageUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

function portrait(): Node | undefined {
  const img = mediaAsset(entity.person.imageAsset);
  if (!img) return undefined;
  return {
    "@type": "ImageObject",
    url: `${site.url}${img.src}`,
    width: img.width,
    height: img.height,
    caption: img.alt,
    ...(img.credit ? { creditText: img.credit } : {}),
  };
}

// A published recipe is listed as a CreativeWork: a Recipe node without its
// ingredients would be reported as an invalid recipe by Search Console.
const kindType: Record<string, string> = { journalism: "NewsArticle" };

export function personNode(): Node {
  const p = entity.person;
  return {
    "@type": "Person",
    "@id": ids.chef,
    name: p.publicName,
    alternateName: p.alternateNames,
    givenName: p.givenName,
    familyName: p.familyName,
    jobTitle: p.jobTitle,
    url: `${site.url}/chef`,
    ...(portrait() ? { image: portrait() } : {}),
    homeLocation: { "@type": "City", name: p.homeLocation },
    alumniOf: { "@type": "CollegeOrUniversity", name: p.alumniOf.name },
    knowsAbout: p.knowsAbout,
    sameAs: entity.profiles.map((x) => x.url),
    // Coverage about him, as the press page lists it: what was published, by whom.
    subjectOf: pressReferences().map((s) => ({
      "@type": kindType[s.kind] ?? "CreativeWork",
      name: s.title,
      url: s.url,
      ...(s.date && /^\d{4}-\d{2}-\d{2}$/.test(s.date) ? { datePublished: s.date } : {}),
      ...(s.author ? { author: { "@type": "Person", name: s.author } } : {}),
      publisher: { "@type": "Organization", name: s.outlet },
    })),
    worksFor: { "@id": ids.service },
  };
}

export function serviceNode(): Node {
  const b = entity.business;
  const gbp = entity.googleBusinessProfile.mapsUrl;
  return {
    "@type": "ProfessionalService",
    "@id": ids.service,
    name: b.name,
    alternateName: b.brand,
    legalName: b.legalName,
    url: site.url,
    logo: `${site.url}/icon.png`,
    ...(portrait() ? { image: portrait() } : {}),
    ...(site.email ? { email: site.email } : {}),
    description: site.description,
    founder: { "@id": ids.chef },
    foundingDate: b.foundingDate,
    // Locality only: based in New Haven, serving clients where they are.
    address: { "@type": "PostalAddress", ...b.base },
    areaServed: b.areaServed.map((name) => ({ "@type": "State", name })),
    ...(gbp ? { hasMap: gbp } : {}),
    sameAs: [...entity.profiles.filter((x) => x.platform === "Instagram").map((x) => x.url), ...(gbp ? [gbp] : [])],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Private dining experiences",
      itemListElement: [
        ...experiences.map((e) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: e.name, description: e.lead, url: `${site.url}${experienceHref(e)}` },
        })),
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Weddings and celebrations", url: `${site.url}/weddings` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Destination dining", url: `${site.url}/destination-dining` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cooking classes and demonstrations", url: `${site.url}/classes` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Catering and trays", url: `${site.url}/experiences#also-by-arrangement` } },
      ],
    },
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    name: site.publicName,
    url: site.url,
    inLanguage: "en-US",
    publisher: { "@id": ids.service },
    about: { "@id": ids.chef },
  };
}

/** The page type, chosen by what the page is about. */
const pageType = (path: string) =>
  path === "/chef" ? "ProfilePage" : path === "/inquire" ? "ContactPage" : path === "/press" || path === "/gallery" ? "CollectionPage" : "WebPage";

/** A page's own node: what it is, what it belongs to and when its content last changed. */
export function webPageNode(path: string, name: string, withBreadcrumb: boolean): Node {
  const updated = publicRoutes().find((r) => r.path === path)?.updated;
  const type = pageType(path);
  return {
    "@type": type,
    "@id": ids.page(path),
    url: pageUrl(path),
    name,
    inLanguage: "en-US",
    isPartOf: { "@id": ids.website },
    about: { "@id": path === "/" || path === "/chef" || path === "/press" ? ids.chef : ids.service },
    ...(type === "ProfilePage" ? { mainEntity: { "@id": ids.chef } } : {}),
    ...(withBreadcrumb ? { breadcrumb: { "@id": ids.breadcrumb(path) } } : {}),
    ...(updated ? { dateModified: updated } : {}),
  };
}

/**
 * Consiglio's demonstrations still to come, as Consiglio's lists them
 * (classesPage.dates, filtered by the page against today's date). They state
 * the schedule for engines and assistants that read it ("when is Chef Ray's
 * next class?"). The venue is named with its locality only, under the rule
 * against street addresses, and the page lists several dates; both keep these
 * out of Google's event experience, which wants one event per page and a full
 * address. No price: the listed price belongs to Consiglio's and may change.
 */
export function classEventNodes(dates: readonly { date: string }[]): Node[] {
  return dates.map((d) => ({
    "@type": "Event",
    "@id": `${pageUrl("/classes")}#class-${d.date}`,
    name: "Italian cooking demonstration with Chef Ray Gennaro at Consiglio's",
    description: "A cooking demonstration and a four-course dinner, with a recipe booklet to take home. Registration is through Consiglio's.",
    startDate: d.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Consiglio's Restaurant",
      address: { "@type": "PostalAddress", addressLocality: "New Haven", addressRegion: "CT", addressCountry: "US" },
    },
    organizer: { "@type": "Organization", name: "Consiglio's Restaurant", url: sources.consiglios.url },
    performer: { "@id": ids.chef },
    url: sources.consiglios.url,
  }));
}

export function breadcrumbNode(path: string, items: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  };
}

export const graph = (nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });
