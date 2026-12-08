import { Plate } from "@/components/ui/Plate";
import { chapters } from "@/content/chef";
import { chapterAdditions } from "@/content/research";
import { isConfirmed } from "@/lib/site";
import { cn } from "@/lib/utils";

// The chef's story in five chapters, read top to bottom. A contents rail
// opens the sequence; each chapter pairs a current photograph of Ray's work
// (captioned, never presented as archival) with the deck's words.
export function Chapters() {
  return (
    <>
      <nav aria-label="Chapters" className="tone-dark border-b border-line">
        <ol className="container-x flex snap-x gap-x-8 overflow-x-auto py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {chapters.map((c) => (
            <li key={c.id} className="shrink-0 snap-start">
              <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-1">
                <span className="font-display text-sm italic text-accent">{c.numeral}</span>
                <span className="link-underline pb-0.5 text-[0.7rem] uppercase tracking-[0.24em] text-fg/80 group-hover:text-fg">{c.kicker}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {chapters.map((c, i) => {
        const flip = i % 2 === 1;
        // Research findings join a chapter only once Ray confirms them.
        const body = [...c.body, ...(chapterAdditions[c.id] ?? []).filter((a) => isConfirmed(a.gate)).map((a) => a.paragraph)];
        return (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={cn("section scroll-mt-[var(--header-h)]", i % 2 === 0 ? "tone-dark" : "tone-linen")}>
            <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-10">
              <div className={cn("md:col-span-5", flip && "md:order-2 md:col-start-8")}>
                <Plate tone={c.plate.tone} slot={c.plate.slot} alt={c.plate.alt} label={c.caption} sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
              <div className={cn("md:col-span-6", flip ? "md:order-1 md:col-start-1" : "md:col-start-7")}>
                <p className="flex items-center gap-4" data-reveal>
                  <span className="font-display text-xl italic text-accent">{c.numeral}</span>
                  <span aria-hidden className="h-px w-10 bg-accent/60" />
                  <span className="text-eyebrow">{c.kicker}</span>
                </p>
                <h2 id={`${c.id}-title`} className="text-h1 mt-8 max-w-[15ch] [text-wrap:balance]" data-reveal>{c.heading}</h2>
                <div className="mt-8 max-w-[34rem] space-y-5" data-reveal>
                  {body.map((p, j) => <p key={j} className={j === 0 ? "text-lead" : "text-fg-muted"}>{p}</p>)}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
