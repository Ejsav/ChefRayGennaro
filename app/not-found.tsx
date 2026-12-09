import type { Metadata } from "next";
import { Cta } from "@/components/ui/Cta";

export const metadata: Metadata = { title: "Not found | Chef Ray Gennaro", robots: { index: false, follow: true } };

// Copy deck, global: 404.
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="tone-dark grain relative flex min-h-[100svh] items-center">
      <div className="container-x pb-20 pt-[calc(var(--header-h)+4rem)]">
        <p className="text-eyebrow">Not found</p>
        <h1 id="nf-title" className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-[-0.012em]">
          Page <span className="italic text-accent">not found.</span>
        </h1>
        <p className="text-lead mt-8 max-w-lg text-fg-muted">The page you&rsquo;re looking for may have moved. Try the home page, or start an inquiry.</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6"><Cta href="/">Return Home</Cta><Cta href="/inquire" variant="quiet">Request a Quote</Cta></div>
      </div>
    </section>
  );
}
