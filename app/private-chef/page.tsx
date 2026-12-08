import type { Metadata } from "next";
import Link from "next/link";
import { placesIndex } from "@/content/places";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Arrow } from "@/components/ui/Cta";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

const page = placesIndex;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/private-chef" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/private-chef" },
});

export default function PlacesIndex() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Where we cook", path: "/private-chef" }]} />
      <PageIntro id="places-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.intro}</p>} />
      <section aria-label="Places" className="tone-dark section pt-0">
        <ol className="container-x border-t border-line">
          {page.tiles.map((t, i) => (
            <li key={t.title}>
              <Link href={t.href} className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[4.5rem_1fr_1fr_auto] md:py-10" data-track={`cta:place-tile-${i + 1}`}>
                <span className="font-display text-lg italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-h2 transition-transform duration-1000 ease-out-expo group-hover:translate-x-3">{t.title}</span>
                <span className="col-span-2 col-start-2 md:col-span-1 md:col-start-auto">
                  <span className="block text-fg-muted">{t.description}</span>
                  <span className="mt-4 block text-[0.7rem] uppercase tracking-[0.22em] text-fg/85">{t.link}</span>
                </span>
                <Arrow className="row-start-1 self-center text-fg-muted transition-all duration-700 ease-out-expo group-hover:translate-x-1 group-hover:text-accent md:col-start-4 md:row-start-auto" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <InquiryClose close={{ lines: page.close.lines, body: page.close.body, primary: { href: "/inquire", label: page.close.cta } }} track="cta:places-close" />
    </>
  );
}
