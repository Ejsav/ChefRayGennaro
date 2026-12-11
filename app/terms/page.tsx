import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { site } from "@/lib/site";

// Terms of use for this website, in plain language. A booked evening is
// governed by its own written proposal; these terms cover the site itself.
// CONFIRM: have counsel review before launch.
export const metadata: Metadata = pageMeta({
  title: "Terms | Chef Ray Gennaro",
  description: `Terms of use for the website of Chef ${site.name}: what a request is and is not, the content and photography on this site, and liability.`,
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms | Chef Ray Gennaro", url: "/terms" },
});

const UPDATED = "November 2026";
const contact = site.email ? <a href={`mailto:${site.email}`} className="link-underline text-fg">{site.email}</a> : <Link href="/inquire" className="link-underline text-fg">the request form</Link>;

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "Who these terms are between",
    // The company as registered with the Connecticut Secretary of the State (content/research.ts, stateRecord).
    body: <p>This website is offered by {site.company} (&ldquo;we&rdquo;), the business of Chef {site.name}. &ldquo;You&rdquo; means anyone using it.</p>,
  },
  {
    h: "A request is not a booking",
    body: (
      <>
        <p>Sending a request tells us about the evening you have in mind. It does not reserve a date or create a contract. An evening is booked only when we have agreed a written proposal with you and any deposit it asks for has been received.</p>
        <p>Where a proposal and these terms differ, the proposal you signed wins.</p>
      </>
    ),
  },
  {
    h: "Menus, prices and policies",
    body: <p>Menus on this site are samples of the cooking, not fixed offers: every evening is written for its table and depends on the season and the market. Any prices or policies shown are a guide; the proposal for your evening states the ones that apply.</p>,
  },
  {
    h: "Photography and content",
    body: <p>The photographs on this site are authentic photographs and remain the property of their respective owners. The site&rsquo;s words, photographs and design may not be copied or reused without written permission.</p>,
  },
  {
    h: "Liability",
    body: <p>We take care that the information on this site is accurate, but it is offered as it is. We are not liable for indirect losses arising from its use. Nothing in these terms limits liability that cannot be limited by law.</p>,
  },
  {
    h: "Changes to these terms",
    body: <p>These terms may change; the version in force is always on this page, with the date it was updated.</p>,
  },
  {
    h: "Contact",
    body: <p>Questions about these terms: {contact}.</p>,
  },
];

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Terms", path: "/terms" }]} />
      <section aria-labelledby="terms-title" className="tone-linen section pt-[calc(var(--header-h)+clamp(4rem,9vw,7rem))]">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <header className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <p className="text-eyebrow">Updated {UPDATED}</p>
              <h1 id="terms-title" className="text-h1 mt-6">Terms, <span className="italic text-accent">in plain English</span></h1>
              <p className="mt-6 text-fg-muted">For this website and the requests sent through it. Short on purpose.</p>
            </div>
          </header>
          <div className="space-y-12 md:col-span-7 md:col-start-6">
            {sections.map((s) => (
              <section key={s.h} className="border-t border-line pt-6">
                <h2 className="text-h3">{s.h}</h2>
                <div className="mt-4 space-y-4 text-fg-muted">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
