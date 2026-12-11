import type { Metadata } from "next";
import { verifyInvite } from "@/lib/invite";
import { HeritageMark } from "@/components/ui/HeritageMark";
import { Cta } from "@/components/ui/Cta";
import { InviteSeen } from "@/components/system/InviteSeen";

// A personal invitation, copy from the deck ("15. SPECIAL / PRIVATE
// INVITATION"). Reached only by a signed link; never indexed. The recipient's
// name and message never appear in metadata, and the page title is generic.
export const metadata: Metadata = {
  title: "An invitation | Chef Ray Gennaro",
  robots: { index: false, follow: false, nocache: true },
  // a private page has no canonical address (the layout's would point home)
  alternates: { canonical: null },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const result = verifyInvite(decodeURIComponent(token));

  if (!result.ok) {
    return (
      <section className="tone-dark grain relative flex min-h-[100svh] items-center">
        <div className="container-x pt-[var(--header-h)] text-center">
          <HeritageMark className="mx-auto h-14 w-14" />
          <h1 className="text-h1 mx-auto mt-10 max-w-[18ch]">This invitation is no longer <span className="italic text-accent">available</span></h1>
          <p className="text-lead mx-auto mt-8 max-w-md">The link may have expired or been replaced. You can still begin with a regular inquiry.</p>
          <div className="mt-12"><Cta href="/inquire">Plan Your Event</Cta></div>
        </div>
      </section>
    );
  }

  const { m: note } = result.payload;
  const href = `/inquire?invite=${encodeURIComponent(token)}`;

  return (
    <section aria-labelledby="invite-title" className="tone-dark grain relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <InviteSeen />
      <div aria-hidden className="hero-lights candle absolute inset-x-[-20%] bottom-[-55%] -z-10 h-[120%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(205,140,70,0.3),transparent_70%)]" />
      <div className="container-x py-[calc(var(--header-h)+4rem)] text-center">
        <div className="hero-fade" style={d(100)}><HeritageMark className="mx-auto h-16 w-16" /></div>
        <p className="hero-fade text-eyebrow mt-12" style={d(300)}>A personal invitation</p>
        <h1 id="invite-title" className="mx-auto mt-8 max-w-[14ch] font-display text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.95]">
          <span className="hero-rise line-mask"><span style={d(420)}>An evening begins</span></span>{" "}
          <span className="hero-rise line-mask"><span style={d(540)} className="italic text-accent">with an idea</span></span>
        </h1>
        {note ? (
          <p className="hero-fade text-lead mx-auto mt-10 max-w-lg" style={d(900)}>{note}</p>
        ) : null}
        <div className="hero-fade mt-12" style={d(1200)}>
          <Cta href={href} track="cta:invite-begin">Start Your Inquiry</Cta>
        </div>
      </div>
    </section>
  );
}
