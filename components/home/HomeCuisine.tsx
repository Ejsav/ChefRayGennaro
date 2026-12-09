import { Fragment } from "react";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";
import { classesPage } from "@/content/research";

// Home › The cuisine. Six photographs, each at its own proportions in a
// staggered editorial spread: one plated main course leads; seafood, pasta,
// arancini and dessert follow; the stuffed lobster tails (the only lobster on
// the page) close it. Captions name the course or, where it is established,
// the dish; the alt text describes the photograph.
type FrameSlot = keyof typeof home.cuisine.frames;

export function HomeCuisine() {
  const { cuisine } = home;
  const shot = (slot: FrameSlot, sizes: string, className: string) => (
    <Shot slot={slot} sizes={sizes} className={className} caption={cuisine.frames[slot].course} note={cuisine.frames[slot].note} />
  );
  return (
    <section aria-labelledby="cuisine-title" className="tone-linen section relative">
      <div className="container-x">
        <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <Eyebrow>{cuisine.eyebrow}</Eyebrow>
            <Title id="cuisine-title" lines={cuisine.lines} className="mt-10" />
          </div>
          <p className="text-lead self-end md:col-span-5 lg:col-span-4 lg:col-start-9" data-reveal>{cuisine.body}</p>
        </div>

        {/* Phones and tablets: two columns, the lead and the tray across both.
            Desktop: a twelve-column spread, staggered, nothing cropped. */}
        <div className="mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:gap-x-6 md:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {shot("home-cuisine-lead", "(min-width: 1024px) 50vw, 100vw", "col-span-2 lg:col-span-6")}
          {shot("home-cuisine-sea", "(min-width: 1024px) 24vw, 48vw", "lg:col-span-3 lg:mt-[18%]")}
          {shot("home-cuisine-pasta", "(min-width: 1024px) 24vw, 48vw", "lg:col-span-3 lg:mt-[44%]")}
          {shot("home-cuisine-antipasti", "(min-width: 1024px) 24vw, 48vw", "lg:col-span-3 lg:col-start-2 lg:-mt-[12%]")}
          {shot("home-cuisine-dolci", "(min-width: 1024px) 24vw, 48vw", "lg:col-span-3 lg:mt-[10%]")}
          {shot("home-cuisine-trays", "(min-width: 1024px) 34vw, 100vw", "col-span-2 lg:col-span-4 lg:col-start-9 lg:-mt-[4%]")}
        </div>

        <div className="mt-16 grid gap-y-8 border-t border-[rgb(var(--fg)/0.14)] pt-10 md:mt-24 md:grid-cols-12 md:gap-x-10" data-reveal>
          <div className="md:col-span-7">
            <p className="text-eyebrow">{cuisine.classMenuLabel}</p>
            <p className="mt-4 font-display text-[clamp(1.25rem,2vw,1.6rem)] leading-snug">
              {classesPage.menu.map((dish, i) => (
                <Fragment key={dish}>
                  <span className="whitespace-nowrap">
                    {dish}
                    {i < classesPage.menu.length - 1 ? <span aria-hidden className="ml-2.5 mr-1 text-accent">·</span> : null}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
            <p className="mt-5 text-[0.66rem] uppercase tracking-[0.2em] text-fg-muted">{cuisine.credit}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6 md:col-span-5 md:justify-end md:self-end">
            <Cta href={cuisine.primary.href} track="cta:home-menus">{cuisine.primary.label}</Cta>
            <Cta href={cuisine.secondary.href} variant="quiet" track="cta:home-quote-cuisine">{cuisine.secondary.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
