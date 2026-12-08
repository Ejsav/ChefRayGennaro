import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";
import { pressPage, sources, type SourceId } from "@/content/research";

// Home › On air and in print. Everything but the Courant, which has its own
// section above: newspapers, television, radio, a podcast and a published
// recipe, each linked to its publisher with the press page's own summary.
const year = (d?: string) => (d ? d.slice(0, 4) : "");

export function HomeRecognition() {
  const { recognition } = home;
  const items: { source: SourceId; kind: string; summary: string }[] = [
    ...pressPage.coverage.filter((c) => c.source !== "courant"),
    ...pressPage.onAir,
    { source: pressPage.recipe.source, kind: "Recipe", summary: pressPage.recipe.summary },
  ];
  return (
    <section aria-labelledby="recognition-title" className="tone-dark section relative">
      <div className="container-x grid gap-y-14 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
        <div className="md:col-span-5 lg:col-span-4">
          <Eyebrow>{recognition.eyebrow}</Eyebrow>
          <Title id="recognition-title" lines={recognition.lines} className="mt-10" />
          <Shot slot="home-onair" sizes="(min-width: 1024px) 28vw, (min-width: 768px) 38vw, 80vw" className="mt-12 max-w-[22rem]" />
          <p className="mt-4 max-w-[22rem] text-[0.66rem] uppercase leading-relaxed tracking-[0.2em] text-fg-muted">{recognition.studio}</p>
        </div>

        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-line">
            {items.map((c) => {
              const s = sources[c.source];
              const url = "url" in s ? s.url : undefined;
              const body = (
                <>
                  <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <span className="font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight">{s.outlet}</span>
                    <span className="text-[0.66rem] uppercase tracking-[0.22em] text-fg-muted">{c.kind}{"date" in s && s.date ? ` · ${year(s.date)}` : ""}</span>
                  </span>
                  <span className="mt-2 block max-w-[40rem] text-fg-muted">{c.summary}</span>
                </>
              );
              return (
                <li key={c.source} className="border-b border-line" data-reveal>
                  {url ? (
                    <a href={url} rel="noopener" target="_blank" className="group block py-6 transition-colors hover:text-accent" data-track={`out:home-press-${c.source}`}>
                      {body}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <div className="py-6">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-12" data-reveal>
            <Cta href={recognition.cta.href} variant="quiet" track="cta:home-press">{recognition.cta.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
