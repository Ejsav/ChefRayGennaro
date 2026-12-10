import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { howItWorks } from "@/content/faq";
import { home } from "@/content/home";
import { deliveryReady } from "@/lib/leads";
import { site } from "@/lib/site";

// Home › Plan your event: the inquiry itself, on the page. The hero, the
// Courant feature and the service sections all link here (#request-a-quote);
// a link that names a service pre-selects it. Same form, validation and
// delivery as /inquire. On desktop the heading and trust lines sit beside
// the form; on phones the form follows the heading and the trust lines follow it.
export function HomeInquiry() {
  const { quote } = home;
  const ready = deliveryReady();
  const ig = site.social.instagram;
  return (
    <section id="request-a-quote" aria-labelledby="quote-title" className="tone-dark grain relative isolate scroll-mt-[var(--header-h)] overflow-hidden">
      <div aria-hidden className="candle absolute inset-x-[-20%] bottom-[-55%] -z-10 h-[110%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(205,140,70,0.22),transparent_70%)]" />
      <div className="container-x grid gap-12 pb-[clamp(5rem,11vw,10rem)] pt-[clamp(3.5rem,6vw,6rem)] lg:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
        <div className="lg:col-span-5">
          <Eyebrow>{quote.eyebrow}</Eyebrow>
          <h2 id="quote-title" className="text-h1 mt-10 max-w-[13ch]" data-reveal-group>
            <span className="line-mask"><span>{quote.lines[0]}</span></span>{" "}
            <span className="line-mask" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}><span className="italic text-accent">{quote.lines[1]}</span></span>
          </h2>
          <p className="text-lead mt-8 max-w-md">{quote.body}</p>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="border border-line bg-[rgb(var(--fg)/0.025)] p-5 sm:p-8 lg:p-10">
            <InquiryForm placement="home" ready={ready} />
            <noscript>
              <p className="text-lead">
                This form needs JavaScript.
                {ig ? <> You can message Chef Ray on Instagram at <a className="underline" href={`https://www.instagram.com/${ig}/`}>@{ig}</a>.</> : null}
              </p>
            </noscript>
          </div>
          <p className="mt-5 max-w-xl text-sm text-fg-muted">{quote.reassurance}</p>
        </div>

        {/* Phones: after the form, so the form comes first. Desktop: beneath the heading. */}
        <div className="lg:col-span-5 lg:row-start-2">
          <ul className="max-w-md space-y-4 border-t border-line pt-8">
            {quote.trust.map((t) => (
              <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-x-3 text-[0.95rem] text-fg/85">
                <span aria-hidden className="mt-[0.7em] h-px w-3 bg-accent" />
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <ol className="mt-10 hidden max-w-md space-y-5 border-t border-line pt-8 lg:block" aria-label={howItWorks.eyebrow}>
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[1.25rem_1fr] gap-x-3">
                <span aria-hidden className="font-display text-lg italic text-accent">{i + 1}</span>
                <p className="text-sm text-fg-muted"><span className="text-fg">{s.title}.</span> {s.body}</p>
              </li>
            ))}
          </ol>

          {ig && ready ? (
            <p className="mt-8 max-w-md text-sm text-fg-muted">
              Prefer to message?{" "}
              <a href={`https://ig.me/m/${ig}`} rel="noopener" target="_blank" data-track="contact:instagram" className="link-underline pb-0.5 text-fg">@{ig} on Instagram</a>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
