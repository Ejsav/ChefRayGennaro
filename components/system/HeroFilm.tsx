"use client";
import { useEffect, useRef, useState } from "react";

// The silent hero loop. Mounted only on full-tier devices (lib/boot.ts) that
// are at least tablet-wide: phones, slow connections, Save-Data and reduced
// motion keep the poster, and never download the film at all. It pauses
// while the hero is off screen or the tab is hidden, and fades in only once
// it can actually play, so the poster never flashes to black. If the film
// fails to load, the poster simply stays.
export function HeroFilm({ webm, mp4, poster, position }: { webm?: string; mp4?: string; poster?: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.tier === "full" && matchMedia("(min-width: 768px)").matches) setEnabled(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!enabled || !v) return;
    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; sync(); });
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out-expo"
      style={{ opacity: ready ? 1 : 0, objectPosition: position }}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      disablePictureInPicture
      onPlaying={() => setReady(true)}
      onError={() => setEnabled(false)}
    >
      {webm ? <source src={webm} type="video/webm" /> : null}
      {mp4 ? <source src={mp4} type="video/mp4" /> : null}
    </video>
  );
}
