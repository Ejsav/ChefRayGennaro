import { getImageProps } from "next/image";
import { preload } from "react-dom";
import type { ResolvedImage } from "@/lib/media";
import { cn } from "@/lib/utils";

// The hero portrait: the first thing anyone sees, so it must say who Ray is
// on any screen. Art-directed, never auto-cropped: phones (below 768px) get
// their own composition (the slot's `mobile` asset) when there is one.
//
// Three treatments, set per asset in content/media.ts:
//   photo   full-bleed behind the name, positioned by its focal point, with
//           scrims that keep the name legible (dark left on desktop, dark
//           foot on phones).
//   cutout  a transparent figure standing to the right of the name (above it
//           on phones), shown as delivered, with the hero's candle light
//           behind it.
//   panel   a photograph shot on a dark ground, in the same place as a
//           cutout, its frame edges (never the subject) feathered into the
//           page so the frame disappears. Pixels are shown as photographed:
//           no filter.
//
// It is the page's LCP element: each breakpoint's source is preloaded in
// <head> at high priority, limited by media query, so the browser fetches
// only the composition it will show.
const BREAK = "(min-width: 768px)";
const PHONE = "(max-width: 767.98px)";

type Props = { image: ResolvedImage; mobile?: ResolvedImage };

export function HeroPortrait({ image, mobile }: Props) {
  const cutout = image.treatment === "cutout";
  const panel = image.treatment === "panel";
  const beside = cutout || panel;
  const sizes = beside ? "(min-width: 1024px) 40vw, (min-width: 768px) 46vw, 100vw" : "100vw";
  const phoneSizes = "100vw";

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
            ? // As delivered and whole: no filter, no mask, nothing of him faded.
              "object-contain object-bottom"
            : "object-cover [object-position:var(--pos-sm)] md:[object-position:var(--pos)]",
          // Feather only the frame's edges, never the subject: phones (edge to
          // edge, a head-and-chest crop) fade the top lightly and the foot
          // deeply, so the name below sits on dark; wider screens show the
          // whole frame, so the foot fades only a little (the plate he holds
          // stays in view) and the sides dissolve into the page.
          panel &&
            "[mask-composite:intersect] [-webkit-mask-composite:source-in] [mask-image:linear-gradient(to_bottom,transparent,black_6%),linear-gradient(to_top,transparent,black_26%)] md:[mask-image:linear-gradient(to_bottom,transparent,black_5%),linear-gradient(to_top,transparent,black_9%),linear-gradient(to_right,transparent,black_16%),linear-gradient(to_left,transparent,black_10%)]",
        )}
      />
    </picture>
  );
}
