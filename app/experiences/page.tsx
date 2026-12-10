import type { Metadata } from "next";
import { experiences, experiencesPage } from "@/content/experiences";
import { PageIntro } from "@/components/sections/PageIntro";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Teaching, AlsoByArrangement } from "@/components/sections/ResearchServices";

const page = experiencesPage;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/experiences" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/experiences" },
});

export default function ExperiencesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Experiences", path: "/experiences" }]} />
      <PageIntro
        id="experiences-title"
        eyebrow={page.eyebrow}
        lines={page.lines}
        lead={<><p>{page.intro}</p><p className="mt-5 text-fg-muted">{page.intro2}</p></>}
      >
        <nav aria-label="Experiences on this page" className="mt-14 border-t border-line pt-6 md:mt-20">
          <ol className={cn("grid gap-x-8 gap-y-3 sm:grid-cols-2", experiences.length > 4 ? "lg:grid-cols-5" : experiences.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {experiences.map((e) => (
              <li key={e.slug}>
                <a href={`#${e.slug}`} className="group flex items-baseline gap-3 py-1">
                  <span className="font-display text-sm italic text-accent">{e.numeral}</span>
                  <span className="link-underline pb-0.5 font-display text-[1.2rem] text-fg/85 group-hover:text-fg">{e.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageIntro>

      {experiences.map((exp, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={exp.slug}
            id={exp.slug}
            aria-labelledby={`${exp.slug}-title`}
            className={cn("section scroll-mt-[var(--header-h)]", i % 2 === 0 ? "tone-linen" : "tone-dark")}
          >
            <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
              <div className={cn("md:col-span-5", flip ? "md:order-2 md:col-start-8" : "")}>
                <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
                  <Plate {...exp.plate} sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
              </div>

              <div className={cn("md:col-span-6", flip ? "md:order-1 md:col-start-1" : "md:col-start-7")}>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2" data-reveal>
                  <span className="font-display text-xl italic text-accent">{exp.numeral}</span>
                  <span aria-hidden className="h-px w-10 bg-accent/60" />
                  <span className="text-eyebrow">{exp.name}</span>
                  <span aria-hidden className="text-fg-muted">·</span>
                  <span className="text-eyebrow text-fg-muted">{exp.eyebrow}</span>
                </p>
                <h2 id={`${exp.slug}-title`} className="text-h1 mt-8 max-w-[16ch] [text-wrap:balance]" data-reveal>
                  {exp.headline}
                </h2>
                <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{exp.lead}</p>
                <div className="mt-8 max-w-[34rem] space-y-5 text-fg-muted" data-reveal>
                  {exp.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                </div>

                <dl className="mt-12 grid max-w-[34rem] gap-8 border-t border-line pt-8 sm:grid-cols-2" data-reveal>
                  <div>
                    <dt className="text-eyebrow">Who it&apos;s for</dt>
                    <dd className="mt-3 text-fg-muted">{exp.forWhom}</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow">How planning begins</dt>
                    <dd className="mt-3 text-fg-muted">{exp.begins}</dd>
                  </div>
                </dl>

                <div className="mt-12 max-w-[34rem] border-t border-line pt-8" data-reveal>
                  <h3 className="text-eyebrow">{exp.detailsHeading}</h3>
                  <ul className="mt-5 space-y-3">
                    {exp.details.map((item) => (
                      <li key={item} className="flex gap-4">
                        <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6" data-reveal>
                  <Cta href={`/inquire?experience=${exp.slug}`} track={`cta:experience-${exp.slug}`}>{exp.cta}</Cta>
                  {exp.page ? <Cta href={exp.page.href} variant="quiet" track={`cta:experience-page-${exp.slug}`}>{exp.page.label}</Cta> : null}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <Teaching />
      <AlsoByArrangement />

      <HowItWorks track="cta:experiences-how" />
      <InquiryClose close={{ lines: page.end.lines, body: page.end.body, primary: { href: "/inquire", label: page.end.cta } }} track="cta:experiences-end" />
    </>
  );
}
