import { site } from "@/lib/site";
import { experiences } from "@/content/experiences";

// Structured data describes Ray as a Person and his practice as a
// ProfessionalService with its offer catalogue, using only facts the site
// itself states with a source (content/research.ts). Nothing is published
// in a preview build (site.prelaunch). No ratings or reviews, ever, unless
// they are real and verifiable; no address, prices or event offers.
export function JsonLd() {
  if (site.prelaunch) return null;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#chef`,
        name: site.publicName,
        alternateName: site.name,
        jobTitle: "Private Chef",
        url: `${site.url}/chef`,
        image: `${site.url}/opengraph-image`,
        homeLocation: { "@type": "State", name: "Connecticut" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Johnson & Wales University" },
        knowsAbout: ["Italian-American cooking", "Private dining", "Catering", "Cooking instruction"],
        sameAs: [
          ...(site.social.instagram ? [`https://www.instagram.com/${site.social.instagram}/`] : []),
          "https://ediblenutmeg.ediblecommunities.com/chef-ray-gennaro",
        ],
        worksFor: { "@id": `${site.url}/#service` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: site.publicName,
        alternateName: "Chef Ray's Gourmet",
        url: site.url,
        logo: `${site.url}/icon.png`,
        ...(site.email ? { email: site.email } : {}),
        description: site.description,
        founder: { "@id": `${site.url}/#chef` },
        areaServed: site.serviceArea.map((name) => ({ "@type": "Place", name })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Private dining experiences",
          itemListElement: [
            ...experiences.map((e) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: e.name, description: e.lead, url: `${site.url}/experiences#${e.slug}` },
            })),
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cooking classes and demonstrations", url: `${site.url}/classes` } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Catering and trays", url: `${site.url}/experiences#also-by-arrangement` } },
          ],
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
