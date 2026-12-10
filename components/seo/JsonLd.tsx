import { site } from "@/lib/site";
import { experiences, experienceHref } from "@/content/experiences";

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
        alternateName: [site.legalName, site.name],
        givenName: "Raymond",
        familyName: "Aurioso",
        jobTitle: "Private Chef",
        url: `${site.url}/chef`,
        image: `${site.url}/opengraph-image`,
        homeLocation: { "@type": "City", name: "New Haven, Connecticut" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Johnson & Wales University" },
        knowsAbout: ["Italian-American cooking", "Private dining", "Weddings and celebrations", "Private events", "Catering", "Cooking instruction"],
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
        alternateName: site.brand,
        legalName: site.company,
        url: site.url,
        logo: `${site.url}/icon.png`,
        ...(site.email ? { email: site.email } : {}),
        description: site.description,
        founder: { "@id": `${site.url}/#chef` },
        areaServed: site.serviceArea.map((name) => ({ "@type": "State", name })),
        foundingDate: "2021-05-24",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Private dining experiences",
          itemListElement: [
            ...experiences.map((e) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: e.name, description: e.lead, url: `${site.url}${experienceHref(e)}` },
            })),
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cooking classes and demonstrations", url: `${site.url}/classes` } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Catering and trays", url: `${site.url}/experiences#also-by-arrangement` } },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.publicName,
        url: site.url,
        inLanguage: "en-US",
        publisher: { "@id": `${site.url}/#service` },
        about: { "@id": `${site.url}/#chef` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
