import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Sources } from "@/components/ui/Sources";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";

// Home › The chef behind the experience. A photograph of Ray himself, in his
// chef's jacket (the archival print of his father now lives on /chef, where
// it is captioned), beside four plain facts in order: the family line, the
// training, the kitchens, his own business. Nothing here goes further than
// the sources named beneath it.
export function HomeStory() {
  const { story } = home;
  return (
    <section aria-labelledby="story-title" className="tone-linen section relative">
      <div className="container-x grid gap-y-14 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
        <div className="md:col-span-5 lg:col-span-4">
          <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
            <Shot slot="home-heritage" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 80vw" className="mx-auto max-w-[24rem] md:mx-0 md:max-w-none" />
            <p className="mt-4 max-w-[24rem] text-[0.66rem] uppercase leading-relaxed tracking-[0.2em] text-fg-muted">{story.printNote}</p>
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <Title id="story-title" lines={story.lines} className="mt-10" />
          <p className="text-lead mt-10 max-w-[38rem]" data-reveal>{story.body}</p>

          <dl className="mt-14 border-t border-line">
            {story.ladder.map((r) => (
              <div key={r.term} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 md:grid-cols-1 md:gap-2 lg:grid-cols-[11rem_1fr] lg:gap-8" data-reveal>
                <dt className="font-display text-[1.3rem] italic leading-tight text-accent">{r.term}</dt>
                <dd className="text-fg/85">{r.text}</dd>
              </div>
            ))}
          </dl>
          <Sources ids={["obituary", "register", "courant", "rayPosts"]} className="mt-6" />

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6" data-reveal>
            <Cta href={story.primary.href} track="cta:home-story">{story.primary.label}</Cta>
            <Cta href={story.secondary.href} variant="quiet" track="cta:home-timeline">{story.secondary.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
