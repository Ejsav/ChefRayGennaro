import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { OutLink } from "@/components/ui/Sources";
import { pressPage, sources, type Coverage } from "@/content/research";
import { slotImage } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

const page = pressPage;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/press" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/press" },
});

const fmt = (d?: string) => {
  if (!d) return undefined;
  if (/^\d{4}$/.test(d)) return d;
  return new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
};

function Item({ c }: { c: Coverage }) {
  const s = sources[c.source];
  const url = "url" in s ? s.url : undefined;
  const author = "author" in s ? s.author : undefined;
  const date = fmt("date" in s ? s.date : undefined);
  return (
    <li className="grid gap-4 border-t border-line py-9 md:grid-cols-12 md:gap-10" data-reveal>
      <div className="md:col-span-4">
        <p className="text-eyebrow">{s.outlet}</p>
        <p className="mt-3 text-sm text-fg-muted">{[c.kind, date, author].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="md:col-span-8">
        <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] leading-tight [text-wrap:balance]">
          {url ? <a href={url} rel="noopener" target="_blank" className="link-underline">{s.title}<span className="sr-only"> (opens in a new tab)</span></a> : s.title}
        </h3>
        <p className="mt-4 max-w-[40rem] text-fg-muted">{c.summary}</p>
      </div>
    </li>
  );
}

export default function PressPage() {
  const studio = slotImage(page.studio.slot) ? page.studio.slot : undefined;
  const recipe = sources.edible;
  return (
    <>
      <Breadcrumbs items={[{ name: "Press & Media", path: "/press" }]} />
      <PageIntro id="press-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.lead}</p>} />

      <section aria-labelledby="coverage-title" className="section tone-dark border-t border-line">
        <div className="container-x">
          <h2 id="coverage-title" className="text-h1 max-w-[16ch]" data-reveal>In print and on screen.</h2>
          <ul className="mt-12">{page.coverage.map((c) => <Item key={c.source} c={c} />)}</ul>
        </div>
      </section>

      <section aria-labelledby="air-title" className="section tone-linen">
        <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <h2 id="air-title" className="text-h1 max-w-[16ch]" data-reveal>On air.</h2>
            <ul className="mt-12">{page.onAir.map((c) => <Item key={c.source} c={c} />)}</ul>
          </div>
          {studio ? (
            <figure className="w-full max-w-[360px] md:col-span-3 md:col-start-10 md:self-end">
              <Plate tone="smoke" slot={studio} alt="" ratio="aspect-square" sizes="(min-width: 768px) 360px, 100vw" />
              <figcaption className="mt-4 text-sm text-fg-muted">{page.studio.caption}</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="recipe-title" className="section tone-dark border-t border-line">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-eyebrow" data-reveal>Published recipe · {recipe.outlet}</p>
          </div>
          <div className="md:col-span-8">
            <h2 id="recipe-title" className="text-h1 max-w-[16ch]" data-reveal>{recipe.title}.</h2>
            <p className="text-lead mt-8 max-w-[36rem]" data-reveal>{page.recipe.summary}</p>
            <div className="mt-10" data-reveal><OutLink href={recipe.url}>Read the recipe</OutLink></div>
          </div>
        </div>
      </section>

      <section id="media-kit" aria-labelledby="kit-title" className="section tone-linen scroll-mt-[var(--header-h)]">
        <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-eyebrow" data-reveal>{page.kit.eyebrow}</p>
            <h2 id="kit-title" className="text-h1 mt-6" data-reveal>{page.kit.heading}</h2>
            <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{page.kit.short}</p>
            <p className="mt-6 max-w-[34rem] text-fg-muted" data-reveal>{page.kit.photos}</p>
            <div className="mt-10" data-reveal><Cta href={page.kit.cta.href} track="cta:press-request">{page.kit.cta.label}</Cta></div>
          </div>
          <dl className="md:col-span-6 md:col-start-7" data-reveal>
            {page.kit.facts.map(([k, v]) => (
              <div key={k} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-eyebrow">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <InquiryClose
        close={{ lines: ["Writing about", "Ray's cooking?"], body: "Tell us the outlet, the angle and your deadline, and Ray will follow up.", primary: { href: "/inquire?intent=media", label: "Send a press request" } }}
        track="cta:press-close"
      />
    </>
  );
}
