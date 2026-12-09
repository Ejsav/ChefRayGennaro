import Link from "next/link";
import { builder, footerNav, site } from "@/lib/site";
import { HeritageMark } from "@/components/ui/HeritageMark";

// Copy deck, global: the footer introduction, three short columns and the
// small print. The full name is set large underneath, cropped by the page.
export function Footer() {
  const year = new Date().getFullYear();
  const link = "link-underline inline-block py-1 text-fg/85 hover:text-fg";
  return (
    <footer className="tone-dark relative overflow-hidden border-t border-line">
      <div className="container-x pb-10 pt-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <HeritageMark className="h-14 w-14" />
            <p className="mt-8 max-w-sm font-display text-[1.5rem] italic leading-snug text-fg/90">
              Private dining, celebrations and cooking classes in Connecticut, rooted in New Haven&apos;s Italian-American kitchens.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <nav aria-label="Explore">
              <p className="text-eyebrow">Explore</p>
              <ul className="mt-5 space-y-1">
                {footerNav.explore.map((item) => (
                  <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Chef Ray">
              <p className="text-eyebrow">Chef Ray</p>
              <ul className="mt-5 space-y-1">
                {footerNav.ray.map((item) => (
                  <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Get in touch">
              <p className="text-eyebrow">Get in touch</p>
              <ul className="mt-5 space-y-1">
                {footerNav.begin.map((item) => (
                  <li key={item.label}><Link href={item.href} className={link}>{item.label}</Link></li>
                ))}
                {site.email ? (
                  <li><a href={`mailto:${site.email}`} data-track="contact:email" className={`${link} break-all`}>{site.email}</a></li>
                ) : null}
                {site.social.instagram ? (
                  <li><a href={`https://www.instagram.com/${site.social.instagram}/`} className={link} rel="me noopener" target="_blank" data-track="contact:instagram">Instagram @{site.social.instagram}</a></li>
                ) : null}
              </ul>
              <p className="text-eyebrow mt-10">Based in</p>
              <p className="mt-4 text-fg/85">Connecticut, with roots in New Haven.<br />Events elsewhere considered individually.</p>
            </nav>
          </div>
        </div>
      </div>

      {/* The name, set at architectural scale and cropped by the page edge. */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        {/* Rendered via ::before so the decorative word is not text content. */}
        <p className="translate-y-[18%] whitespace-nowrap text-center font-display text-[17vw] leading-[0.8] tracking-[-0.03em] text-fg/[0.07] before:content-[var(--footer-name)]" style={{ "--footer-name": `"${site.name}"` } as React.CSSProperties} />
      </div>

      <div className="container-x relative flex flex-col gap-3 border-t border-line py-7 text-[0.7rem] uppercase tracking-[0.22em] text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} {site.publicName}. All rights reserved.</span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link href="/privacy" className="link-underline inline-block py-1 hover:text-fg">Privacy</Link>
          <Link href="/terms" className="link-underline inline-block py-1 hover:text-fg">Terms</Link>
          <a href={builder.url} className="link-underline inline-block py-1 hover:text-fg" rel="noopener">Site by {builder.name}</a>
        </span>
      </div>
    </footer>
  );
}
