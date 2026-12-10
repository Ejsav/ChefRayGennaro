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

const UPDATED = "December 9, 2026";
const plausible = !!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const webhook = !!process.env.LEADS_WEBHOOK_URL;
const store = !!process.env.BLOB_READ_WRITE_TOKEN;

function Pending({ children }: { children: React.ReactNode }) {
  return site.prelaunch ? <p className="border-l border-accent/60 pl-4 text-sm italic text-fg-muted">Pending legal review: {children}</p> : null;
}

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "What you share",
    body: (
      <>
        <p>An inquiry includes your name, your phone number and the kind of experience you&rsquo;re interested in. It may also include your email address, a preferred date, a guest estimate, the town or area, a budget and any details you choose to add, such as dietary needs. Avoid sending sensitive information that isn&rsquo;t needed for planning.</p>
        <p>With it, the site records the page you sent it from and how you found the site: the page you first landed on, the referring website and any campaign tags in the link you followed.</p>
      </>
    ),
  },
  {
    h: "Why we use it",
    body: (
      <>
        <p>We use inquiry details to respond, evaluate availability, prepare a proposal when appropriate and follow up about the request. We do not use your inquiry as permission to publish photos or details from an event.</p>
        <p>Your phone number and email address are used only to reply to your inquiry, by call, text or email. Sending an inquiry does not sign you up for marketing, and the site sends no promotional texts and makes no automated calls.</p>
      </>
    ),
  },
  {
    h: "Who may process it",
    body: (
      <>
        <p>The website uses third-party hosting and may use an email delivery service to receive inquiries. Approved service providers may process information to perform those functions.</p>
        <p>Today these are Vercel Inc., which hosts the site, keeps short-lived technical logs for security, and stores a private copy of each inquiry, and Resend, which delivers each inquiry by email to Chef Ray and, when you give an email address, sends you a copy. Both are based in the United States.{webhook ? " A private spreadsheet or customer-management tool also keeps a copy of each inquiry." : ""}</p>
        <p>{store ? "Each inquiry is saved in private storage before it is emailed, so that a delivery problem never loses it. Only the people who run the site can open it. It is kept as a business record of your request and deleted when you ask. " : ""}If an inquiry cannot be saved or delivered, its contents may appear in the site&rsquo;s server logs, kept by Vercel for a short time and visible only to the people who run the site, so that it can be recovered and answered.</p>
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
        <p>Your browser keeps the page you first arrived on, with any campaign tags in that link, for thirty days, and the last page you viewed for the current visit, so that an inquiry can say how you found the site. Nothing you type into the inquiry form is saved on your device. This information leaves your device only if you send an inquiry. Clearing this site&rsquo;s data in your browser removes it.</p>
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
              <h1 id="privacy-title" className="text-h1 mt-6">Your details <span className="italic text-accent">stay yours</span></h1>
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
