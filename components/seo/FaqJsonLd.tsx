import { pageUrl } from "@/lib/structured-data";

// FAQPage structured data: states the page's questions and answers explicitly.
// Google no longer shows FAQ rich results for sites like this one; the markup
// remains valid schema.org and does no harm (docs/discovery/PLATFORMS.md).
// When a question has an anchor on the page, its url points at that answer,
// so an engine that cites one answer can link straight to it.
export function FaqJsonLd({ faqs, path }: { faqs: { id?: string; q: string; a: string }[]; path?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      ...(f.id && path ? { url: `${pageUrl(path)}#${f.id}` } : {}),
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
