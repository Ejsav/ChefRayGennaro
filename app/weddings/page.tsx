import type { Metadata } from "next";
import { weddings as page } from "@/content/services";
import { ServiceLanding } from "@/components/sections/ServiceLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: page.path },
  openGraph: { title: page.seo.title, description: page.seo.description, url: page.path },
});

export default function WeddingsPage() {
  return <ServiceLanding page={page} track="weddings" />;
}
