import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

// The privacy notice, from the approved copy deck ("14. PRIVACY", marked
// LEGAL REVIEW). Where the deck asks for the actual vendors and analytics,
// they are named from what this site really does (lib/leads.ts,
// lib/attribution.ts, components/system/Telemetry.tsx). Items still awaiting
// legal review are shown as notes while the site is in preview.
// CONFIRM before launch: counsel's review, the retention schedule and the
// privacy contact.
export const metadata: Metadata = pageMeta({
  title: "Privacy | Chef Ray Gennaro",
  description: "Learn how information shared through Chef Ray Gennaro's website is used for inquiries and communications.",
  alternates: { canonical: "/privacy" },
});

const UPDATED = "November 18, 2026";
const plausible = !!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

function Pending({ children }: { children: React.ReactNode }) {
  return site.prelaunch ? <p className="border-l border-accent/60 pl-4 text-sm italic text-fg-muted">Pending legal review: {children}</p> : null;
}

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "What you share",
    body: <p>An inquiry may include your name, email address, phone number, general event location, event date, guest count, dietary details and any notes you choose to send. Avoid sending sensitive information that isn&rsquo;t needed for planning.</p>,
  },
  {
    h: "Why we use it",
    body: <p>We use inquiry details to respond, evaluate availability, prepare a proposal when appropriate and follow up about the request. We do not use your inquiry as permission to publish photos or details from an event.</p>,
  },
  {
    h: "Who may process it",
    body: (
      <>
        <p>The website uses third-party hosting and may use an email delivery service to receive inquiries. Approved service providers may process information to perform those functions.</p>
        <p>Today these are Vercel Inc., which hosts the site and keeps short-lived technical logs for security, and Resend, which delivers inquiry emails. Both are based in the United States.</p>
        <Pending>confirm the vendors and any applicable disclosures.</Pending>
      </>
    ),
  },
  {
    h: "How long we keep it",
    body: (
      <>
        <p>We keep inquiry information only as long as reasonably needed for the purposes described above, subject to legal and business record requirements.</p>
        <Pending>replace with the actual retention schedule.</Pending>
      </>
    ),
  },
  {
    h: "Your choices",
    body: (
      <>
        <p>You can ask to review, correct or delete personal information you submitted, subject to applicable obligations.</p>
        <Pending>add the approved contact channel and any applicable regional disclosures.</Pending>
      </>
    ),
  },
  {
    h: "Site analytics",
    body: (
      <>
        <p>
          This site sets no cookies. Visits are counted in aggregate with Vercel Web Analytics and page speed is measured with Vercel Speed Insights{plausible ? ", and with Plausible Analytics" : ""}; these tools use no advertising identifiers or cross-site tracking, and nothing you type into a form is sent to them.
        </p>
        <p>Your browser keeps the event details of an unfinished inquiry (the kind of experience, date, town, guest estimate and budget option) on your device for up to seven days, so you can pick up where you left off. Your name, contact details, dietary notes and other free text are never saved this way. The page you first arrived on is kept for thirty days. This information leaves your device only if you send an inquiry. Clearing this site&rsquo;s data in your browser removes it.</p>
        <Pending>re-audit analytics and storage against the production deployment.</Pending>
      </>
    ),
  },
  {
    h: "Contact",
    body: (
      <>
        <p>
          Questions about your information can be sent through the website&rsquo;s{" "}
          {site.email ? <a href={`mailto:${site.email}`} className="link-underline text-fg">contact process</a> : <Link href="/inquire" className="link-underline text-fg">contact process</Link>}.
        </p>
        <Pending>add a verified privacy-contact email.</Pending>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />
      <section aria-labelledby="privacy-title" className="tone-linen section pt-[calc(var(--header-h)+clamp(4rem,9vw,7rem))]">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <header className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <p className="text-eyebrow">Privacy</p>
              <h1 id="privacy-title" className="text-h1 mt-6">Your details <span className="italic text-accent">are yours.</span></h1>
              <p className="mt-6 text-fg-muted">If you contact us about a gathering, we use the information you provide to understand the request and respond. We do not publish your contact details.</p>
            </div>
          </header>
          <div className="space-y-12 md:col-span-7 md:col-start-6">
            {sections.map((s) => (
              <section key={s.h} className="border-t border-line pt-6">
                <h2 className="text-h3">{s.h}</h2>
                <div className="mt-4 space-y-4 text-fg-muted">{s.body}</div>
              </section>
            ))}
            <p className="border-t border-line pt-6 text-sm text-fg-muted">Last updated {UPDATED}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
