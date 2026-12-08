import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { Sources } from "@/components/ui/Sources";
import { communityPage } from "@/content/research";
import { pageMeta } from "@/lib/seo";

const page = communityPage;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/community" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/community" },
});

export default function CommunityPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Community", path: "/community" }]} />
      <PageIntro id="community-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.lead}</p>} />

      <section id="food-and-fire" aria-labelledby="fire-title" className="section tone-linen scroll-mt-[var(--header-h)]">
        <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Plate tone="ember" slot={page.fire.slot} alt="Chef Ray Gennaro speaking in front of a fire engine." sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-eyebrow" data-reveal>{page.fire.eyebrow}</p>
            <h2 id="fire-title" className="text-h1 mt-6 max-w-[15ch] [text-wrap:balance]" data-reveal>{page.fire.heading}</h2>
            <div className="mt-8 max-w-[34rem] space-y-5" data-reveal>
              {page.fire.body.map((p, i) => <p key={i} className={i === 0 ? "text-lead" : "text-fg-muted"}>{p}</p>)}
            </div>
            <Sources ids={page.fire.sources} className="mt-6" />
            <div className="mt-10" data-reveal><Cta href={page.fire.cta.href} variant="quiet" track="cta:community-fire">{page.fire.cta.label}</Cta></div>
          </div>
        </div>
      </section>

      <section id="mentoring" aria-labelledby="mentoring-title" className="section tone-dark scroll-mt-[var(--header-h)]">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <p className="text-eyebrow md:col-span-4" data-reveal>{page.mentoring.eyebrow}</p>
          <div className="md:col-span-7 md:col-start-6">
            <h2 id="mentoring-title" className="text-h1 max-w-[15ch]" data-reveal>{page.mentoring.heading}</h2>
            <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{page.mentoring.body}</p>
            <Sources ids={page.mentoring.sources} className="mt-6" />
          </div>
        </div>
      </section>

      <InquiryClose track="cta:community-close" />
    </>
  );
}
