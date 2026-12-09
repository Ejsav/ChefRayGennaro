import type { Metadata } from "next";
import { menus, menusPage } from "@/content/menus";
import { PageIntro } from "@/components/sections/PageIntro";
import { MenuCard } from "@/components/sections/MenuCard";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { NamedDishes } from "@/components/sections/NamedDishes";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

const page = menusPage;

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/menus" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/menus" },
});

export default function MenusPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Menus", path: "/menus" }]} />
      <PageIntro id="menus-title" eyebrow={page.eyebrow} lines={page.lines} lead={<p>{page.intro}</p>} />
      <section aria-labelledby="menus-list" className="tone-walnut grain section relative">
        <div className="container-x relative">
          <h2 id="menus-list" className="text-eyebrow mb-10">{page.selector}</h2>
          <MenuCard menus={menus} />
        </div>
      </section>
      <NamedDishes />
      <HowItWorks faqs={["sample-menus", "dietary", "cost"]} track="cta:menus-how" />
      <InquiryClose close={{ lines: page.close.lines, body: page.close.body, primary: { href: "/inquire", label: page.close.cta } }} track="cta:menus-close" />
    </>
  );
}
