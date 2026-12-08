import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { OutLink } from "@/components/ui/Sources";
import { ClippingZoom } from "@/components/home/ClippingZoom";
import { home } from "@/content/home";
import { sources } from "@/content/research";
import { slotImage } from "@/lib/media";

// Home › As featured in the Hartford Courant. The clipping Eric chose, shown
// whole on a newsprint ground with its headline, byline and the article's
// own details beside it. The comparison in the headline is the newspaper's,
// and the page says so; nothing here suggests anyone else endorses Ray.
export function HomeCourant() {
  const { courant } = home;
  const clip = slotImage("home-courant")?.image;
  return (
    <section id="courant" aria-labelledby="courant-title" className="tone-paper section relative scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-x-10 gap-y-12 md:grid-cols-12 lg:gap-x-16">
        <header className="md:col-span-6 md:col-start-7 md:row-start-1 lg:col-span-6 lg:col-start-7">
          <Eyebrow>{courant.eyebrow}</Eyebrow>
          <h2 id="courant-title" className="mt-8 font-display text-[clamp(2.9rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.015em]" data-reveal-group>
            <span className="line-mask"><span>{courant.headline}</span></span>
          </h2>
          <p className="mt-6 font-display text-[clamp(1.3rem,2vw,1.7rem)] italic leading-snug text-accent" data-reveal>{courant.subhead}</p>
          <p className="mt-6 text-[0.7rem] uppercase tracking-[0.24em] text-fg-muted" data-reveal>{courant.byline}</p>
        </header>

        {clip ? (
          <div className="md:col-span-6 md:row-span-2 md:row-start-1 lg:col-span-5" data-reveal="fade">
            <div className="mx-auto max-w-[min(100%,560px)] md:sticky md:top-[calc(var(--header-h)+2rem)] md:mx-0">
              <ClippingZoom src={clip.src} alt={clip.alt} width={clip.width ?? 731} height={clip.height ?? 792} label={courant.zoom} />
              <p className="mt-2 text-[0.66rem] uppercase leading-relaxed tracking-[0.18em] text-fg-muted">{clip.credit}</p>
            </div>
          </div>
        ) : null}

        <div className="md:col-span-6 md:col-start-7 md:row-start-2 lg:col-span-5 lg:col-start-7">
          <p className="text-lead" data-reveal>{courant.body}</p>

          <blockquote className="mt-10 border-l border-accent/60 pl-6" data-reveal>
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] italic leading-tight">“{courant.quote}”</p>
            <footer className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-fg-muted">{courant.quoteBy}</footer>
          </blockquote>

          <ul className="mt-10 grid gap-x-8 border-t border-[rgb(var(--fg)/0.16)] sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2" data-reveal>
            {courant.details.map((d) => (
              <li key={d} className="flex items-baseline gap-3 border-b border-[rgb(var(--fg)/0.16)] py-3.5">
                <span aria-hidden className="h-1 w-1 shrink-0 translate-y-[-0.2em] rounded-full bg-accent" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-fg-muted" data-reveal>{courant.detailsNote} {courant.headlineNote}</p>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6" data-reveal>
            <Cta href={courant.primary.href} track="cta:home-courant-story">{courant.primary.label}</Cta>
            <Cta href={courant.secondary.href} variant="quiet" track="cta:home-courant-press">{courant.secondary.label}</Cta>
          </div>
          <div className="mt-8" data-reveal>
            <OutLink href={sources.courant.url} className="text-fg-muted">{courant.read}</OutLink>
          </div>
        </div>
      </div>
    </section>
  );
}
