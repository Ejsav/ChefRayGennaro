import Image from "next/image";
import { cn } from "@/lib/utils";

// Ray's own mark: the Chef Ray's Gourmet logo he supplied, resized only and set
// on a plain white disc so its black lettering holds on dark grounds
// (scripts generate public/heritage-mark.png and app/icon.png from the original
// in media-work/originals/primary/08_Logo_Reference). Used sparingly, as a
// heritage stamp, never as a decorative pattern. The site's identity is the
// wordmark, set in the display serif.
export function HeritageMark({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <Image
      src="/heritage-mark.png"
      width={160}
      height={160}
      alt={decorative ? "" : "Chef Ray's Gourmet logo"}
      className={cn("h-14 w-14 rounded-full", className)}
    />
  );
}
