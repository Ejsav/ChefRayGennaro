import { site } from "@/lib/site";
import { experiences } from "@/content/experiences";

// Structured data describes Ray as a Person and his practice as a
// ProfessionalService with its offer catalogue. Nothing is published before
// launch (site.prelaunch): structured data is a factual claim to search
// engines, and the facts are still awaiting Ray's approval. No ratings or
// reviews, ever, unless they are real and verifiable.
export function JsonLd() {
  if (site.prelaunch) return null;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#chef`,
        name: site.name,
        jobTitle: "Private Chef",
        url: `${site.url}/chef`,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: `Chef ${site.name}`,
        url: site.url,
        ...(site.email ? { email: site.email } : {}),
        description: site.description,
        founder: { "@id": `${site.url}/#chef` },
        areaServed: site.serviceArea.map((name) => ({ "@type": "Place", name })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Private dining experiences",
          itemListElement: experiences.map((e) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: e.name, description: e.summary, url: `${site.url}/experiences#${e.slug}` },
          })),
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
