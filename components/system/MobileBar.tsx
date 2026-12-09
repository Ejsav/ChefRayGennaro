"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { primaryAction } from "@/lib/site";

// Phones get the next step where the thumb already is. It arrives once the
// opening has been seen, rests in the safe area above the home indicator, and
// steps away near the closing sections and wherever a form is on screen.
export function MobileBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const suppressed = ["/inquire", "/invite", "/terms", "/privacy"].some((p) => pathname.startsWith(p));
  // On the home page the form is on the page itself: the bar leads there and
  // steps away while the form is on screen, so it never covers a field or the
  // submit button.
  const home = pathname === "/";
  const href = home ? "#request-a-quote" : primaryAction.href;

  useEffect(() => {
    const form = home ? document.getElementById("request-a-quote") : null;
    const onScroll = () => {
      const nearEnd = scrollY + innerHeight > document.documentElement.scrollHeight - innerHeight * 1.6;
      const r = form?.getBoundingClientRect();
      const formInView = !!r && r.top < innerHeight && r.bottom > 0;
      setShow(scrollY > innerHeight * 0.7 && !nearEnd && !formInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, home]);

  if (suppressed) return null;
  const tab = show ? 0 : -1;
  return (
    <div
      id="mobile-bar"
      aria-hidden={!show}
      className={cn(
        "safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 transition-[transform,opacity] duration-700 ease-out-expo md:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-[140%] opacity-0",
      )}
    >
      <div className="pointer-events-auto flex h-14 w-full max-w-md items-stretch border border-[rgb(var(--brass)/0.55)] bg-[rgba(17,12,9,0.86)] text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[rgb(var(--ivory))] backdrop-blur-xl">
        <Link href={href} tabIndex={tab} data-track="cta:mobile-bar" className="flex min-w-0 flex-1 items-center justify-between gap-3 px-5 transition-transform active:scale-[0.98]">
          <span>{primaryAction.label}</span>
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 10" className="h-2.5 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1"><path d="M0 5h22.5M18.5 1l4 4-4 4" /></svg>
  );
}
