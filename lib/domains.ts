// Every hostname this site answers on, in one place. Edge-safe: no imports.
//
// The canonical origin used in pages (canonical tags, sitemap, structured data,
// email links) is `site.url` in lib/site.ts: NEXT_PUBLIC_SITE_URL when set,
// otherwise the Vercel project's own production address. This file covers the
// other side: hosts that must NOT serve the site themselves.
//
// Adding a custom domain: docs/OPERATIONS.md → "Domains".

/** The official production address (Vercel project `chef-ray-gennaro`; the apex redirects to it). */
export const OFFICIAL_ORIGIN = "https://www.chefraygennaro.com";

/**
 * Retired addresses that deploy from this same repository. They answer every
 * page with a permanent (308) redirect to the official address, path and query
 * kept, and pass inquiries through to the official project server-side, so a
 * tab left open on an old address still delivers (a redirected cross-origin
 * POST would not). Extra hosts: LEGACY_HOSTS, comma-separated.
 */
export const LEGACY_HOSTS = new Set(
  ["chef-ray-gennaro-mixr.vercel.app", ...(process.env.LEGACY_HOSTS ?? "").split(",")]
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean),
);

/**
 * Other addresses of this same production deployment. Vercel serves every
 * production deployment on the project's own vercel.app host as well, which
 * would make each page reachable at two addresses. Pages there answer with a
 * permanent redirect to the official address; /api stays reachable on them
 * (the legacy inquiry proxy and Vercel Cron call it). Extras: DUPLICATE_HOSTS.
 */
export const DUPLICATE_HOSTS = new Set(
  ["chef-ray-gennaro.vercel.app", ...(process.env.DUPLICATE_HOSTS ?? "").split(",")]
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean),
);

const origin = (v: string | undefined) => (v || OFFICIAL_ORIGIN).replace(/\/$/, "");
/** Where legacy hosts send visitors. The overrides exist only for the test suite. */
export const legacyTarget = () => origin(process.env.LEGACY_REDIRECT_ORIGIN);
/** Where legacy hosts pass inquiries (server-side). */
export const legacyApiTarget = () => origin(process.env.LEGACY_API_ORIGIN || process.env.LEGACY_REDIRECT_ORIGIN);

const bare = (host: string | null) => (host?.split(":")[0] ?? "").toLowerCase();
export const isLegacyHost = (host: string | null) => !!host && LEGACY_HOSTS.has(bare(host));
export const isDuplicateHost = (host: string | null) => !!host && DUPLICATE_HOSTS.has(bare(host));
