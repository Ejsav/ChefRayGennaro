"use client";
import { useId, useState } from "react";
import { menusPage, type Menu } from "@/content/menus";
import { Monogram } from "@/components/ui/Monogram";
import { Plate } from "@/components/ui/Plate";
import { Cta } from "@/components/ui/Cta";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// The menu as an object: a printed card on heavy paper, the way it sits at
// each guest's place. Tabs switch between sample menus; the card re-sets
// itself line by line, and a photograph from Ray's kitchen sits beside it.
// The deck's disclaimer is permanent and sits directly beneath the card.
export function MenuCard({ menus }: { menus: Menu[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const menu = menus[active]!;

  const select = (i: number) => {
    setActive(i);
    track("menu_view", { menu: menus[i]!.slug });
  };

  // Arrow keys move between tabs (both axes, since the rail is horizontal on
  // phones and vertical on desktop); Home and End jump to the ends.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number;
    if (e.key in step) next = (i + step[e.key]! + menus.length) % menus.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = menus.length - 1;
    else return;
    e.preventDefault();
    select(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className={"grid gap-10 lg:grid-cols-12 lg:gap-12"}>
      {/* min-w-0: lets the phone tab rail scroll inside its column instead of
          widening the grid (and the page) to fit every tab. */}
      <div className={"min-w-0 lg:col-span-4"}>
        <div role="tablist" aria-label={menusPage.selector} className="-mx-[var(--gutter)] flex snap-x scroll-px-[var(--gutter)] gap-x-6 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-y-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {menus.map((m, i) => (
            <button
              key={m.slug}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              onFocus={(e) => e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })}
              className={cn(
                "group shrink-0 snap-start border-b py-3 text-left transition-colors duration-500 lg:border-b-0 lg:border-l lg:py-4 lg:pl-6",
                i === active ? "border-accent text-fg" : "border-transparent text-fg/55 hover:text-fg/85",
              )}
            >
              <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-fg-muted">{m.setting}</span>
              <span className={cn("mt-1 block whitespace-nowrap font-display text-[1.35rem] leading-tight lg:whitespace-normal lg:text-[1.6rem]", i === active && "italic")}>{m.title}</span>
            </button>
          ))}
        </div>
          <div className="mt-8 lg:mt-10 lg:max-w-[22rem]">
            <div key={menu.slug} className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
              <Plate
                tone={menu.photo.tone}
                slot={menu.photo.slot}
                alt={menu.photo.alt}
                label={menu.photo.label}
                ratio="aspect-[16/11] lg:aspect-[4/5]"
                reveal={false}
                sizes="(min-width: 1024px) 22rem, 100vw"
              />
            </div>
          </div>
      </div>

      {/* The card */}
      <div className={"min-w-0 lg:col-span-8"}>
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active}`}
          className="menu-paper relative mx-auto max-w-[34rem] px-7 py-12 text-center sm:px-14 sm:py-16"
        >
          <div key={menu.slug} className="menu-set">
            <Monogram className="mx-auto h-11 w-11 text-[rgb(var(--brass-deep))]" title="" />
            <p className="mt-6 text-[0.6rem] uppercase tracking-[0.34em] text-[rgb(98_84_70)]">{menu.setting} · Sample</p>
            <h3 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.3rem)] leading-tight text-[rgb(var(--ink))]">{menu.title}</h3>
            <p className="mx-auto mt-4 max-w-sm font-display text-[1.02rem] italic leading-relaxed text-[rgb(74_62_50)]">{menu.intro}</p>
            <span aria-hidden className="mx-auto mt-8 block h-px w-12 bg-[rgb(var(--brass-deep)/0.6)]" />
            <ol className="mt-8 space-y-7">
              {menu.courses.map((c, i) => (
                <li key={c.label + c.dish} style={{ "--i": i } as React.CSSProperties} className="menu-line">
                  <p className="text-[0.58rem] uppercase tracking-[0.32em] text-[rgb(var(--brass-deep))]">{c.label}</p>
                  <p className="mt-1.5 font-display text-[1.18rem] leading-snug text-[rgb(var(--ink))]">{c.dish}</p>
                </li>
              ))}
            </ol>
            <span aria-hidden className="mx-auto mt-10 block h-px w-12 bg-[rgb(var(--brass-deep)/0.6)]" />
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-[34rem] text-center text-sm leading-relaxed text-fg-muted">{menusPage.disclaimer}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <Cta href={`/inquire?menu=${menu.slug}`} track="cta:menu-begin">{menusPage.cta}</Cta>
        </div>
      </div>
    </div>
  );
}
