import { isCollab, rows, serviceLabel, summarize, type Answers } from "@/lib/inquiry";
import { parsePhone, phoneLabel, telHref } from "@/lib/phone";
import { site } from "@/lib/site";
import { channelLabel, classifyChannel } from "@/lib/attribution";

// The two emails an inquiry produces: the notice the office acts on, and the
// acknowledgment a visitor receives when they gave an email address. Both are
// sent as HTML with a plain-text alternative. Everything the visitor typed is
// escaped before it reaches the HTML.

type Touch = { ts?: number; landing?: string; referrer?: string; source?: string; medium?: string; campaign?: string; content?: string; term?: string } | null | undefined;

export type LeadContext = {
  ref: string;
  receivedAt: Date;
  attribution?: { first?: Touch; session?: Touch } | null;
  invite?: string | null;
  possibleSpam?: boolean;
  /** Why it was flagged, for the office. A flagged inquiry is still delivered. */
  spamReasons?: string[];
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export const receivedLabel = (d: Date) =>
  `${new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "short" }).format(d)} ET`;

const placementLabel = (p?: Answers["placement"]) => (p === "home" ? "Homepage form" : p === "page" ? "Plan Your Event page" : "Not recorded");

/** Where the lead came from, as label/value pairs. Only what the browser legitimately reported. */
export function originRows(a: Partial<Answers>, ctx: LeadContext): [string, string][] {
  const first = ctx.attribution?.first;
  const visit = ctx.attribution?.session;
  const campaign = (t: Touch) => (t ? [t.source && `source: ${t.source}`, t.medium && `medium: ${t.medium}`, t.campaign && `campaign: ${t.campaign}`, t.content && `content: ${t.content}`, t.term && `term: ${t.term}`].filter(Boolean).join(" · ") : "");
  const out: [string, string][] = [
    ["Form", placementLabel(a.placement)],
    ["Discovery channel", `${channelLabel[classifyChannel(visit)]} (this visit)${first && classifyChannel(first) !== classifyChannel(visit) ? ` · ${channelLabel[classifyChannel(first)]} (first visit)` : ""}`],
    ["Originating page", a.sourcePage || (a.placement === "home" ? "/" : "Not recorded")],
    ["Landing page (this visit)", visit?.landing || "Not recorded"],
    ["Referrer (this visit)", visit?.referrer || "None (direct or not shared)"],
    ["Campaign (this visit)", campaign(visit) || "None"],
  ];
  if (first && (first.landing !== visit?.landing || first.ts !== visit?.ts)) {
    out.push(["First visit", `${first.landing ?? "?"}${first.referrer ? ` from ${first.referrer}` : ""}${first.ts ? ` (${new Date(first.ts).toDateString()})` : ""}`]);
    if (campaign(first)) out.push(["Campaign (first visit)", campaign(first)]);
  }
  if (ctx.invite) out.push(["Private invitation", ctx.invite]);
  return out;
}

export function officeEmail(a: Partial<Answers>, ctx: LeadContext) {
  const collab = isCollab(a.service);
  const name = oneLine(a.name ?? "") || "Unnamed";
  const kind = collab ? `${serviceLabel(a.service)} request` : `Quote request: ${serviceLabel(a.service) ?? "Event"}`;
  const subject = `${ctx.possibleSpam ? "[Possible spam] " : ""}New ${kind.charAt(0).toLowerCase()}${kind.slice(1)} · ${name} · ${ctx.ref}`.slice(0, 200);
  const phone = parsePhone(a.phone);
  const email = a.email?.trim();
  const when = receivedLabel(ctx.receivedAt);
  const details = rows(a).filter((r) => !["name", "phone", "email"].includes(r.key));
  const origin = originRows(a, ctx);
  const summary = summarize(a);

  const text = [
    `NEW ${collab ? "REQUEST" : "QUOTE REQUEST"} · ${ctx.ref}`,
    when,
    "",
    summary,
    "",
    `Name:  ${name}`,
    `Phone: ${phone.ok ? `${phoneLabel(phone)}  (${phone.e164})` : a.phone ?? "Not provided"}`,
    ...(phone.ok && a.phone && a.phone.trim() !== phoneLabel(phone) ? [`       as entered: ${oneLine(a.phone)}`] : []),
    `Email: ${email || "Not provided"}${email ? "" : " (reply by phone)"}`,
    "",
    "— Details —",
    ...details.map((r) => `${r.label}: ${r.value}`),
    "",
    "— Where it came from —",
    ...origin.map(([k, v]) => `${k}: ${v}`),
    "",
    `Consent to be contacted about this inquiry: given`,
    ...(ctx.possibleSpam ? [`Flagged as possible spam (still delivered; check before discarding): ${(ctx.spamReasons ?? []).join("; ") || "automated signals"}`] : []),
    `Reference: ${ctx.ref}`,
    `Received: ${when}`,
  ].join("\n");

  const td = "padding:10px 0;border-bottom:1px solid #e8e1d5;vertical-align:top;";
  const row = (k: string, v: string, provided = true) =>
    `<tr><td style="${td}width:38%;color:#7a6e60;font-size:13px;">${esc(k)}</td><td style="${td}font-size:15px;color:${provided ? "#1c1611" : "#9a8f82"};">${provided ? nl2br(v) : esc(v)}</td></tr>`;

  const html = `<!doctype html><html><body style="margin:0;background:#f4efe6;font-family:Helvetica,Arial,sans-serif;color:#1c1611;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(`${name} · ${phone.ok ? phoneLabel(phone) : ""} · ${summary}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4efe6;padding:24px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border:1px solid #e8e1d5;">
<tr><td style="background:#110c09;padding:22px 28px;color:#ede5d6;">
<div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#be9c68;">New ${collab ? "request" : "quote request"} · ${esc(ctx.ref)}</div>
<div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;margin-top:8px;">${esc(name)}</div>
<div style="font-size:13px;color:#a89b8c;margin-top:4px;">${esc(when)}</div>
</td></tr>
<tr><td style="padding:24px 28px 8px;">
<div style="font-family:Georgia,'Times New Roman',serif;font-size:19px;line-height:1.4;font-style:italic;">${esc(summary)}</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;"><tr>
${phone.ok ? `<td style="padding:0 10px 10px 0;"><a href="${esc(telHref(phone))}" style="display:inline-block;background:#be9c68;color:#110c09;text-decoration:none;font-weight:bold;font-size:15px;padding:12px 18px;">Call ${esc(phoneLabel(phone))}</a></td>` : ""}
${email ? `<td style="padding:0 0 10px 0;"><a href="mailto:${esc(email)}?subject=${encodeURIComponent(`Your inquiry · ${ctx.ref}`)}" style="display:inline-block;border:1px solid #be9c68;color:#1c1611;text-decoration:none;font-size:15px;padding:11px 18px;">Email ${esc(email)}</a></td>` : ""}
</tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
${row("Phone", phone.ok ? phoneLabel(phone) : a.phone ?? "Not provided")}
${row("Email", email || "Not provided (reply by phone)", !!email)}
</table>
</td></tr>
<tr><td style="padding:8px 28px;">
<div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#7a6e60;margin-top:12px;">Details</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details.map((r) => row(r.label, r.value, r.provided)).join("")}</table>
</td></tr>
<tr><td style="padding:8px 28px 24px;">
<div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#7a6e60;margin-top:12px;">Where it came from</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${origin.map(([k, v]) => row(k, v)).join("")}</table>
${ctx.possibleSpam ? `<p style="font-size:13px;color:#8a3b2e;margin:18px 0 0;">Flagged as possible spam, but delivered so nothing is lost: ${esc((ctx.spamReasons ?? []).join("; ") || "automated signals")}. Check it before discarding.</p>` : ""}
<p style="font-size:12px;color:#7a6e60;margin:18px 0 0;">The visitor agreed to be contacted about this inquiry. Reference ${esc(ctx.ref)}. Sent from the website form${email ? "; replying to this email reaches the visitor" : ""}.</p>
</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html };
}

