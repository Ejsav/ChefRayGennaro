import { Sources } from "@/components/ui/Sources";
import { chefPage } from "@/content/chef";
import { timeline } from "@/content/research";

// /chef › Career: the documented record in order, each line with its sources.
export function Timeline() {
  const t = chefPage.timeline;
  return (
    <section id="timeline" aria-labelledby="timeline-title" className="section tone-linen scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
            <p className="text-eyebrow" data-reveal>{t.eyebrow}</p>
            <h2 id="timeline-title" className="text-h1 mt-6 max-w-[14ch] [text-wrap:balance]" data-reveal>{t.heading}</h2>
            <p className="mt-8 max-w-[22rem] text-fg-muted" data-reveal>{t.note}</p>
          </div>
        </div>
        <ol className="md:col-span-7 md:col-start-6">
          {timeline.map((row) => (
            <li key={row.when} className="grid gap-3 border-t border-line py-8 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8" data-reveal>
              <p className="font-display text-[1.35rem] italic leading-tight text-accent">{row.when}</p>
              <div>
                <p className="text-lead">{row.what}</p>
                <Sources ids={row.sources} className="mt-4" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
