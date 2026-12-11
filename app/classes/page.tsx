import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { OutLink, Sources } from "@/components/ui/Sources";
import { classesPage } from "@/content/research";
import { slotImage } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { classEventNodes, graph } from "@/lib/structured-data";

const page = classesPage;

// Dated listings are split into upcoming and earlier against today's date in
// Connecticut, and the page is rebuilt daily, so a past evening is never
// shown as upcoming.
export const revalidate = 86400;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/classes" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/classes" },
});

const todayInConnecticut = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const long = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function ClassesPage() {
  const today = todayInConnecticut();
  const upcoming = page.dates.filter((d) => d.date >= today);
  const earlier = page.dates.filter((d) => d.date < today).reverse();
  const venue = slotImage(page.consiglios.slot) ? page.consiglios.slot : undefined;
  const portrait = slotImage(page.private.slot) ? page.private.slot : undefined;
  return (
    <>
      <Breadcrumbs items={[{ name: "Classes", path: "/classes" }]} />
      {site.prelaunch || !upcoming.length ? null : (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(classEventNodes(upcoming))) }} />
      )}
      <PageIntro id="classes-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.lead}</p>}>
        <nav aria-label="On this page" className="mt-14 border-t border-line pt-6 md:mt-20">
          <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-3">
            {[["#consiglios", "Demonstrations at Consiglio's"], ["#kitchen-company", "Hands-on classes"], ["#private-lesson", "Private lessons"]].map(([href, label]) => (
              <li key={href}><a href={href} className="link-underline pb-0.5 font-display text-[1.2rem] text-fg/85 hover:text-fg">{label}</a></li>
            ))}
          </ol>
        </nav>
      </PageIntro>

      <section id="consiglios" aria-labelledby="consiglios-title" className="section tone-linen scroll-mt-[var(--header-h)]">
        <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <p className="text-eyebrow" data-reveal>{page.consiglios.eyebrow}</p>
            <h2 id="consiglios-title" className="text-h1 mt-6 max-w-[15ch] [text-wrap:balance]" data-reveal>{page.consiglios.heading}</h2>
            <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{page.consiglios.body}</p>
            <Sources ids={["consiglios", "courant"]} className="mt-6" />
            <div className="mt-12 border-t border-line pt-8" data-reveal>
              <h3 className="text-eyebrow">{page.consiglios.datesHeading}</h3>
              {upcoming.length ? (
                <ul className="mt-5 space-y-3" data-testid="upcoming-classes">
                  {upcoming.map((d) => (
                    <li key={d.date} className="flex gap-4">
                      <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                      <span><time dateTime={d.date}>{long(d.date)}</time>{d.note ? <span className="text-fg-muted"> · {d.note}</span> : null}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 max-w-[34rem]" data-testid="no-upcoming-classes">{page.noUpcoming}</p>
              )}
              <p className="mt-5 text-sm text-fg-muted">{page.consiglios.datesNote}</p>
              <div className="mt-8"><OutLink href={page.consiglios.cta.href} track="out:class-registration">{page.consiglios.cta.label}</OutLink></div>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            {venue ? (
              <div className="w-full max-w-[460px]">
                <Plate tone="linen" slot={venue} alt="" ratio="aspect-square" sizes="(min-width: 768px) 460px, 100vw" />
              </div>
            ) : null}
            <div className="mt-12 border-t border-line pt-8" data-reveal>
              <h3 className="text-eyebrow">{page.menuHeading}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 font-display text-[1.15rem]">
                {page.menu.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className="mt-5 text-sm text-fg-muted">{page.menuNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="kitchen-company" aria-labelledby="kc-title" className="section tone-dark scroll-mt-[var(--header-h)]">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-eyebrow" data-reveal>{page.kitchenCompany.eyebrow}</p>
            <h2 id="kc-title" className="text-h1 mt-6" data-reveal>{page.kitchenCompany.heading}</h2>
            <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{page.kitchenCompany.body}</p>
            <Sources ids={["courant"]} className="mt-6" />
            <div className="mt-10" data-reveal><Cta href={page.kitchenCompany.cta.href} variant="quiet" track="cta:classes-kc">{page.kitchenCompany.cta.label}</Cta></div>
          </div>
          {earlier.length ? (
            <div className="md:col-span-4 md:col-start-9" data-reveal>
              <h3 className="text-eyebrow">{page.pastHeading}</h3>
              <ul className="mt-5 space-y-2 text-fg-muted" data-testid="past-classes">
                {earlier.map((d) => <li key={d.date}><time dateTime={d.date}>{long(d.date)}</time> · {d.venue}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section id="private-lesson" aria-labelledby="private-title" className="section tone-linen scroll-mt-[var(--header-h)]">
        <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-10">
          {portrait ? (
            <div className="w-full max-w-[460px] md:col-span-4">
              <Plate tone="linen" slot={portrait} alt="" ratio="aspect-square" sizes="(min-width: 768px) 460px, 100vw" />
            </div>
          ) : null}
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-eyebrow" data-reveal>{page.private.eyebrow}</p>
            <h2 id="private-title" className="text-h1 mt-6 max-w-[15ch]" data-reveal>{page.private.heading}</h2>
            <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{page.private.body}</p>
            <div className="mt-10" data-reveal><Cta href={page.private.cta.href} track="cta:classes-private">{page.private.cta.label}</Cta></div>
          </div>
        </div>
      </section>

      <InquiryClose track="cta:classes-close" />
    </>
  );
}
