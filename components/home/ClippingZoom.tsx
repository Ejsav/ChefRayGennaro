"use client";

import Image from "next/image";
import { useRef } from "react";

// The Courant clipping, whole. Selecting it opens the same scan in a modal
// dialog at no more than its own 731 px width (never upscaled); Escape, the
// close button or a click outside the page closes it.
export function ClippingZoom({ src, alt, width, height, label }: { src: string; alt: string; width: number; height: number; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => dialog.current?.showModal();
  const close = () => dialog.current?.close();
  return (
    <>
      <button type="button" onClick={open} className="group block w-full cursor-zoom-in text-left" aria-haspopup="dialog" data-track="ui:courant-zoom">
        <span className="block bg-[#f7f2e7] p-[clamp(0.5rem,1.4vw,0.9rem)] shadow-[0_1px_0_rgba(22,16,12,0.08),0_30px_60px_-30px_rgba(22,16,12,0.45)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1">
          <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 34vw, (min-width: 768px) 44vw, 92vw" className="block h-auto w-full" />
        </span>
        <span className="mt-4 inline-flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.22em] text-fg-muted transition-colors group-hover:text-fg">
          <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="7" cy="7" r="5" /><path d="M11 11l4 4M7 4.5v5M4.5 7h5" /></svg>
          <span>{label}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="m-auto max-h-[94svh] w-[min(731px,94vw)] overflow-auto bg-[#f7f2e7] p-0 text-[rgb(var(--ink))] backdrop:bg-[rgba(10,7,5,0.82)] backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-[#f7f2e7]/95 px-3 py-2">
          <button type="button" onClick={close} className="inline-flex h-11 items-center gap-2 px-3 text-[0.7rem] uppercase tracking-[0.22em]" autoFocus>
            Close <span aria-hidden className="text-base leading-none">×</span>
          </button>
        </div>
        <Image src={src} alt={alt} width={width} height={height} sizes="731px" quality={90} className="block h-auto w-full" />
      </dialog>
    </>
  );
}
