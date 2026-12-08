import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";

// Home › Selected work: where Ray cooks rather than what is on the plate
// (the cuisine section has the food). A buffet, the pass, a banquet room, a
// home kitchen; every frame at its own proportions.
type WorkSlot = keyof typeof home.work.captions;

export function HomeWork() {
  const { work } = home;
  const shot = (slot: WorkSlot, sizes: string, className: string) => (
    <Shot slot={slot} sizes={sizes} className={className} note={work.captions[slot]} />
  );
  return (
    <section aria-labelledby="work-title" className="tone-walnut section relative">
      <div className="container-x">
        <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <Eyebrow>{work.eyebrow}</Eyebrow>
            <Title id="work-title" lines={work.lines} className="mt-10" />
          </div>
          <p className="text-lead self-end text-fg-muted md:col-span-5 lg:col-span-4 lg:col-start-9" data-reveal>{work.intro}</p>
        </div>

        <div className="mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:gap-x-6 md:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          {shot("home-work-buffet", "(min-width: 1024px) 58vw, 100vw", "col-span-2 lg:col-span-7")}
          {shot("home-work-kitchen", "(min-width: 1024px) 26vw, 48vw", "lg:col-span-3 lg:col-start-9 lg:mt-[12%]")}
          {shot("home-work-room", "(min-width: 1024px) 26vw, 48vw", "lg:col-span-3 lg:col-start-3 lg:-mt-[10%]")}
          {shot("home-work-table", "(min-width: 1024px) 34vw, 70vw", "col-span-2 w-full max-w-[26rem] justify-self-center lg:col-span-4 lg:col-start-7 lg:mt-[6%] lg:max-w-none")}
        </div>

        <div className="mt-16 md:mt-20" data-reveal>
          <Cta href={work.cta.href} variant="quiet" track="cta:home-gallery">{work.cta.label}</Cta>
        </div>
      </div>
    </section>
  );
}
