import Image from "next/image";
import { slotImage } from "@/lib/media";
import { cn } from "@/lib/utils";

// A photograph shown whole, at its own proportions: no crop, no parallax, so
// a photographer's notice in the corner and the lettering on a print stay in
// frame. The caption sits beneath it, never on it. Renders nothing while the
// slot has no publishable asset.
export function Shot({
  slot,
  sizes,
  className,
  caption,
  note,
  priority,
  reveal = true,
}: {
  slot: string;
  sizes: string;
  className?: string;
  /** a short label, e.g. the course */
  caption?: string;
  /** a second, quieter line */
  note?: string;
  priority?: boolean;
  reveal?: boolean;
}) {
  const s = slotImage(slot);
  if (!s) return null;
  const { image } = s;
  return (
    <figure className={cn("min-w-0", className)} data-reveal={reveal ? "fade" : undefined}>
      <div className="overflow-hidden bg-bg-elevated">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 1600}
          height={image.height ?? 2400}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      </div>
      {caption || note ? (
        <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {caption ? <span className="font-display text-[1.05rem] italic leading-tight text-accent">{caption}</span> : null}
          {note ? <span className="text-[0.66rem] uppercase tracking-[0.2em] text-fg-muted">{note}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A two-line section title: the second line set in italic brass. */
export function Title({ id, lines, className }: { id: string; lines: readonly [string, string]; className?: string }) {
  return (
    <h2 id={id} className={cn("text-h1", className)} data-reveal-group>
      <span className="line-mask"><span>{lines[0]}</span></span>{" "}
      <span className="line-mask" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}>
        <span className="italic text-accent">{lines[1]}</span>
      </span>
    </h2>
  );
}
