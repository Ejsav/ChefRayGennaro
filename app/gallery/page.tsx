import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Portfolio } from "@/components/sections/Gallery";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "From Ray\u2019s kitchen | Chef Ray Gennaro",
  description: "A closer look at the food, the craft and the experiences behind Chef Ray Gennaro's work: plates, a dish from start to finish, his cooking classes and Ray himself.",
  alternates: { canonical: "/gallery" },
  openGraph: { title: "From Ray\u2019s kitchen | Chef Ray Gennaro", url: "/gallery" },
});

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "From Ray\u2019s kitchen", path: "/gallery" }]} />
      <PageIntro
        id="gallery-page-title"
        eyebrow="Portfolio"
        lines={["From Ray\u2019s", "kitchen."]}
        lead={<p>A closer look at the food, the craft and the experiences behind Chef Ray&rsquo;s work. Select any photograph to see it large.</p>}
      />
      <section aria-label="Photographs" className="tone-dark section pt-0">
        <div className="container-x">
          <Portfolio
            eager={3}
            note={
              <p className="text-sm text-fg-muted">
                <span className="text-eyebrow block">About these photographs</span>
                <span className="mt-3 block">
                  Authentic photography of {site.shortName} and his food, never generated or
                  retouched beyond light and crop. Guests appear only from behind or not at all.
                </span>
              </p>
            }
          />
        </div>
      </section>
      <InquiryClose />
    </>
  );
}
