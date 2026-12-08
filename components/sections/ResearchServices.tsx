import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { alsoByArrangement, teaching } from "@/content/research";
import { slotImage } from "@/lib/media";

// Sections of /experiences built from the documented record (content/research.ts).

export function Teaching() {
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
  const photo = slotImage(alsoByArrangement.slot) ? alsoByArrangement.slot : undefined;
  return (
    <section id="also-by-arrangement" aria-labelledby="also-title" className="section tone-dark border-t border-line scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="text-eyebrow" data-reveal>{alsoByArrangement.eyebrow}</p>
          <h2 id="also-title" className="text-h1 mt-6 max-w-[16ch] [text-wrap:balance]" data-reveal>{alsoByArrangement.heading}</h2>
          <p className="text-lead mt-8 max-w-[34rem]" data-reveal>{alsoByArrangement.lead}</p>
          <ul className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
            {alsoByArrangement.items.map((i) => (
              <li key={i.name} data-reveal>
                <h3 className="font-display text-[1.5rem] leading-tight">{i.name}</h3>
                <p className="mt-4 max-w-[26rem] text-fg-muted">{i.body}</p>
                <Link href={i.href} className="link-underline mt-5 inline-block pb-0.5 text-[0.7rem] font-medium uppercase tracking-[0.24em]">{i.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        {photo ? (
          // A screenshot crop (544 px wide): never shown larger than that.
          <div className="w-full max-w-[440px] md:col-span-4 md:col-start-9 md:self-center">
            <Plate tone="ember" slot={photo} alt="" label="Trays, as Ray posted them" sizes="(min-width: 768px) 440px, 100vw" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
