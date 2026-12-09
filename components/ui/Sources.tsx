import { sources, type SourceId } from "@/content/research";
import { cn } from "@/lib/utils";

// A quiet line naming where a passage comes from, each source linked to its
// publisher where a public page exists (content/research.ts).
export function Sources({ ids, className }: { ids: SourceId[]; className?: string }) {
  if (!ids.length) return null;
  return (
    <p className={cn("text-[0.72rem] uppercase leading-relaxed tracking-[0.18em] text-fg-muted", className)}>
      <span className="mr-2">Source{ids.length > 1 ? "s" : ""}:</span>
      {ids.map((id, i) => {
        const s = sources[id];
        const url = "url" in s ? s.url : undefined;
        return (
          <span key={id}>
            {i ? <span aria-hidden> · </span> : null}
            {url ? <a href={url} rel="noopener" target="_blank" className="link-underline pb-0.5 hover:text-fg">{s.outlet}</a> : s.outlet}
          </span>
        );
      })}
    </p>
  );
}

/** An external link styled like the quiet call to action. */
export function OutLink({ href, children, className, track }: { href: string; children: React.ReactNode; className?: string; track?: string }) {
  return (
    <a href={href} rel="noopener" target="_blank" data-track={track} className={cn("group inline-flex items-center gap-3 text-[0.74rem] font-medium uppercase tracking-[0.26em] text-fg", className)}>
      <span className="link-underline pb-1">{children}</span>
      <span aria-hidden className="transition-transform duration-700 ease-out-expo group-hover:translate-x-1">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
