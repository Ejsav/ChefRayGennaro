import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Portfolio } from "@/components/sections/Gallery";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Portfolio | Chef Ray Gennaro, Private Chef in Connecticut",
  description: "Photographs of Chef Ray Gennaro's food, private events, celebrations and cooking classes, from plated courses to service for a crowd.",
  alternates: { canonical: "/gallery" },
  openGraph: { title: "Portfolio | Chef Ray Gennaro, Private Chef in Connecticut", url: "/gallery" },
});

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Portfolio", path: "/gallery" }]} />
      <PageIntro
        id="gallery-page-title"
        eyebrow="Portfolio"
        lines={["The food, the kitchens", "and the occasions"]}
        lead={<p>A closer look at Chef Ray&rsquo;s work, from plated dishes and service for a crowd to his kitchens and his classes. Select any photograph to enlarge it.</p>}
      />
      <section aria-label="Photographs" className="tone-dark section pt-0">
        <div className="container-x">
          <Portfolio
            eager={3}
            note={
              <p className="text-sm text-fg-muted">
                <span className="text-eyebrow block">Photography</span>
                <span className="mt-3 block">Stealth Paradyse Studios and {site.publicName}.</span>
              </p>
            }
          />
        </div>
      </section>
      <InquiryClose />
    </>
  );
}
