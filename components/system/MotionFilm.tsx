"use client";
import { useEffect, useRef, useState } from "react";

// A silent, looping vertical film with a visible pause control (WCAG 2.2.2).
// Plays only while on screen; reduced motion, Save-Data and the lite tier
// keep the poster and never download the film.
export function MotionFilm({ webm, mp4, poster, position, label }: { webm?: string; mp4?: string; poster?: string; position?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && document.documentElement.dataset.tier !== "lite") setEnabled(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!enabled || !v) return;
    let onScreen = false;
    const sync = () => {
      if (onScreen && !document.hidden && !paused) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; sync(); }, { threshold: 0.25 });
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [enabled, paused]);

  if (!enabled) return null;
  return (
    <>
      <video
        ref={ref}
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out-expo"
        style={{ opacity: ready ? 1 : 0, objectPosition: position }}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        onPlaying={() => setReady(true)}
        onError={() => setEnabled(false)}
      >
        {webm ? <source src={webm} type="video/webm" /> : null}
        {mp4 ? <source src={mp4} type="video/mp4" /> : null}
      </video>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? `Play: ${label}` : `Pause: ${label}`}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-[rgba(237,229,214,0.35)] bg-[rgba(10,7,5,0.45)] text-[rgba(237,229,214,0.9)] backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
      >
        {paused ? (
          <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor"><path d="M2.5 1.5v9l8-4.5z" /></svg>
        ) : (
          <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" /></svg>
        )}
      </button>
    </>
  );
}
