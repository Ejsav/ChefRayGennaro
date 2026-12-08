import { Plate } from "@/components/ui/Plate";
import { OutLink } from "@/components/ui/Sources";
import { namedDishes } from "@/content/research";
import { slotImage } from "@/lib/media";

// /menus › Dishes Ray has named: only names Ray's own posts or his class
// menus give. Never a bookable menu, never a price.
export function NamedDishes() {
  const photo = slotImage(namedDishes.slot) ? namedDishes.slot : undefined;
  return (
    <section id="named-dishes" aria-labelledby="named-title" className="section tone-dark border-t border-line scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="text-eyebrow" data-reveal>{namedDishes.eyebrow}</p>
          <h2 id="named-title" className="text-h1 mt-6 max-w-[15ch] [text-wrap:balance]" data-reveal>{namedDishes.heading}</h2>
          <p className="text-lead mt-8 max-w-[36rem]" data-reveal>{namedDishes.note}</p>
          <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
            {namedDishes.groups.map((g) => (
              <div key={g.title} data-reveal>
                <h3 className="text-eyebrow">{g.title}</h3>
                <ul className="mt-5 space-y-2 font-display text-[1.25rem]">
                  {g.dishes.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12" data-reveal><OutLink href={namedDishes.recipe.href}>{namedDishes.recipe.label}</OutLink></div>
        </div>
        {photo ? (
          <div className="w-full max-w-[460px] md:col-span-4 md:col-start-9 md:self-center">
            <Plate tone="ember" slot={photo} alt="" ratio="aspect-square" label="Sausage and peppers, as Ray posted it" sizes="(min-width: 768px) 460px, 100vw" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
