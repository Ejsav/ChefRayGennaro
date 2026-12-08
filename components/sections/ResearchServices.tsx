import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { alsoByArrangement, teaching } from "@/content/research";
import { isConfirmed } from "@/lib/site";
import { slotImage } from "@/lib/media";

// Sections of /experiences built from the research of 2026-12-08
// (content/research.ts). Each appears only once Ray confirms what it says
// (site.confirmed); until then the page is exactly as approved.

export function Teaching() {
  if (!isConfirmed(teaching.gate)) return null;
  const photo = slotImage(teaching.slot) ? teaching.slot : undefined;
  return (
    <section id="where-ray-teaches" aria-labelledby="teaching-title" className="section tone-linen scroll-mt-[var(--header-h)]">
      <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-10">
        {photo ? (
          // Screenshot-sized source: the frame never grows past ~460 px.
          <div className="w-full max-w-[460px] md:col-span-4">
            <Plate tone="linen" slot={photo} alt="" ratio="aspect-square" sizes="(min-width: 768px) 460px, 100vw" />
          </div>
        ) : null}
        <div className={photo ? "md:col-span-7 md:col-start-6" : "md:col-span-8"}>
          <p className="text-eyebrow" data-reveal>{teaching.eyebrow}</p>
          <h2 id="teaching-title" className="text-h1 mt-6 max-w-[16ch] [text-wrap:balance]" data-reveal>{teaching.heading}</h2>
          <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{teaching.body}</p>
          <div className="mt-10" data-reveal>
            <Cta href={teaching.cta.href} variant="quiet" track="cta:experience-teaching">{teaching.cta.label}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AlsoByArrangement() {
  const items = alsoByArrangement.items.filter((i) => isConfirmed(i.gate));
  if (!items.length) return null;
  return (
    <section aria-labelledby="also-title" className="section tone-dark border-t border-line">
      <div className="container-x">
        <p className="text-eyebrow" data-reveal>{alsoByArrangement.eyebrow}</p>
        <h2 id="also-title" className="text-h1 mt-6 max-w-[16ch] [text-wrap:balance]" data-reveal>{alsoByArrangement.heading}</h2>
        <ul className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {items.map((i) => (
            <li key={i.name} data-reveal>
              <h3 className="font-display text-[1.5rem] leading-tight">{i.name}</h3>
              <p className="mt-4 max-w-[26rem] text-fg-muted">{i.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12" data-reveal>
          <Cta href={alsoByArrangement.cta.href} variant="quiet" track="cta:experiences-also">{alsoByArrangement.cta.label}</Cta>
        </div>
      </div>
    </section>
  );
}
