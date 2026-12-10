import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq } from "@/components/ui/Faq";
import { faqSubset, howItWorks, pricingNote } from "@/content/faq";

// How an inquiry becomes an event, the pricing model and a few questions,
// placed just before a page's close so the next step is never a guess.
export function HowItWorks({
  faqs = ["cost", "dietary", "lead-time"],
  cta = { href: "/inquire", label: "Plan Your Event" },
  track = "cta:how-it-works",
}: {
  faqs?: string[];
  cta?: { href: string; label: string };
  track?: string;
}) {
  return (
    <section aria-labelledby="how-title" className="section tone-walnut">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
          <h2 id="how-title" className="text-h1 mt-8 max-w-[14ch]" data-reveal>{howItWorks.heading}</h2>
          <ol className="mt-10 space-y-7 border-t border-line pt-7" data-reveal>
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                <span aria-hidden className="font-display text-2xl italic text-accent">{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.35rem] leading-snug">{s.title}</h3>
                  <p className="mt-2 text-fg-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10" data-reveal>
            <Cta href={cta.href} track={track}>{cta.label}</Cta>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-eyebrow" data-reveal>Pricing</p>
          <p className="text-lead mt-4 max-w-[34rem]" data-reveal>{pricingNote}</p>
          <p className="text-eyebrow mt-12" data-reveal>Common questions</p>
          <div data-reveal><Faq faqs={faqSubset(...faqs)} className="mt-4" /></div>
        </div>
      </div>
    </section>
  );
}