/** The acknowledgment, sent only to an address the visitor gave. */
export function ackEmail(a: Partial<Answers>, ref: string) {
  const first = oneLine(a.name ?? "").split(" ")[0] || "there";
  const phone = parsePhone(a.phone);
  const summary = summarize(a);
  const subject = `Your inquiry to ${site.publicName} · ${ref}`;
  const reach = phone.ok ? `Chef Ray will be in touch at ${phoneLabel(phone)} to talk about your event.` : "Chef Ray will be in touch to talk about your event.";
  const text = [
    `Hi ${first},`,
    "",
    "Thank you for your inquiry. It has been sent to Chef Ray.",
    "",
    `“${summary}”`,
    "",
    reach,
    "Submitting an inquiry does not confirm a booking or require payment. Menu ideas, availability and pricing are discussed with you before anything is confirmed.",
    "",
    "To add anything, simply reply to this email.",
    "",
    `Your reference number is ${ref}.`,
    "",
    site.publicName,
    site.url,
  ].join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#f4efe6;font-family:Helvetica,Arial,sans-serif;color:#1c1611;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4efe6;padding:24px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e8e1d5;">
<tr><td style="background:#110c09;padding:26px 30px;">
<div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;color:#ede5d6;"><span style="font-style:italic;color:#be9c68;font-size:16px;">Chef</span> Ray <span style="font-style:italic;">Gennaro</span></div>
<div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a89b8c;margin-top:6px;">Private chef · Connecticut</div>
</td></tr>
<tr><td style="padding:28px 30px;font-size:15px;line-height:1.6;">
<p style="margin:0 0 16px;">Hi ${esc(first)},</p>
<p style="margin:0 0 16px;">Thank you for your inquiry. It has been sent to Chef Ray.</p>
<p style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:18px;border-left:2px solid #be9c68;padding-left:14px;">${esc(summary)}</p>
<p style="margin:0 0 16px;">${esc(reach)}</p>
<p style="margin:0 0 16px;color:#5f5549;">Submitting an inquiry does not confirm a booking or require payment. Menu ideas, availability and pricing are discussed with you before anything is confirmed.</p>
<p style="margin:0 0 16px;">To add anything, simply reply to this email.</p>
<p style="margin:24px 0 0;font-size:13px;color:#7a6e60;">Reference ${esc(ref)} · <a href="${esc(site.url)}" style="color:#7a6e60;">${esc(site.url.replace(/^https?:\/\//, ""))}</a></p>
</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

/** The structured record for a webhook, sheet or CRM: one flat row per lead. */
export function leadRecord(a: Partial<Answers>, ctx: LeadContext, submissionId: string) {
  const phone = parsePhone(a.phone);
  const visit = ctx.attribution?.session;
  const first = ctx.attribution?.first;
  return {
    ref: ctx.ref,
    submissionId,
    receivedAt: ctx.receivedAt.toISOString(),
    channel: classifyChannel(visit),
    firstChannel: classifyChannel(first ?? visit),
    service: a.service ?? null,
    serviceLabel: serviceLabel(a.service) ?? null,
    summary: summarize(a),
    name: a.name ?? null,
    phone: phone.ok ? phone.e164 : null,
    phoneDisplay: phone.ok ? phoneLabel(phone) : null,
    phoneEntered: a.phone ?? null,
    email: a.email?.trim() || null,
    date: a.date || null,
    guests: a.guests || null,
    location: a.location || null,
    budget: a.budget || null,
    details: a.details || null,
    organization: a.organization || null,
    menu: a.menu || null,
    sourcePage: a.sourcePage || null,
    placement: a.placement ?? null,
    landingPage: visit?.landing ?? null,
    referrer: visit?.referrer ?? null,
    utmSource: visit?.source ?? first?.source ?? null,
    utmMedium: visit?.medium ?? first?.medium ?? null,
    utmCampaign: visit?.campaign ?? first?.campaign ?? null,
    firstLanding: first?.landing ?? null,
    invite: ctx.invite ?? null,
    possibleSpam: !!ctx.possibleSpam,
    spamReasons: (ctx.spamReasons ?? []).join("; ") || null,
    consent: true,
  };
}
