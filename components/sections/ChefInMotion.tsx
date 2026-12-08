import { Eyebrow } from "@/components/ui/Eyebrow";
import { Cta } from "@/components/ui/Cta";
import { Plate } from "@/components/ui/Plate";
import { MotionFilm } from "@/components/system/MotionFilm";
import { mediaVideo } from "@/lib/media";
import { home } from "@/content/home";

// Home › II. Chef in motion: a vertical film of Ray at work beside a short
// paragraph. The poster is a frame from the same clip. Without the film the
// tile shows the chef-in-motion-fallback slot: Ray at work over the stove.
export function ChefInMotion() {
  const { motion } = home;
  const film = mediaVideo("chef-in-motion");
  return (
    <section aria-labelledby="motion-title" className="tone-walnut section defer-render relative overflow-hidden">
      <div className="container-x grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="relative mx-auto w-full max-w-[24rem] md:col-span-5 md:max-w-none" data-reveal="fade">
          {film?.poster ? (
            <div className="relative aspect-[9/16] max-h-[78vh] overflow-hidden bg-bg-elevated">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={film.poster.src} alt={film.poster.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: film.poster.position }} loading="lazy" decoding="async" />
              <MotionFilm webm={film.webm} mp4={film.mp4} poster={film.poster.src} position={film.poster.position} label={motion.videoLabel} />
              <div aria-hidden className="pointer-events-none absolute inset-3 border border-[rgba(237,229,214,0.12)] md:inset-4" />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgba(10,7,5,0.7),transparent)]" />
              <p className="pointer-events-none absolute bottom-6 left-6 text-[0.66rem] uppercase tracking-[0.24em] text-[rgba(237,229,214,0.9)]">{motion.videoLabel}</p>
            </div>
          ) : (
            // Its own slot, never one another home section uses: the still
            // shows Ray himself at the stove, in a frame shaped to the
            // photograph (4:5) rather than the film's 9:16.
            <Plate tone="ember" slot="chef-in-motion-fallback" alt="Chef Ray Gennaro at the stove." ratio="aspect-[4/5]" reveal={false} sizes="(min-width: 768px) 40vw, 90vw" />
          )}
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Eyebrow index="II">{motion.eyebrow}</Eyebrow>
          <h2 id="motion-title" className="text-h1 mt-10" data-reveal-group>
            <span className="line-mask"><span>{motion.lines[0]}</span></span>
            <span className="line-mask" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}>
              <span className="italic text-accent">{motion.lines[1]}</span>
            </span>
          </h2>
          <p className="text-lead mt-10 max-w-[34rem]" data-reveal>{motion.body}</p>
          <div className="mt-12" data-reveal>
            <Cta href={motion.cta.href} variant="quiet" track="cta:home-motion">{motion.cta.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
