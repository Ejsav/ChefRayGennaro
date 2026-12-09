import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Chapters } from "@/components/sections/Chapters";
import { PressRecord } from "@/components/sections/Record";
import { Timeline } from "@/components/sections/Timeline";
import { Cta } from "@/components/ui/Cta";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { chefPage } from "@/content/chef";
import { sharedClose } from "@/content/home";
import { pageMeta } from "@/lib/seo";

const page = chefPage;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/chef" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/chef" },
});

export default function ChefPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Meet the Chef", path: "/chef" }]} />
      <PageIntro id="chef-page-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.deck}</p>}>
        <div className="mt-12 md:mt-14 md:grid md:grid-cols-12">
          <div className="md:col-span-6 md:col-start-7">
            <Cta href="/inquire" track="cta:chef-intro">{page.cta}</Cta>
          </div>
        </div>
      </PageIntro>
      <Chapters />
      <Timeline />
      <PressRecord />
      <InquiryClose close={{ ...sharedClose, primary: { href: "/inquire", label: page.cta } }} track="cta:chef-close" />
    </>
  );
}
