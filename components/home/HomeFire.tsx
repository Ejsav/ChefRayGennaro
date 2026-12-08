import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Sources } from "@/components/ui/Sources";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";

// Home › Beyond the kitchen: the CT Food & Fire Project. Its own ember
// ground so it reads as a different chapter of Ray's work, the crew with
// their trays leading. Only what The Chronicle, WTNH and the Courant report.
export function HomeFire() {
  const { fire } = home;
  return (
    <section aria-labelledby="fire-title" className="tone-ember grain section relative isolate overflow-hidden">
      <div className="container-x">
        <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <Eyebrow>{fire.eyebrow}</Eyebrow>
            <Title id="fire-title" lines={fire.lines} className="mt-10" />
          </div>
          <div className="self-end md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="text-lead" data-reveal>{fire.body}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-10 md:mt-20 md:grid-cols-12">
          <Shot slot="home-fire-crew" sizes="(min-width: 768px) 64vw, 100vw" className="md:col-span-8" caption={fire.caption} />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end md:col-span-4 md:flex-col md:items-stretch md:justify-end">
            <Shot slot="home-fire-portrait" sizes="(min-width: 768px) 28vw, 60vw" className="w-[min(100%,16rem)] shrink-0 md:w-full" />
            <div>
              <p className="text-fg/85" data-reveal>{fire.aside}</p>
              <Sources ids={["chronicle", "wtnh", "courant"]} className="mt-5" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6 md:mt-16" data-reveal>
          <Cta href={fire.primary.href} track="cta:home-community">{fire.primary.label}</Cta>
          <Cta href={fire.secondary.href} variant="quiet" track="cta:home-community-write">{fire.secondary.label}</Cta>
        </div>
      </div>
    </section>
  );
}
