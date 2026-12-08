import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { home } from "@/content/home";

// Home › I. The premise: a short story, high contrast and breathing room.
export function Manifesto() {
  const { premise } = home;
  return (
    <section aria-labelledby="premise-title" className="tone-linen section relative">
      <div className="container-x grid gap-y-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <Eyebrow index="I">{premise.eyebrow}</Eyebrow>
          <h2 id="premise-title" className="text-h1 mt-10" data-reveal-group>
            <span className="line-mask"><span>{premise.lines[0]}</span></span>
            <span className="line-mask" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}>
              <span className="italic text-accent">{premise.lines[1]}</span>
            </span>
          </h2>
        </div>
        <div className="max-w-[36rem] space-y-6 text-lead md:col-span-5 md:col-start-8 md:pt-24" data-reveal>
          {premise.body.map((t, i) => <p key={i} className={i ? "text-fg-muted" : undefined}>{t}</p>)}
        </div>
        <div aria-hidden className="hairline md:col-span-12" data-draw />
        <blockquote className="md:col-span-8 md:col-start-3" data-reveal>
          <p className="font-display text-[clamp(1.8rem,3.6vw,3rem)] italic leading-[1.15] [text-wrap:balance]">{premise.pull}</p>
        </blockquote>
        <div className="md:col-span-8 md:col-start-3" data-reveal>
          <Cta href={premise.cta.href} variant="quiet" track="cta:home-premise">{premise.cta.label}</Cta>
        </div>
      </div>
    </section>
  );
}
