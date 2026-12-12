import type { ServiceLanding as Landing } from "@/content/services";
import { PageIntro } from "@/components/sections/PageIntro";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { Faq } from "@/components/ui/Faq";
import { Sources } from "@/components/ui/Sources";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// A service landing page (/weddings, /destination-dining): the promise, the
// lead photograph, the sections, what to share, who it's for, the questions
// people ask and one way to begin. Copy lives in content/services.ts.
export function ServiceLanding({ page, track }: { page: Landing; track: string }) {
  // Service structured data, only once the site is live (site.prelaunch).
  const service = site.prelaunch
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.name,
        serviceType: page.name,
        description: page.seo.description,
        url: `${site.url}${page.path}`,
        provider: { "@id": `${site.url}/#service` },
        areaServed: { "@type": "State", name: "Connecticut" },
      };

  return (
    <>
      <Breadcrumbs items={[{ name: "Experiences", path: "/experiences" }, { name: page.name, path: page.path }]} />
      {service ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} /> : null}
      {/* The page's own questions, stated for answer engines (rehearsal dinners, travel, planners). */}
      {service ? <FaqJsonLd faqs={page.faqs} /> : null}

      <PageIntro
        id={`${track}-title`}
        eyebrow={page.eyebrow}
        lines={page.lines}
        lead={<><p>{page.intro}</p><p className="mt-5 text-fg-muted">{page.intro2}</p></>}
      >
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6 md:mt-14">
          <Cta href={page.primary.href} track={`cta:${track}-intro`}>{page.primary.label}</Cta>
          <Cta href={page.secondary.href} variant="quiet" track={`cta:${track}-intro-secondary`}>{page.secondary.label}</Cta>
        </div>
      </PageIntro>

      <section aria-label={page.lead.label} className="tone-dark pb-[clamp(4rem,9vw,8rem)]">
        <div className="container-x">
          <div className="mx-auto max-w-[40rem]">
            <Plate {...page.lead} sizes="(min-width: 768px) 40rem, 100vw" />
          </div>
        </div>
      </section>

      {page.sections.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={cn("section scroll-mt-[var(--header-h)]", i % 2 === 0 ? "tone-linen" : "tone-dark")}
          >
            <div className={cn("container-x grid gap-14 md:gap-10", s.plate ? "md:grid-cols-12" : "")}>
              {s.plate ? (
                <div className={cn("md:col-span-5", flip ? "md:order-2 md:col-start-8" : "")}>
                  <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
                    <Plate {...s.plate} sizes="(min-width: 768px) 40vw, 100vw" />
                  </div>
                </div>
              ) : null}
              <div className={cn(s.plate ? (flip ? "md:order-1 md:col-span-6 md:col-start-1" : "md:col-span-6 md:col-start-7") : "max-w-[44rem]")}>
                <p className="flex items-center gap-4" data-reveal>
                  <span aria-hidden className="h-px w-10 bg-accent/60" />
                  <span className="text-eyebrow">{s.eyebrow}</span>
                </p>
                <h2 id={`${s.id}-title`} className="text-h1 mt-8 max-w-[18ch] [text-wrap:balance]" data-reveal>{s.heading}</h2>
                <div className="mt-8 max-w-[34rem] space-y-5 text-fg-muted" data-reveal>
                  {s.body.map((p, j) => <p key={j} className={j === 0 ? "text-lead text-fg" : undefined}>{p}</p>)}
                </div>
                {s.list ? (
                  <div className="mt-12 max-w-[34rem] border-t border-line pt-8" data-reveal>
                    <h3 className="text-eyebrow">{s.list.heading}</h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
                      {s.list.items.map((item) => (
                        <li key={item} className="flex gap-4">
                          <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {s.sources ? <Sources ids={s.sources} className="mt-10" /> : null}
              </div>
            </div>
          </section>
        );
      })}

      <section aria-labelledby={`${track}-share`} className="tone-walnut section">
        <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <h2 id={`${track}-share`} className="text-h2 max-w-[16ch] [text-wrap:balance]" data-reveal>{page.share.heading}</h2>
            <p className="mt-6 max-w-[28rem] text-fg-muted" data-reveal>{page.share.intro}</p>
            <ul className="mt-10 space-y-3 border-t border-line pt-8" data-reveal>
              {page.share.items.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12" data-reveal>
              <Cta href={page.primary.href} track={`cta:${track}-share`}>{page.primary.label}</Cta>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="text-h2 max-w-[18ch] [text-wrap:balance]" data-reveal>{page.audience.heading}</h2>
            <p className="text-lead mt-6 max-w-[34rem]" data-reveal>{page.audience.body}</p>
            <h2 className="text-eyebrow mt-16" data-reveal>Questions people ask</h2>
            <Faq faqs={page.faqs} className="mt-4" />
          </div>
        </div>
      </section>

      <HowItWorks track={`cta:${track}-how`} />
      <InquiryClose close={{ lines: page.close.lines, body: page.close.body, primary: { href: page.primary.href, label: page.close.cta } }} track={`cta:${track}-end`} />
    </>
  );
}
