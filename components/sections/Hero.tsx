import { Cta } from "@/components/ui/Cta";
import { HeroLight } from "@/components/system/HeroLight";
import { HeroMedia } from "@/components/system/HeroMedia";
import { slotImage } from "@/lib/media";
import { HeroPortrait } from "@/components/system/HeroPortrait";
import { home } from "@/content/home";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// The hero is a private room with the lights low. One warm source —
// a candle just out of frame — breathes beneath the name. Ray's portrait
// (the `hero` slot, art-directed for desktop and phone) is the first image
// anyone sees; until it has an asset the room is type and light alone.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { hero } = home;
  const [first = "", ...rest] = site.name.split(" ");
  const last = rest.join(" ");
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
              // A panel is a whole photograph, so it is given more room than a
              // cutout. A cutout stands clear of the hero's foot, so what Ray
              // holds at the bottom of the frame stays in view; on phones it
              // keeps its distance from the name.
              figure.image.treatment === "panel"
                ? "-mx-[var(--gutter)] -mb-6 h-[min(56svh,30rem)] md:bottom-0 md:right-0 md:mx-0 md:w-[46%] lg:w-[42%]"
                : "mb-6 h-[min(46svh,26rem)] md:bottom-[6.5rem] md:right-[1%] md:w-[42%] lg:right-[4%] lg:w-[36%]",
            )}
            style={d(150)}
          >
            <HeroPortrait image={figure.image} mobile={figure.mobile} />
          </div>
        ) : null}

        <p className="hero-fade text-eyebrow flex items-center gap-4" style={d(300)}>
          <span aria-hidden className="hero-draw inline-block h-px w-10 bg-accent" style={d(200)} />
          <span>{hero.eyebrow}<span className="hidden sm:inline">{hero.eyebrowMore}</span></span>
        </p>

        <h1 id="hero-title" className="text-display hero-name hero-depth mt-8 md:mt-10">
          <span className="hero-rise line-mask"><span style={d(350)}>
            <span className="mr-[0.18em] align-[0.62em] font-display text-[0.2em] italic tracking-normal text-accent">Chef</span>
            {first}
          </span></span>
          <span className="hero-rise line-mask"><span style={d(480)} className="pl-[0.7em] italic md:pl-[1.4em]">{last}</span></span>
          <span className="sr-only">, {site.house.toLowerCase()}</span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="hero-fade text-lead max-w-[29rem] md:col-span-6 md:col-start-1" style={d(650)}>{hero.lead}</p>
          <div className={cn("hero-fade flex flex-wrap items-center gap-x-10 gap-y-6", figure ? "md:col-span-12" : "md:col-span-6 md:justify-end")} style={d(800)}>
            <Cta href={hero.primary.href} track="cta:hero-request">{hero.primary.label}</Cta>
            <Cta href={hero.secondary.href} variant="quiet" track="cta:hero-menus">{hero.secondary.label}</Cta>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div aria-hidden className="hero-draw h-px bg-line" style={d(700)} />
          <div className="hero-fade mt-5 flex items-center justify-between gap-6 text-[0.62rem] uppercase tracking-[0.24em] text-fg-muted sm:text-[0.66rem] sm:tracking-[0.28em]" style={d(1000)}>
            <span>{hero.foot}</span>
            <span aria-hidden className="flex items-center gap-3">
              <span className="hidden sm:inline">Scroll</span>
              <span className="relative block h-6 w-px overflow-hidden bg-line">
                <span className="scroll-cue absolute inset-0 bg-accent" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
