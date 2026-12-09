// Every hostname this site answers on, in one place. Edge-safe: no imports.
//
// The canonical origin used in pages (canonical tags, sitemap, structured data,
// email links) is `site.url` in lib/site.ts: NEXT_PUBLIC_SITE_URL when set,
// otherwise the Vercel project's own production address. This file covers the
// other side: hosts that must NOT serve the site themselves.
//
// Adding a custom domain: docs/OPERATIONS.md → "Domains".

/** The official production address (Vercel project `chef-ray-gennaro`). */
export const OFFICIAL_ORIGIN = "https://chef-ray-gennaro.vercel.app";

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

const origin = (v: string | undefined) => (v || OFFICIAL_ORIGIN).replace(/\/$/, "");
/** Where legacy hosts send visitors. The overrides exist only for the test suite. */
export const legacyTarget = () => origin(process.env.LEGACY_REDIRECT_ORIGIN);
/** Where legacy hosts pass inquiries (server-side). */
export const legacyApiTarget = () => origin(process.env.LEGACY_API_ORIGIN || process.env.LEGACY_REDIRECT_ORIGIN);

export const isLegacyHost = (host: string | null) => !!host && LEGACY_HOSTS.has((host.split(":")[0] ?? "").toLowerCase());
