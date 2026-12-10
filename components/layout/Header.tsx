"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, primaryAction, secondaryNav, site } from "@/lib/site";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import { Ambience } from "@/components/system/Ambience";
import { PreviewNotice } from "@/components/layout/PreviewNotice";

// The header behaves like good front-of-house staff: present when you need
// it, gone when you are reading. Transparent over the hero, a smoked-glass
// bar once you move, hidden while scrolling down, back on the first scroll up.
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  // Pages that open on paper (linen) need the smoked bar from the start, or
  // ivory navigation would sit on an ivory page.
  const paper = ["/terms", "/privacy"].includes(pathname);
  const solid = scrolled || paper;
  const action = { ...primaryAction, track: "cta:header" };
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Menu open: freeze page scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    const toggle = toggleRef.current;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !focusables?.length) return;
      const first = focusables[0]!;
      const lastEl = focusables[focusables.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        id="site-header"
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-700 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          solid && !open
            ? cn("border-b border-[rgba(237,229,214,0.08)]", paper ? "bg-[rgb(17,12,9)]" : "bg-[rgba(17,12,9,0.72)] backdrop-blur-xl")
            : "border-b border-transparent",
        )}
      >
        <PreviewNotice />
        <div className="container-x flex h-[var(--nav-h)] items-center justify-between gap-8 text-[rgb(var(--ivory))]">
          <Link href="/" aria-label="Chef Ray Gennaro, home" className="flex items-center">
            <span aria-hidden className="whitespace-nowrap font-display text-[1.2rem] tracking-[0.02em] transition-opacity duration-500 hover:opacity-80 sm:text-[1.3rem]">
              {site.publicName}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex 2xl:gap-8">
            {/* The wordmark is the way home on desktop; the phone menu keeps "Home". */}
            {nav.filter((i) => i.href !== "/inquire").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={cn(
                  "link-underline whitespace-nowrap pb-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-opacity duration-500 2xl:tracking-[0.28em]",
                  isCurrent(item.href) ? "opacity-100" : "opacity-70 hover:opacity-100",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Ambience className="-mr-2" />
            <Link
              href={action.href}
              data-magnetic="0.18"
              data-track={action.track}
              className="whitespace-nowrap border border-[rgba(190,156,104,0.6)] px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] 2xl:tracking-[0.28em] transition-colors duration-700 ease-out-expo hover:border-[rgb(var(--brass))] hover:bg-[rgb(var(--brass))] hover:text-[rgb(var(--ink))]"
            >
              {action.label}
            </Link>
          </nav>

          <div className="flex items-center gap-2 xl:hidden">
          <Ambience />
          <button
            ref={toggleRef}
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-700 ease-out-expo", open ? "rotate-45" : "-translate-y-[4px]")} />
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-700 ease-out-expo", open ? "-rotate-45" : "translate-y-[4px]")} />
          </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — a full-bleed curtain, not a drawer. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className={cn(
          "tone-dark grain fixed inset-0 z-40 flex-col justify-between overflow-hidden pt-[var(--header-h)] xl:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <nav aria-label="Mobile" className="container-x mt-12 flex flex-col gap-2">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="font-display text-[2.05rem] leading-[1.18] text-fg sm:text-[2.75rem]"
              style={{ animation: `menu-in 1s ${120 + i * 70}ms var(--ease-out-expo) both` }}
            >
              {item.label}
            </Link>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.72rem] uppercase tracking-[0.22em] text-fg/80">
            {secondaryNav.map((item) => (
              <li key={item.href}><Link href={item.href} className="link-underline inline-block py-1">{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="container-x pb-10 text-eyebrow">{site.announcement}</div>
        <style>{`@keyframes menu-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`}</style>
      </div>
    </>
  );
}
