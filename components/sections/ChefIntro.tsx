import { Plate } from "@/components/ui/Plate";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { home } from "@/content/home";

// Home › V. Meet Ray: the portrait and two paragraphs. No figures, titles
// or credentials until Ray approves them (docs/FACTS_PENDING.md).
export function ChefIntro({ index = "V" }: { index?: string }) {
  const { story } = home;
  return (
    <section aria-labelledby="story-title" className="tone-linen section defer-render relative overflow-hidden">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
            <Plate tone="portrait" slot="portrait" alt="Chef Ray Gennaro." label="Chef Ray Gennaro" focus="object-[50%_30%]" sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <Eyebrow index={index}>{story.eyebrow}</Eyebrow>
          <h2 id="story-title" className="text-h1 mt-10" data-reveal-group>
            <span className="line-mask"><span>{story.lines[0]}</span></span>
            <span className="line-mask" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}><span className="italic text-accent">{story.lines[1]}</span></span>
          </h2>
          <div className="mt-10 max-w-[34rem] space-y-6 text-lead" data-reveal>
            <p>{story.body[0]}</p>
            <p className="text-fg-muted">{story.body[1]}</p>
          </div>
          <div className="mt-12" data-reveal>
            <Cta href={story.cta.href} variant="quiet" track="cta:home-story">{story.cta.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
