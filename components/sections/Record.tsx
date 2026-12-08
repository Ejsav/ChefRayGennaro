import { Plate } from "@/components/ui/Plate";
import { record } from "@/content/research";
import { isConfirmed } from "@/lib/site";
import { slotImage } from "@/lib/media";

// In print and on air (content/research.ts): released by site.confirmed.press.
// Coverage is cited as text with attribution; no scan of a page is shown, and
// a headline links only once a published URL is verified. The radio visit's
// photograph appears small, at no more than its own pixels.
export function PressRecord() {
  if (!isConfirmed(record.gate)) return null;
  return (
    <section aria-labelledby="record-title" className="section tone-dark border-t border-line">
      <div className="container-x">
        <p className="text-eyebrow" data-reveal>{record.eyebrow}</p>
        <h2 id="record-title" className="text-h1 mt-6 max-w-[18ch] [text-wrap:balance]" data-reveal>{record.heading}</h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
          {record.items.map((item) => {
            const photo = "slot" in item && item.slot && slotImage(item.slot) ? item.slot : undefined;
            return (
              <li key={item.outlet} className="grid gap-6 border-t border-line pt-8 sm:grid-cols-[minmax(0,1fr)_auto]" data-reveal>
                <div>
                  <p className="text-eyebrow text-fg-muted">{item.kind} · {item.outlet}</p>
                  <p className="mt-4 font-display text-[1.6rem] leading-tight">
                    {item.href ? <a href={item.href} rel="noopener" target="_blank" className="link-underline">{item.title}</a> : item.title}
                  </p>
                  <p className="mt-4 max-w-[30rem] text-fg-muted">{item.detail}</p>
                </div>
                {photo ? (
                  <div className="w-40 sm:w-44">
                    <Plate tone="smoke" slot={photo} alt="" ratio="aspect-square" sizes="176px" />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-sm text-fg-muted" data-reveal>{record.note}</p>
      </div>
    </section>
  );
}
