import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";
import { ackEmail, leadRecord, officeEmail, type LeadContext } from "@/lib/lead-email";
import { verifyInvite } from "@/lib/invite";
import { deliver, looksLikeSpam, once, reference, remember, remembered } from "@/lib/leads";
import { clientIp, limited } from "@/lib/rate-limit";

// The inquiry, from the homepage form and the Request a Quote page alike.
// Every request is validated against the same rules the form uses, given a
// reference, and delivered to the office (lib/leads.ts). The visitor is told
// it arrived only once a channel that a person reads has accepted it.

// Email and webhook each get one retry; leave room for both and the acknowledgment.
export const maxDuration = 30;

export async function POST(req: Request) {
  if (limited(`inquire:${clientIp(req)}`)) {
    return NextResponse.json({ ok: false, error: "Too many requests in a short time. Please wait a few minutes and try again." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const data = parsed.data;
  const ref = reference("RG");

  // Spam signals. A filled hidden field alone never discards an inquiry: until
  // 2026-12-09 the field was named "company", browsers' autofill filled it, and
  // real inquiries were silently dropped. Now a filled field only flags the
  // inquiry for the office. Only a filled field together with a submission
  // faster than any person can complete the form (a script) is set aside, and
  // that is logged, never silent.
  const hidden = (data.hp || data.company || "").trim();
  const instant = data.elapsedMs !== undefined && data.elapsedMs < 2500;
  if (hidden && instant) {
    console.warn(`[leads] ${ref}: set aside as automated (hidden field filled, submitted in ${data.elapsedMs} ms); not delivered`);
    return NextResponse.json({ ok: true, ref, status: "delivered", acknowledged: false });
  }
  const spamReasons = [
    ...(hidden ? ["the hidden anti-spam field was filled (a bot, or rarely a browser extension)"] : []),
    ...(looksLikeSpam(data.details, data.location, data.organization, data.budget) ? ["more than three links in the text"] : []),
  ];

  const submissionId = data.submissionId || ref;
  // One line per stage, no personal data: reference, form, service, whether an email was given, flags.
  console.info(`[leads] ${ref}: received form=${data.placement ?? "unknown"} service=${data.service} email=${data.email?.trim() ? "yes" : "no"}${spamReasons.length ? ` flagged=${hidden ? "hidden-field" : ""}${hidden && spamReasons.length > 1 ? "," : ""}${spamReasons.length > (hidden ? 1 : 0) ? "links" : ""}` : ""}`);
  const again = remembered(submissionId);
  if (again) {
    console.info(`[leads] ${ref}: duplicate of ${(again as { ref?: string }).ref ?? "an earlier request"}; not delivered again`);
    return NextResponse.json({ ...(again as object), duplicate: true });
  }

  // Two identical requests arriving together share one delivery; each gets its own response.
  const outcome = await once(submissionId, async (): Promise<{ status: number; body: Record<string, unknown> }> => {
    const invite = data.invite ? verifyInvite(data.invite) : null;
    const ctx: LeadContext = {
      ref,
      receivedAt: new Date(),
      attribution: data.attribution,
      invite: invite?.ok ? invite.payload.n : data.invite ? `token present but ${invite?.reason}` : null,
      // Flagged for the office, never dropped.
      possibleSpam: spamReasons.length > 0,
      spamReasons,
    };
    const mail = officeEmail(data, ctx);
    const email = data.email?.trim() || undefined;

    const result = await deliver({
      ref,
      submissionId,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      replyTo: email,
      record: leadRecord(data, ctx, submissionId),
      ack: email ? { to: email, ...ackEmail(data, ref) } : undefined,
    });

    console.info(`[leads] ${ref}: outcome ${result.status} channels=${result.channels.join(",") || "none"}${result.failed.length ? ` failed=${result.failed.join(",")}` : ""} acknowledged=${result.acknowledged}`);
    if (!result.ok) {
      return {
        status: 503,
        body: { ok: false, status: result.status, error: "Your inquiry wasn't sent. Please try again, or message Chef Ray directly. No booking was made and no date is held." },
      };
    }
    const body = { ok: true, ref, status: result.status, acknowledged: result.acknowledged };
    remember(submissionId, body);
    return { status: 200, body };
  });
  return NextResponse.json(outcome.body, { status: outcome.status });
}
