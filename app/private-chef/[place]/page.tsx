import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { places } from "@/content/places";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq } from "@/components/ui/Faq";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { sharedClose } from "@/content/home";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ place: string }> };

// Only published places are generated; an unconfirmed place answers 404.
export function generateStaticParams() {
  return places.map((p) => ({ place: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place } = await params;
  const p = places.find((x) => x.slug === place);
  if (!p) return {};
  return pageMeta({
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: `/private-chef/${p.slug}` },
    openGraph: { title: p.seo.title, description: p.seo.description, url: `/private-chef/${p.slug}` },
  });
}

export default async function PlacePage({ params }: Props) {
  const { place } = await params;
  const p = places.find((x) => x.slug === place);
  if (!p) notFound();
  const href = `/inquire?experience=${p.inquiry}&location=${p.slug}`;
  const others = places.filter((x) => x.slug !== p.slug);
  const [first, ...rest] = p.sections;

  return (
    <>
      <Breadcrumbs items={[{ name: "Where we cook", path: "/private-chef" }, { name: p.name, path: `/private-chef/${p.slug}` }]} />
      {/* FAQ structured data is a factual claim: published only after launch. */}
      {site.prelaunch ? null : <FaqJsonLd faqs={p.faqs} />}

      <PageIntro id="place-title" eyebrow={p.eyebrow} lines={p.lines} lead={<p>{p.deck}</p>} />

      {first ? (
        <section aria-labelledby="place-s0" className="tone-linen section">
          <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
            {p.plate ? (
              <div className="md:col-span-5">
                <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
                  <Plate {...p.plate} sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
              </div>
            ) : null}
            <div className={cn(p.plate ? "md:col-span-6 md:col-start-7" : "md:col-span-8 md:col-start-3")}>
              <Eyebrow>{p.name}</Eyebrow>
              <h2 id="place-s0" className="text-h2 mt-8 max-w-[18ch] [text-wrap:balance]" data-reveal>{first.heading}</h2>
              <div className="mt-8 max-w-[34rem] space-y-5" data-reveal>
                {first.body.map((b, j) => <p key={j} className={j === 0 ? "text-lead" : "text-fg-muted"}>{b}</p>)}
              </div>
              <div className="mt-6 border-t border-line">
                {rest.map((s, i) => (
                  <div key={s.heading} className="border-b border-line py-10" data-reveal>
                    <h2 id={`place-s${i + 1}`} className="text-h3">{s.heading}</h2>
                    {s.body.map((b, j) => <p key={j} className="mt-4 max-w-[34rem] text-fg-muted">{b}</p>)}
                    {s.labels ? (
                      <ul className="mt-6 flex flex-wrap gap-3">
                        {s.labels.map((l) => <li key={l} className="border border-line px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em]">{l}</li>)}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="mt-12" data-reveal>
                <Cta href={href} track={`cta:place-${p.slug}`}>{p.cta}</Cta>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="place-faq" className="tone-dark section">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="place-faq" className="text-h2 mt-8">{p.name}<span className="italic text-accent">, answered.</span></h2>
            <p className="mt-6 text-fg-muted"><Link href="/questions" className="link-underline inline-block py-1">All questions</Link></p>
          </div>
          <Faq faqs={p.faqs} className="md:col-span-7 md:col-start-6" />
        </div>
      </section>

      {others.length ? (
        <nav aria-label="Other places" className="tone-walnut border-t border-line">
          <div className="container-x flex flex-wrap items-baseline gap-x-8 gap-y-3 py-10">
            <span className="text-eyebrow">Also by arrangement</span>
            {others.map((o) => (
              <Link key={o.slug} href={`/private-chef/${o.slug}`} className="link-underline inline-block py-1 font-display text-lg text-fg/80 hover:text-fg">{o.name}</Link>
            ))}
          </div>
        </nav>
      ) : null}

      <InquiryClose close={{ ...sharedClose, primary: { href, label: p.cta } }} track={`cta:place-${p.slug}-close`} />
    </>
  );
}
