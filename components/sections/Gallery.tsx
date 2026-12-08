"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { deliveredCollections, packRows, type ReadyShot } from "@/content/gallery";
import { getLenis } from "@/lib/lenis";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { reviewBuild } from "@/lib/site";

// The portfolio and its lightbox.
//  - Each collection has a heading, one honest line about where its
//    photographs come from, and its frames.
//  - Desktop: justified rows. Every frame in a row shares one height and keeps
//    its own shape, so no photograph is ever cropped to fit the grid.
//  - Phone: the same frames, in order, as a two-column contact sheet.
//  - Any frame opens one lightbox that steps through every collection: a modal
//    dialog with arrow keys, Home/End, Escape, swipe, a counter, the caption,
//    and focus returned to the frame it came from.
type Ready = ReadyShot;

const TARGET = 2.4;
const pad = (n: number) => String(n).padStart(2, "0");

/** `eager`: how many leading frames load immediately (those above the fold). */
export function Portfolio({ note, eager = 0 }: { note?: React.ReactNode; eager?: number }) {
  const groups = deliveredCollections();
  const shots = groups.flatMap((g) => g.shots);
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  let i = -1;
  return (
    <>
      <div className="grid gap-20 md:gap-28">
        {groups.map((g, gi) => {
          const rows = packRows(g.shots, TARGET);
          const headingId = `collection-${g.id}`;
          return (
            <section key={g.id} aria-labelledby={headingId}>
              <header className="mb-8 grid gap-3 md:mb-10 md:grid-cols-12 md:items-end md:gap-8">
                <p aria-hidden className="text-eyebrow md:col-span-2">{pad(gi + 1)}</p>
                <h2 id={headingId} className="font-display text-[1.7rem] leading-tight md:col-span-5 md:text-[2.2rem]">{g.title}</h2>
                <p className="max-w-md text-sm text-fg-muted md:col-span-5 md:justify-self-end">{g.note}</p>
              </header>
              {/* Phones: a two-column contact sheet. Masonry columns fill top to
                  bottom; a set of one subject reads across instead, in a grid. */}
              <div className={cn(g.sequence ? "grid grid-cols-2 items-start gap-x-3 sm:gap-x-4 md:block" : "columns-2 gap-3 sm:gap-4 md:columns-auto", "md:space-y-6")} style={g.maxWidth ? { maxWidth: g.maxWidth } : undefined}>
                {rows.map((row, r) => {
                  return (
                    <div key={r} className="contents md:flex md:gap-6">
                      <div className="contents md:flex md:w-full md:gap-6">
                        {row.map((s, k) => {
                          i += 1;
                          const at = i;
                          return (
                            <figure
                              key={s.slot}
                              // Frames above the fold paint at once; the rest fade in as they arrive.
                              data-reveal={at < eager ? undefined : "fade"}
                              data-cursor-label="View"
                              className="group/plate relative mb-3 break-inside-avoid overflow-hidden bg-bg-elevated sm:mb-4 md:mb-0"
                              style={{ flex: `${s.ratio} 1 0%`, aspectRatio: `${s.ratio}`, "--reveal-delay": `${(k % 4) * 80}ms` } as React.CSSProperties}
                            >
                              <Image
                                src={s.src}
                                alt={s.alt}
                                fill
                                sizes="(min-width: 768px) 40vw, 50vw"
                                priority={at < eager}
                                className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover/plate:scale-[1.03]"
                              />
                              <div aria-hidden className="pointer-events-none absolute inset-2 border border-[rgba(237,229,214,0.12)] md:inset-3" />
                              {reviewBuild && s.pending ? <span className="absolute left-2 top-2 z-10 bg-[rgba(12,8,6,0.85)] px-2 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--brass))] md:left-3 md:top-3">Pending approval</span> : null}
                              <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-[linear-gradient(0deg,rgba(10,7,5,0.6),transparent)] sm:block", g.sequence ? "block" : "hidden")} />
                              <figcaption className={cn("pointer-events-none absolute bottom-4 left-4 right-4 text-[0.64rem] uppercase tracking-[0.24em] text-[rgba(237,229,214,0.92)] sm:block md:bottom-6 md:left-6", g.sequence ? "block bottom-3 left-3" : "hidden")}>
                                {s.label}
                              </figcaption>
                              <button
                                type="button"
                                onClick={(e) => { trigger.current = e.currentTarget; setOpen(at); track("gallery_open", { slot: s.slot }); }}
                                className="absolute inset-0 focus-visible:outline-offset-[-6px]"
                              >
                                <span className="sr-only">Enlarge photograph {at + 1} of {shots.length}: {s.label}</span>
                              </button>
                            </figure>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
      {note ? <div className="mt-16 md:max-w-md">{note}</div> : null}
      <Lightbox shots={shots} index={open} onIndex={setOpen} onClosed={() => trigger.current?.focus()} />
    </>
  );
}

function Lightbox({ shots, index, onIndex, onClosed }: { shots: Ready[]; index: number | null; onIndex: (i: number | null) => void; onClosed: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const total = shots.length;

  const go = useCallback((to: number, how: string) => {
    if (index === null) return;
    const next = (to + total) % total;
    onIndex(next);
    track("gallery_nav", { how, slot: shots[next]!.slot });
  }, [index, total, onIndex, shots]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, [index]);

  const onClose = () => {
    getLenis()?.start();
    document.documentElement.style.overflow = "";
    onIndex(null);
    onClosed();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (index === null) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1, "key"); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1, "key"); }
    else if (e.key === "Home") { e.preventDefault(); go(0, "key"); }
    else if (e.key === "End") { e.preventDefault(); go(total - 1, "key"); }
  };

  const current = index === null ? null : shots[index]!;
  // The frame and its neighbours are mounted, so stepping through is instant.
  const near = index === null ? [] : [index - 1, index, index + 1].map((n) => (n + total) % total);

  return (
    <dialog
      ref={ref}
      aria-label="Gallery"
      onClose={onClose}
      onKeyDown={onKey}
      className="lightbox m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-[rgb(10_7_5/0.97)] p-0 text-[rgb(var(--ivory))] backdrop:bg-black/70"
    >
      {current ? (
        <div className="tone-dark flex h-full flex-col bg-transparent">
          <div className="container-x flex h-16 shrink-0 items-center justify-between text-[0.66rem] uppercase tracking-[0.26em] text-fg-muted">
            <button type="button" onClick={() => ref.current?.close()} className="-ml-3 inline-flex h-11 items-center gap-3 px-3 hover:text-fg">
              <span aria-hidden className="relative block h-3 w-3">
                <span className="absolute left-0 top-1/2 h-px w-3 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-3 -rotate-45 bg-current" />
              </span>
              Close
            </button>
            <span aria-hidden><span className="text-fg">{pad(index! + 1)}</span> / {pad(total)}</span>
          </div>

          <div
            className="relative min-h-0 flex-1"
            onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
            onPointerDown={(e) => { if (e.pointerType !== "mouse") swipe.current = e.clientX; }}
            onPointerUp={(e) => {
              if (swipe.current === null) return;
              const dx = e.clientX - swipe.current;
              swipe.current = null;
              if (Math.abs(dx) > 48) go(index! + (dx < 0 ? 1 : -1), "swipe");
            }}
          >
            {near.map((n) => {
              const s = shots[n]!;
              const on = n === index;
              return (
                <div key={s.slot} aria-hidden={!on} className={cn("pointer-events-none absolute inset-x-4 inset-y-2 flex items-center justify-center transition-opacity duration-500 md:inset-x-24", on ? "opacity-100" : "opacity-0")}>
                  {/* Never larger than the photograph's own pixels: small, screenshot-sized frames stay crisp. */}
                  <div className="relative h-full w-full" style={s.width && s.height ? { maxWidth: s.width, maxHeight: s.height } : undefined}>
                    <Image src={s.src} alt={on ? s.alt : ""} fill loading="eager" sizes={s.width ? `(min-width: 768px) min(80vw, ${s.width}px), min(100vw, ${s.width}px)` : "(min-width: 768px) 80vw, 100vw"} className="object-contain" />
                  </div>
                </div>
              );
            })}
            <button type="button" onClick={() => go(index! - 1, "button")} className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-fg-muted transition-colors hover:text-fg md:flex" aria-label="Previous photograph">
              <Chevron className="rotate-180" />
            </button>
            <button type="button" onClick={() => go(index! + 1, "button")} className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-fg-muted transition-colors hover:text-fg md:flex" aria-label="Next photograph">
              <Chevron />
            </button>
          </div>

          <div className="container-x flex shrink-0 items-end justify-between gap-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
            <div aria-live="polite" aria-atomic="true" className="min-w-0">
              <p className="sr-only">Photograph {index! + 1} of {total}.</p>
              <p className="text-eyebrow">{current.collection} · {current.label}</p>
              <p className="mt-2 max-w-2xl font-display text-[1.15rem] italic leading-snug text-fg/90 md:text-[1.3rem]">{current.caption}</p>
            </div>
            <div className="flex shrink-0 md:hidden">
              <button type="button" onClick={() => go(index! - 1, "button")} className="flex h-11 w-11 items-center justify-center text-fg-muted" aria-label="Previous photograph"><Chevron className="rotate-180" /></button>
              <button type="button" onClick={() => go(index! + 1, "button")} className="flex h-11 w-11 items-center justify-center text-fg-muted" aria-label="Next photograph"><Chevron /></button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 24" className={cn("h-6 w-3", className)} fill="none" stroke="currentColor" strokeWidth="1"><path d="M1 1l10 11L1 23" /></svg>
  );
}
