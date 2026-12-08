import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { Plate } from "@/components/ui/Plate";
import { home } from "@/content/home";

// Home › IV. The food: a short culinary editorial built around the actual
// photographs. Three dish families, each shown once on the home page
// (content/media-semantics.ts): one dominant tall frame, a landscape and a
// smaller detail, so scale and orientation change as the eye moves. Captions
// say only what each photograph shows. The note that menus are examples is
// permanent, not decoration.
type FrameKey = keyof typeof home.food.frames;

function Frame({ slot, ratio, sizes, tone, className }: { slot: FrameKey; ratio: string; sizes: string; tone: "ember" | "linen" | "smoke"; className?: string }) {
  const f = home.food.frames[slot];
  return (
    <figure className={className} data-reveal>
      <Plate tone={tone} slot={slot} alt="" ratio={ratio} reveal={false} sizes={sizes} />
      <figcaption className="mt-4 flex max-w-[30rem] flex-col gap-1.5 text-sm leading-relaxed">
        <span className="text-eyebrow">{f.label}</span>
        <span className="text-fg-muted">{f.caption}</span>
      </figcaption>
    </figure>
  );
}

export function TheFood() {
  const { food } = home;
  return (
    <section aria-labelledby="food-title" className="tone-walnut grain section defer-render relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-[-10%] top-[30%] h-[80%] bg-[radial-gradient(45%_45%_at_60%_50%,rgba(205,140,70,0.12),transparent_70%)]" />
      <div className="container-x relative">
        <div className="grid gap-y-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow index="IV">{food.eyebrow}</Eyebrow>
            <h2 id="food-title" className="text-h1 mt-10" data-reveal-group>
              <span className="line-mask"><span>{food.lines[0]}</span></span>
              <span className="line-mask" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}>
                <span className="italic text-accent">{food.lines[1]}</span>
              </span>
            </h2>
          </div>
          <p className="text-lead self-end md:col-span-4 md:col-start-9" data-reveal>{food.body}</p>
        </div>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          <Frame slot="food-pass" tone="ember" ratio="aspect-[4/5]" sizes="(min-width: 768px) 56vw, 100vw" className="md:col-span-7" />
          <div className="grid content-start gap-12 md:col-span-5 md:gap-14 md:pt-[18%]">
            <Frame slot="food-table" tone="linen" ratio="aspect-[5/4]" sizes="(min-width: 768px) 38vw, 100vw" />
            <Frame slot="food-market" tone="smoke" ratio="aspect-[4/5]" sizes="(min-width: 768px) 26vw, 62vw" className="w-[62%] justify-self-end md:w-[68%]" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <p className="max-w-[38rem] text-sm text-fg-muted">{food.note}</p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            <Cta href={food.portfolio.href} variant="quiet" track="cta:home-portfolio">{food.portfolio.label}</Cta>
            <Cta href={food.cta.href} variant="quiet" track="cta:home-food">{food.cta.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
