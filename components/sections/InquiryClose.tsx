import { Cta } from "@/components/ui/Cta";
import { sharedClose } from "@/content/home";

type Close = {
  eyebrow?: string;
  lines: readonly [string, string];
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
};

// The close. One decision, stated plainly, with a warm light behind it.
// Defaults to the deck's shared close; the home page passes its finale.
export function InquiryClose({ close = sharedClose, track = "cta:close" }: { close?: Close; track?: string }) {
  return (
    <section aria-labelledby="close-title" className="tone-dark grain defer-render relative isolate overflow-hidden">
      <div aria-hidden className="candle absolute inset-x-[-20%] bottom-[-60%] -z-10 h-[120%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(205,140,70,0.26),transparent_70%)]" />
      <div className="container-x py-[clamp(6rem,14vw,12rem)] text-center">
        {close.eyebrow ? <p className="text-eyebrow" data-reveal>{close.eyebrow}</p> : null}
        <h2 id="close-title" className={`mx-auto max-w-[18ch] ${close.eyebrow ? "mt-10" : ""} font-display text-[clamp(2.4rem,6vw,5.75rem)] leading-[1] tracking-[-0.015em] [text-wrap:balance]`} data-reveal-group>
          <span className="line-mask"><span>{close.lines[0]}</span></span>{" "}
          <span className="line-mask" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}><span className="italic text-accent">{close.lines[1]}</span></span>
        </h2>
        <p className="text-lead mx-auto mt-10 max-w-[32rem]" data-reveal>{close.body}</p>
        <div className="mt-12 flex flex-col items-center gap-8" data-reveal>
          <Cta href={close.primary.href} track={track}>{close.primary.label}</Cta>
          {close.secondary ? (
            <Cta href={close.secondary.href} variant="quiet" className="text-fg-muted" track={`${track}-secondary`}>{close.secondary.label}</Cta>
          ) : null}
        </div>
      </div>
    </section>
  );
}
