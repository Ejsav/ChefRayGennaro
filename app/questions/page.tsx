import type { Metadata } from "next";
import { faqGroups, questionsPage as page } from "@/content/faq";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { PageIntro } from "@/components/sections/PageIntro";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { Faq } from "@/components/ui/Faq";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { OpenFromHash } from "@/components/ui/OpenFromHash";

export const metadata: Metadata = pageMeta({
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/questions" },
  openGraph: { title: page.seo.title, description: page.seo.description, url: "/questions" },
});

const slug = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");

export default function QuestionsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FAQs", path: "/questions" }]} />
      {/* FAQ structured data only once Ray has confirmed the policies. */}
      {site.prelaunch ? null : <FaqJsonLd faqs={faqGroups.flatMap((g) => g.faqs)} path="/questions" />}
      <OpenFromHash />
      <PageIntro
        id="questions-title"
        eyebrow={page.eyebrow}
        lines={page.lines}
        lead={<p>{page.intro}</p>}
      >
        <nav aria-label="Topics" className="mt-14 border-t border-line pt-6 md:mt-20">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {faqGroups.map((g) => (
              <li key={g.title}>
                <a href={`#${slug(g.title)}`} className="link-underline inline-block py-1 font-display text-[1.15rem] text-fg/85 hover:text-fg">{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>
      {faqGroups.map((g, i) => (
        <section key={g.title} id={slug(g.title)} aria-labelledby={`faq-${i}`} className={`${i % 2 ? "tone-dark" : "tone-linen"} section scroll-mt-[var(--header-h)] py-[clamp(4rem,8vw,7rem)]`}>
          <div className="container-x grid gap-10 md:grid-cols-12">
            <h2 id={`faq-${i}`} className="text-h2 md:col-span-4">{g.title}</h2>
            <Faq faqs={g.faqs} className="md:col-span-7 md:col-start-6" />
          </div>
        </section>
      ))}
      <InquiryClose close={{ lines: page.close.lines, body: page.close.body, primary: { href: "/inquire", label: page.close.cta } }} track="cta:questions-close" />
    </>
  );
}
