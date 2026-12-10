import { llmsFullTxt } from "@/lib/llms";
import { site } from "@/lib/site";

// Generated from the site's content (lib/llms.ts). Not served by a review build.
export const dynamic = "force-static";

export function GET() {
  if (site.prelaunch) return new Response("Not found", { status: 404 });
  return new Response(llmsFullTxt(), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
