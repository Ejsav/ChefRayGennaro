import type { Metadata, Viewport } from "next";
import "./globals.css";
import { serif, instrument } from "./fonts";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { JsonLd } from "@/components/seo/JsonLd";
import { bootScript } from "@/lib/boot";
import { Prelude } from "@/components/system/Prelude";
import { Transitions } from "@/components/system/Transitions";
import { Cursor } from "@/components/system/Cursor";
import { Telemetry } from "@/components/system/Telemetry";
import { MobileBar } from "@/components/system/MobileBar";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Chef ${site.name} — ${site.house}`,
    template: `%s — Chef ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: `Chef ${site.name}`,
    title: `Chef ${site.name} — Private tables, by arrangement`,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  // Before launch nothing is indexed (see lib/seo.ts).
  robots: site.prelaunch ? { index: false, follow: true } : { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#110c09",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${instrument.variable}`} data-prelaunch={site.prelaunch ? "" : undefined} suppressHydrationWarning>
      <head>
        {/* Capability tier, pointer type and prelude decided before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Prelude />
        <SmoothScroll />
        <RevealObserver />
        <Transitions />
        <Telemetry />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Cursor />
      </body>
    </html>
  );
}
