import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { Plate } from "@/components/ui/Plate";
import { home } from "@/content/home";

// Home › IV. The food: three photographs (preparation, the finish, the
// plate) and a short paragraph. The note that menus are examples is
// permanent, not decoration.
const frames = [
  { slot: "food-market", tone: "linen" as const, offset: "" },
  { slot: "food-pass", tone: "ember" as const, offset: "md:mt-24" },
  { slot: "food-table", tone: "smoke" as const, offset: "md:mt-10" },
];

export function TheFood() {
  const { food } = home;
  return (
    <section aria-labelledby="food-title" className="tone-walnut grain section defer-render relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-[-10%] top-[30%] h-[80%] bg-[radial-gradient(45%_45%_at_60%_50%,rgba(205,140,70,0.16),transparent_70%)]" />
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

        <ul tabIndex={0} aria-label="From Ray's kitchen" className="-mx-[var(--gutter)] mt-14 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-20 [&::-webkit-scrollbar]:hidden">
          {frames.map((f, i) => (
            <li key={f.slot} className={`w-[72vw] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none ${f.offset}`} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
              <Plate tone={f.tone} slot={f.slot} alt="" reveal={false} sizes="(min-width: 640px) 32vw, 72vw" />
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <p className="max-w-[38rem] text-sm text-fg-muted">{food.note}</p>
          <Cta href={food.cta.href} variant="quiet" track="cta:home-food">{food.cta.label}</Cta>
        </div>
      </div>
    </section>
  );
}
