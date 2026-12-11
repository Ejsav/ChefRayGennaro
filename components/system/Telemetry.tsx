"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { captureAttribution } from "@/lib/attribution";
import { track } from "@/lib/analytics";

// Attribution on arrival, plus declarative click tracking: any element with
// data-track="name" reports itself. Real-user Web Vitals via Speed Insights.
// Vercel Web Analytics and Speed Insights: rendered once, here, from the root
// layout, so every page is tracked (the Analytics component follows client-side
// navigation itself). Their collectors exist only on Vercel deployments, so a
// local or CI build renders neither (NEXT_PUBLIC_ON_VERCEL, next.config.ts).
// Plausible loads when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. Elsewhere, events
// go to the dataLayer.
const onVercel = process.env.NEXT_PUBLIC_ON_VERCEL === "1";
const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
export function Telemetry() {
  const pathname = usePathname();
  // The last page seen before the inquiry: travels with the lead as its
  // source page (a path only, never a query string).
  useEffect(() => {
    if (pathname && !pathname.startsWith("/inquire")) {
      try { sessionStorage.setItem("rg:last-page", pathname); } catch {}
    }
  }, [pathname]);
  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track!, { path: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      {onVercel ? <Analytics /> : null}
      {onVercel ? <SpeedInsights /> : null}
      {plausible ? <script defer data-domain={plausible} src="https://plausible.io/js/script.tagged-events.js" /> : null}
    </>
  );
}
