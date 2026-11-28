import { getImageProps } from "next/image";
import { preload } from "react-dom";
import type { ResolvedImage } from "@/lib/media";
import { cn } from "@/lib/utils";

// The hero portrait: the first thing anyone sees, so it must say who Ray is
// on any screen. Art-directed, never auto-cropped: phones (below 768px) get
// their own composition (the slot's `mobile` asset) when there is one.
//
// Two treatments, set per asset in content/media.ts:
//   photo   full-bleed behind the name, positioned by its focal point, with
//           scrims that keep the name legible (dark left on desktop, dark
//           foot on phones).
//   cutout  a transparent figure standing to the right of the name (above it
//           on phones), lit by the hero's own candle light.
//
// It is the page's LCP element: each breakpoint's source is preloaded in
// <head> at high priority, limited by media query, so the browser fetches
// only the composition it will show.
const BREAK = "(min-width: 768px)";
const PHONE = "(max-width: 767.98px)";

type Props = { image: ResolvedImage; mobile?: ResolvedImage };

export function HeroPortrait({ image, mobile }: Props) {
  const cutout = image.treatment === "cutout";
  const sizes = cutout ? "(min-width: 1024px) 36vw, (min-width: 768px) 42vw, 70vw" : "100vw";
  const phoneSizes = cutout ? "70vw" : "100vw";

  const desktop = getImageProps({ src: image.src, alt: image.alt, fill: true, sizes, priority: true, quality: 82 }).props;
  const phone = mobile ? getImageProps({ src: mobile.src, alt: mobile.alt, fill: true, sizes: phoneSizes, priority: true, quality: 80 }).props : null;
  const { srcSet: desktopSet, ...img } = desktop;

  const position = { "--pos": image.position, "--pos-sm": (mobile ?? image).position } as React.CSSProperties;

  // Preloads go into <head>, each limited to the breakpoint that uses it.
  preload(img.src, { as: "image", imageSrcSet: desktopSet, imageSizes: sizes, media: phone ? BREAK : undefined, fetchPriority: "high" });
  if (phone) preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: phoneSizes, media: PHONE, fetchPriority: "high" });

  return (
    <picture>
      {phone ? <source media={PHONE} srcSet={phone.srcSet} sizes={phoneSizes} /> : null}
      <source media={phone ? BREAK : undefined} srcSet={desktopSet} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- props (including alt) come from getImageProps */}
      <img
        {...img}
        style={{ ...img.style, ...position }}
        className={cn(
          cutout
            ? "object-contain object-bottom [filter:brightness(0.86)_contrast(1.05)_saturate(0.94)] [mask-image:linear-gradient(to_top,transparent_0%,black_28%)]"
            : "object-cover [object-position:var(--pos-sm)] md:[object-position:var(--pos)]",
        )}
      />
    </picture>
  );
}
