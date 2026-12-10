import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { faqSubset, howItWorks, pricingNote } from "@/content/faq";
import { deliveryReady } from "@/lib/leads";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Plan Your Event with Chef Ray Gennaro | Private Chef Inquiry",
  description:
    "Plan a private dinner, wedding, celebration, private event or destination occasion with Chef Ray Gennaro. Your name, phone number and the kind of event are all it takes, with no payment or commitment.",
  alternates: { canonical: "/inquire" },
  openGraph: { title: "Plan Your Event | Chef Ray Gennaro", url: "/inquire" },
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function InquirePage() {
  // Whether a channel a person reads is configured (lib/leads.ts). Without
  // one on production, the form says so up front and prepares a direct
  // message instead of submitting.
  const ready = deliveryReady();
  const ig = site.social.instagram;
  return (
    <section aria-labelledby="inquire-title" className="tone-dark grain relative isolate min-h-[100svh] overflow-hidden">
      <Breadcrumbs items={[{ name: "Plan Your Event", path: "/inquire" }]} />
      <div aria-hidden className="hero-lights candle absolute left-[-30%] top-[-20%] -z-10 h-[90%] w-[90%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(205,140,70,0.16),transparent_70%)]" />
      <div className="container-x grid gap-14 pb-28 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))] lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
        <div className="lg:col-span-4">
          <p className="hero-fade text-eyebrow flex items-center gap-4" style={d(150)}>
            <span aria-hidden className="hero-draw inline-block h-px w-10 bg-accent" style={d(100)} />
            Plan Your Event
          </p>
          <h1 id="inquire-title" className="mt-8 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
            <span className="hero-rise line-mask"><span style={d(220)}>Let&apos;s plan</span></span>{" "}
            <span className="hero-rise line-mask"><span style={d(340)} className="italic text-accent">your next occasion</span></span>
          </h1>
          <p className="hero-fade mt-7 max-w-sm text-fg-muted" style={d(650)}>
            Tell Chef Ray about your occasion, whether it&apos;s a dinner at home, a wedding weekend or a gathering somewhere farther away. He&apos;ll follow up personally, and menu, availability and pricing are discussed with you before anything is confirmed.
          </p>
          {ig && ready ? (
            <p className="hero-fade mt-6 max-w-sm text-sm text-fg-muted" style={d(760)}>
              Prefer to message?{" "}
              <a href={`https://ig.me/m/${ig}`} rel="noopener" target="_blank" data-track="contact:instagram" className="link-underline pb-0.5 text-fg">@{ig} on Instagram</a>
              {site.email ? <> or <a href={`mailto:${site.email}`} data-track="contact:email" className="link-underline pb-0.5 text-fg">{site.email}</a></> : null}
            </p>
          ) : null}
        </div>

        <div className="hero-fade relative lg:col-span-7 lg:col-start-6 lg:row-span-2" style={d(450)}>
          <InquiryForm placement="page" ready={ready} />
          <noscript>
            <p className="text-lead">
              This form needs JavaScript.
              {ig ? <> You can message Chef Ray on Instagram at <a className="underline" href={`https://www.instagram.com/${ig}/`}>@{ig}</a>.</> : null}
              {site.email ? <> Or write to <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</> : null}
            </p>
          </noscript>
        </div>

        <aside aria-labelledby="how-it-works" className="lg:col-span-4">
          <h2 id="how-it-works" className="text-eyebrow">{howItWorks.eyebrow}</h2>
          <ol className="mt-6 space-y-6 border-t border-line pt-6">
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                <span aria-hidden className="font-display text-xl italic text-accent">{i + 1}</span>
                <div>
                  <p className="font-display text-[1.2rem] leading-snug text-fg">{s.title}</p>
                  <p className="mt-1.5 text-sm text-fg-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-line pt-6 text-sm text-fg-muted"><span className="text-fg">Pricing.</span> {pricingNote}</p>
          <div className="mt-10">
            <h2 className="text-eyebrow">Common questions</h2>
            <Faq faqs={faqSubset("confirmed", "dietary", "included")} className="mt-4" />
          </div>
        </aside>
      </div>
    </section>
  );
}
