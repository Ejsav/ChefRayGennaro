import { NextResponse } from "next/server";
import { officeEmail, summarize } from "@/lib/inquiry";
import { inquirySchema } from "@/lib/inquiry-schema";
import { verifyInvite } from "@/lib/invite";
import { deliver, looksLikeSpam, originLines, reference, remember, remembered } from "@/lib/leads";
import { clientIp, limited } from "@/lib/rate-limit";
import { site } from "@/lib/site";

// The inquiry. Every request is validated against the same
// rules the conversation uses, given a reference, and delivered to the office
// (lib/leads.ts). The visitor is told it arrived only once a channel that a
// person reads has accepted it.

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
  if (data.company) return NextResponse.json({ ok: true, ref }); // honeypot: accept quietly

  const submissionId = data.submissionId || ref;
  const again = remembered(submissionId);
  if (again) return NextResponse.json(again);

  const invite = data.invite ? verifyInvite(data.invite) : null;
  const origin = [
    ...originLines(data.attribution),
    ...(invite?.ok ? [`Private invitation: ${invite.payload.n}`] : []),
    ...(data.invite && !invite?.ok ? [`Invitation token present but ${invite?.reason}`] : []),
  ];
  const mail = officeEmail(data, ref, origin);
  // Link-stuffed free text is flagged for the office, never dropped.
  if (looksLikeSpam(data.occasion, data.notes, data.project, data.dietary, data.location)) mail.subject = `[Possible spam] ${mail.subject}`;
  const first = data.name.split(" ")[0];

  const result = await deliver({
    kind: "evening",
    ref,
    submissionId,
    subject: mail.subject,
    text: mail.text,
    replyTo: data.email,
    data: { name: data.name, email: data.email, phone: data.phone || null, summary: summarize(data), answers: { ...data, attribution: undefined, company: undefined } },
    ack: {
      to: data.email,
      subject: `Your inquiry to ${site.publicName} · ${ref}`,
      text: [`Hi ${first},`, "", "Thank you for your inquiry. Here's what you sent:", "", `“${summarize(data)}”`, "", `Your reference number is ${ref}.`, "", "Chef Ray will reply using the details you provided. Submitting an inquiry does not confirm a booking or require payment; Chef Ray can discuss menu ideas, availability and pricing with you before anything is confirmed.", "", site.publicName].join("\n"),
    },
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "Your inquiry wasn't sent. Please try again, or message Chef Ray directly. No booking was made and no date is held." },
      { status: 503 },
    );
  }
  const body = { ok: true, ref, acknowledged: result.acknowledged };
  remember(submissionId, body);
  return NextResponse.json(body);
}
