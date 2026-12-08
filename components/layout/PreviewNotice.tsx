import { reviewBuild, site } from "@/lib/site";

// Before launch, one quiet line above the navigation says what this is: a
// preview whose words and photographs are still awaiting Chef Ray's approval.
// It disappears, and its height with it, when site.prelaunch is false. A local
// review build (lib/site.ts) says instead that it shows unconfirmed material.
export function PreviewNotice() {
  if (!site.prelaunch) return null;
  return (
    <div className="border-b border-[rgba(190,156,104,0.2)] bg-[rgba(12,8,6,0.94)]">
      <div className="container-x flex h-[var(--notice-h)] items-center justify-center text-[0.62rem] uppercase tracking-[0.2em] text-[rgba(237,229,214,0.8)] sm:text-[0.64rem]">
        <p className="min-w-0 truncate">
          {reviewBuild ? (
            <>
              <span className="text-[rgb(var(--brass))]">Review build</span>
              <span className="sm:hidden"> · Not for publication</span>
              <span className="hidden sm:inline"> · Unconfirmed research and photographs · Not for publication</span>
            </>
          ) : (
            <>
              <span className="text-[rgb(var(--brass))]">Preview</span>
              <span className="sm:hidden"> · Awaiting approval</span>
              <span className="hidden sm:inline"> · Content awaiting {site.shortName}&rsquo;s approval</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
