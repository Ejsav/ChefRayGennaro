import { NextResponse, type NextRequest } from "next/server";
import { isDuplicateHost, isLegacyHost, legacyApiTarget, legacyTarget } from "@/lib/domains";

// Retired addresses (lib/domains.ts) never serve the site:
//  - pages and assets → 308 to the official address, path and query kept;
//  - POST /api/inquire → proxied to the official project, so an old open tab
//    still delivers through the one configured pipeline;
//  - any other /api route → 404 (nothing there is meant for visitors).
// The project's own vercel.app address (lib/domains.ts, DUPLICATE_HOSTS) is the
// same production deployment under a second name: its pages also answer 308 to
// the official address, so every page has one address; /api is left alone.
// On every other host this does nothing.

export function middleware(req: NextRequest) {
  const host = req.headers.get("host");
  const { pathname, search } = req.nextUrl;
  if (isDuplicateHost(host)) {
    return pathname.startsWith("/api/") ? NextResponse.next() : NextResponse.redirect(`${legacyTarget()}${pathname}${search}`, 308);
  }
  if (!isLegacyHost(host)) return NextResponse.next();

  if (pathname === "/api/inquire") return NextResponse.rewrite(new URL(`${legacyApiTarget()}/api/inquire${search}`));
  if (pathname.startsWith("/api/")) return new NextResponse(null, { status: 404 });

  return NextResponse.redirect(`${legacyTarget()}${pathname}${search}`, 308);
}

export const config = {
  // Next's own static chunks are left alone: a page already loaded on the old
  // address can finish loading its scripts before the next navigation redirects.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
