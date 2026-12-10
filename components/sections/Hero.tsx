import { Cta } from "@/components/ui/Cta";
import { HeroLight } from "@/components/system/HeroLight";
import { HeroMedia } from "@/components/system/HeroMedia";
import { slotImage } from "@/lib/media";
import { HeroPortrait } from "@/components/system/HeroPortrait";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

// The hero is a private room with the lights low. One warm source —
// a candle just out of frame — breathes beneath the name. Ray's portrait
// (the `hero` slot, art-directed for desktop and phone) is the first image
// anyone sees; until it has an asset the room is type and light alone.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { hero } = home;
  const portrait = slotImage("hero");
  // A cutout or a dark-ground panel stands beside the name; a photograph
  // fills the room behind it.
  const figure = portrait && portrait.image.treatment !== "photo" ? portrait : undefined;
  const backdrop = portrait && !figure ? portrait : undefined;
  return (
    <section id="hero" aria-labelledby="hero-title" className="tone-dark grain relative isolate flex min-h-[max(100svh,640px)] flex-col overflow-hidden">
      {/* Full-bleed portrait or film, when present */}
      {backdrop ? (
        // Phones: the portrait fills the top of the screen and dissolves into
        // the dark ground, so the name and lead always sit on dark, whatever
        // the photograph. Tablet up: full-bleed, the name on a dark left.
        <div className="hero-media absolute inset-x-0 top-0 -z-20 h-[58svh] md:inset-0 md:h-auto">
          <HeroPortrait image={backdrop.image} mobile={backdrop.mobile} />
          <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(17,12,9,0.9)_0%,rgba(17,12,9,0.5)_42%,rgba(17,12,9,0.05)_75%)] md:block" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(17,12,9)_0%,rgba(17,12,9,0.82)_30%,transparent_68%)] md:bg-[linear-gradient(0deg,rgba(17,12,9,0.97)_0%,rgba(17,12,9,0.55)_38%,transparent_62%)]" />
        </div>
      ) : (
        <HeroMedia />
      )}
      {/* Atmosphere */}
      <HeroLight targetId="hero" />
      <div aria-hidden className="hero-lights absolute inset-0 -z-10">
        <div className="hero-light absolute inset-0"><div className="candle absolute inset-x-[-10%] bottom-[-35%] h-[95%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(205,140,70,0.34),rgba(150,84,38,0.14)_42%,transparent_72%)]" /></div>
        <div className="drift absolute left-[8%] top-[10%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(237,229,214,0.05),transparent)]" />
        <div className="absolute right-[-15%] top-[-20%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(108,30,34,0.22),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_40%,rgba(8,6,4,0.85)_100%)]" />
      </div>

      <div className={cn("container-x relative flex flex-1 flex-col justify-end pb-10 md:pb-14 md:pt-[calc(var(--header-h)+3rem)]", figure ? "pt-[calc(var(--header-h)+0.5rem)]" : "pt-[calc(var(--header-h)+3rem)]")}>
        {figure ? (
          <div
            className={cn(
              "hero-fade pointer-events-none relative md:absolute md:top-[calc(var(--header-h)-0.5rem)] md:-z-[5] md:mb-0 md:h-auto",
              // A panel is a whole photograph. From tablets up it runs from the
              // header down to the hero's rule, as wide as its 2:3 shape allows, so what Ray holds at
              // the foot of the frame stays in view; where the screen is too
              // narrow for that, its width is capped and the sides (his arms,
              // never his face) give way. Phones get their own crop, edge to
              // edge above the name. A cutout stands clear of the hero's
              // foot; on phones it keeps its distance from the name.
              figure.image.treatment === "panel"
                ? "-mx-[var(--gutter)] -mb-4 h-[min(52svh,28rem)] md:bottom-[6.5rem] md:right-[1%] md:mx-0 md:h-auto md:w-[min(44%,calc((max(100svh,640px)-var(--header-h)-6rem)*2/3))] lg:right-[3%] lg:w-[min(40%,calc((max(100svh,640px)-var(--header-h)-6rem)*2/3))]"
                : "mb-6 h-[min(62svh,36rem)] md:bottom-[6.5rem] md:right-[1%] md:w-[42%] lg:right-[4%] lg:w-[36%]",
            )}
            style={d(150)}
          >
            <HeroPortrait image={figure.image} mobile={figure.mobile} />
          </div>
        ) : null}

        <p className="hero-fade text-eyebrow flex items-center gap-4" style={d(300)}>
          <span aria-hidden className="hero-draw inline-block h-px w-10 bg-accent" style={d(200)} />
          <span>{hero.eyebrow}</span>
        </p>

        <h1 id="hero-title" className="hero-depth mt-8 max-w-[17ch] font-display text-[clamp(2.7rem,6.6vw,6.75rem)] leading-[0.98] tracking-[-0.015em] [text-wrap:balance] md:mt-10">
          <span className="hero-rise line-mask [text-wrap:balance]"><span style={d(350)}>{hero.lines[0]}</span></span>{" "}
          <span className="hero-rise line-mask"><span style={d(480)} className="italic text-accent">{hero.lines[1]}</span></span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
          <p className="hero-fade text-lead max-w-[32rem] md:col-span-6 md:col-start-1" style={d(650)}>{hero.deck}</p>
          <div className={cn("hero-fade flex flex-wrap items-center gap-x-10 gap-y-6", figure ? "md:col-span-12" : "md:col-span-6 md:justify-end")} style={d(800)}>
            <Cta href={hero.primary.href} variant="solid" track="cta:hero-quote">{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="quiet" track="cta:hero-experiences">{hero.secondary.label}</Cta>
          </div>
        </div>
        <p className="hero-fade mt-8 text-[0.66rem] uppercase tracking-[0.24em] text-fg-muted md:mt-10" style={d(900)}>{hero.base}</p>

        <div className="mt-12 md:mt-16">
          <div aria-hidden className="hero-draw h-px bg-line" style={d(700)} />
          <div className="hero-fade mt-5 flex items-center justify-between gap-6 text-[0.62rem] uppercase tracking-[0.24em] text-fg-muted sm:text-[0.66rem] sm:tracking-[0.28em]" style={d(1000)}>
            <a href={hero.credit.href} className="link-underline pb-0.5 hover:text-fg" data-track="cta:hero-courant">{hero.credit.label}</a>
            <a href={hero.credit.href} className="flex items-center gap-3 hover:text-fg" tabIndex={-1} aria-hidden>
              <span className="hidden sm:inline">{hero.scrollCue}</span>
              <span aria-hidden className="relative block h-6 w-px overflow-hidden bg-line">
                <span className="scroll-cue absolute inset-0 bg-accent" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
