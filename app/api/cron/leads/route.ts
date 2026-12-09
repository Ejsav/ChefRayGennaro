import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { recoverPending } from "@/lib/lead-pipeline";
import { storeConfigured } from "@/lib/lead-store";

// Daily recovery (vercel.json → crons). Every stored inquiry the office has not
// yet been notified about is sent again, exactly as composed and with the same
// idempotency keys, so a provider outage delays a lead but never loses it.
// Vercel calls this with "Authorization: Bearer $CRON_SECRET"; nothing else may.

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!storeConfigured()) return NextResponse.json({ ok: true, pending: 0, note: "no durable store configured" });

  const summary = await recoverPending(25);
  console.info(`[leads] recovery: ${JSON.stringify(summary)}`);
  return NextResponse.json({ ok: true, ...summary });
}
