import { NextResponse, type NextRequest } from "next/server";
import { isLegacyHost, legacyApiTarget, legacyTarget } from "@/lib/domains";

// Retired addresses (lib/domains.ts) never serve the site:
//  - pages and assets → 308 to the official address, path and query kept;
//  - POST /api/inquire → proxied to the official project, so an old open tab
//    still delivers through the one configured pipeline;
//  - any other /api route → 404 (nothing there is meant for visitors).
// On every other host this does nothing.

export function middleware(req: NextRequest) {
  if (!isLegacyHost(req.headers.get("host"))) return NextResponse.next();

  const { pathname, search } = req.nextUrl;
  if (pathname === "/api/inquire") return NextResponse.rewrite(new URL(`${legacyApiTarget()}/api/inquire${search}`));
  if (pathname.startsWith("/api/")) return new NextResponse(null, { status: 404 });

  return NextResponse.redirect(`${legacyTarget()}${pathname}${search}`, 308);
}

export const config = {
  // Next's own static chunks are left alone: a page already loaded on the old
  // address can finish loading its scripts before the next navigation redirects.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
