import { method } from "@/content/method";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { home } from "@/content/home";

// Home › VI. The process: a sticky title on the left, four steps scrolling
// past on the right, one thing at a time.
export function Method() {
  return (
    <section aria-labelledby="method-title" className="tone-linen section defer-render relative">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[calc(var(--header-h)+3rem)]">
            <Eyebrow index="VI">{home.process.eyebrow}</Eyebrow>
            <h2 id="method-title" className="text-h1 mt-10" data-reveal-group>
              <span className="line-mask"><span>{home.process.lines[0]}</span></span>
              <span className="line-mask" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}><span className="italic text-accent">{home.process.lines[1]}</span></span>
            </h2>
            <p className="mt-8 max-w-sm text-fg-muted" data-reveal>
              {home.process.intro}
            </p>
            <div className="mt-10" data-reveal>
              <Cta href={home.process.cta.href} track="cta:home-process">{home.process.cta.label}</Cta>
            </div>
          </div>
        </div>

        <ol className="md:col-span-6 md:col-start-7">
          {method.map((step, i) => (
            <li
              key={step.n}
              className="grid grid-cols-[3.5rem_1fr] gap-6 border-t border-line py-10 last:border-b md:grid-cols-[5rem_1fr] md:py-14"
              data-reveal
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
            >
              <span className="font-display text-[2rem] leading-none text-accent md:text-[2.75rem]">{step.n}</span>
              <div>
                <h3 className="text-h3">{step.title}</h3>
                <p className="mt-4 max-w-md text-fg-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
