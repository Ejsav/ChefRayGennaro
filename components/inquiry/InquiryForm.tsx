"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  directMessage, isCollab, menuTitle, prefillFromParams, resolveService, safePath, services, today, validate,
  type AnswerKey, type Answers, type Placement,
} from "@/lib/inquiry";
import { parsePhone, phoneLabel } from "@/lib/phone";
import { classifyChannel, getAttribution, landingPath } from "@/lib/attribution";
import { peekInviteName } from "@/lib/invite-public";
import { track } from "@/lib/analytics";
import { submissionId } from "@/lib/utils";
import { site } from "@/lib/site";
import { Consent, DirectSend, PrimaryButton, Select, Text, TextArea } from "@/components/inquiry/fields";
import { Cta } from "@/components/ui/Cta";

// ─────────────────────────────────────────────────────────────────────────
// The inquiry form, one component for the homepage section and the Request a
// Quote page (lead generation directive of 2026-12-09). Four things are
// required: name, a phone number, the type of experience and permission to
// reply. Everything else is optional, so a visitor who hasn't settled the
// details can still ask in well under a minute.
//
// Nothing is called "sent" until the server confirms that a channel a person
// reads accepted it (lib/leads.ts). When no channel is configured on
// production (`ready` false) the form says so before anyone starts, and
// prepares a message for the visitor to send directly instead of submitting.
// ─────────────────────────────────────────────────────────────────────────

type A = Partial<Answers>;
type Status = "idle" | "sending" | "sent" | "failed" | "composed";

const EVENT = services.filter((s) => !isCollab(s.id));
const OTHER = services.filter((s) => isCollab(s.id));
const GROUPS = [
  { label: "Dining and events", options: EVENT },
  { label: "Press, community and partners", options: OTHER },
];

export function InquiryForm({ ready = true, placement }: { ready?: boolean; placement: Placement }) {
  const direct = !ready;
  const mode = direct ? "direct" : "deliver";
  const [answers, setAnswers] = useState<A>({ placement });
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [blurred, setBlurred] = useState<Partial<Record<string, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<{ ref: string; acknowledged: boolean; saved?: boolean } | null>(null);
  const [copied, setCopied] = useState(false);
  const [invite, setInvite] = useState<{ token: string; name: string | null } | null>(null);
  const [prefilled, setPrefilled] = useState(false);
  const started = useRef(false);
  const delivered = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLHeadingElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const submission = useRef("");
  const shownAt = useRef(0);
  const collab = isCollab(answers.service);

  // Arrival: URL prefill (experiences, menus, places, press, invitations).
  useEffect(() => {
    shownAt.current = Date.now();
    const q = new URLSearchParams(location.search);
    const pre = prefillFromParams(q);
    let last: string | null = null;
    try { last = sessionStorage.getItem("rg:last-page"); } catch {}
    const source = pre.sourcePage ?? (placement === "home" ? "/" : safePath(last));
    delete pre.sourcePage;
    const token = q.get("invite");
    if (token) setInvite({ token, name: peekInviteName(token) });
    setAnswers((a) => ({ ...a, ...pre, ...(source ? { sourcePage: source } : {}) }));
    if (pre.service || pre.menu || pre.location) setPrefilled(true);
  }, [placement]);

  // On the home page, a link to #request-a-quote that names a service
  // (an experience card, "Request a Catering Quote") pre-selects it.
  useEffect(() => {
    if (placement !== "home") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-service][href$="#request-a-quote"]');
      const s = resolveService(a?.dataset.service);
      if (!s) return;
      setAnswers((x) => ({ ...x, service: s }));
      setErrors((x) => ({ ...x, service: undefined }));
      setPrefilled(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [placement]);

  const set = <K extends AnswerKey>(key: K, value: Answers[K] | undefined) => {
    if (!started.current) {
      started.current = true;
      track("inquiry_start", { placement, mode, prefilled });
    }
    const next = { ...answers, [key]: value };
    setAnswers(next);
    // Once a field has been left (or flagged), keep its message current as the visitor types.
    setErrors((e) => (e[key] || blurred[key] ? { ...e, [key]: validate(next, { direct })[key] } : e));
  };

  // Inline validation: a field is checked when the visitor leaves it, never while they are still typing it for the first time.
  const onBlur = (key: AnswerKey) => () => {
    setBlurred((b) => ({ ...b, [key]: true }));
    const v = answers[key];
    if (v === undefined || v === "") return; // an empty field is reported on submit, not on tab-through
    setErrors((e) => ({ ...e, [key]: validate(answers, { direct })[key] }));
  };

  const fail = (e: Partial<Record<string, string>>, from: "client" | "server") => {
    setErrors(e);
    track("inquiry_validation_error", { placement, fields: Object.keys(e).join(","), source: from, mode });
    const first = Object.keys(e)[0];
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
  };

  useEffect(() => {
    if (status === "sent" || status === "failed" || status === "composed") statusRef.current?.focus({ preventScroll: false });
  }, [status]);

  const message = directMessage(answers);
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); } catch { setCopied(false); }
  };

  async function submit(ev?: React.FormEvent) {
    ev?.preventDefault();
    if (status === "sending") return; // a second press while the first is in flight
    const e = validate(answers, { direct });
    if (Object.keys(e).length) return fail(e, "client");
    if (direct) {
      await copy();
      setStatus("composed");
      track("inquiry_direct_compose", { placement, service: answers.service ?? null });
      return;
    }
    // Every inquiry goes to the server, whatever the hidden anti-spam field holds.
    // (Until 2026-12-09 a filled field showed "sent" here without sending: browsers'
    // autofill filled it, and real inquiries were lost. The server decides now.)
    setStatus("sending");
    track("inquiry_submit", { placement, service: answers.service ?? null });
    // One id per request: a retry after a dropped connection is recognised as
    // the same request, never delivered twice.
    submission.current ||= submissionId();
    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, invite: invite?.token, attribution: getAttribution(), submissionId: submission.current, hp: honeypot.current?.value ?? "", elapsedMs: shownAt.current ? Math.min(Date.now() - shownAt.current, 864e5) : undefined }),
      });
      const body = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; ref?: string; status?: string; acknowledged?: boolean; errors?: Record<string, string> };
      if (res.status === 422 && body.errors) {
        setStatus("idle");
        return fail(body.errors, "server");
      }
      if (!res.ok || !body.ok) {
        setStatus("failed");
        track("inquiry_delivery_failed", { placement, status: res.status });
        return;
      }
      // "saved": stored safely, but the office email is still being retried.
      setResult({ ref: body.ref ?? "", acknowledged: !!body.acknowledged, saved: body.status === "saved" });
      setStatus("sent");
      // Labelled tests ("TEST …" as the name) are never counted as conversions.
      if (!delivered.current && !/^\s*TEST\b/.test(answers.name ?? "")) {
        delivered.current = true; // one conversion per submission, however many retries
        const { first, session } = getAttribution();
        // Where the inquiry came from: channel names and a bare landing path only.
        track("inquiry_delivered", { placement, service: answers.service ?? null, delivery: body.status ?? null, email_given: !!answers.email?.trim(), menu: !!answers.menu, invited: !!invite, channel: classifyChannel(session), first_channel: classifyChannel(first ?? session), landing: landingPath(session) ?? null });
      }
    } catch {
      setStatus("failed");
      track("inquiry_delivery_failed", { placement, status: "network" });
    }
  }

  const phone = parsePhone(answers.phone);

  if (status === "sent") {
    return (
      <div role="status" data-testid="inquiry-sent" data-placement={placement}>
        <p className="text-eyebrow flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-accent" />{result?.saved ? "Inquiry received" : "Inquiry sent"}</p>
        <h3 ref={statusRef} tabIndex={-1} className="text-h2 mt-6 max-w-[18ch]">Thank you for <span className="italic text-accent">your inquiry</span></h3>
        <p className="text-lead mt-6 max-w-lg">
          {result?.saved ? "Your inquiry is saved, and Chef Ray will contact you" : <>Your details have been sent to Chef Ray, who will contact you</>}{phone.ok ? <> at <span className="whitespace-nowrap text-fg">{phoneLabel(phone)}</span></> : null} to discuss your event.
        </p>
        {result?.acknowledged && answers.email ? (
          <p className="mt-4 max-w-lg text-fg-muted">A copy is on its way to <span className="text-fg">{answers.email}</span>.</p>
        ) : null}
        {result?.ref ? <p className="mt-4 text-sm text-fg-muted">Reference <span className="font-medium text-fg">{result.ref}</span></p> : null}
        <p className="mt-6 max-w-lg text-sm text-fg-muted">Submitting an inquiry does not confirm a booking or require payment.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          <Cta href="/menus" track={`cta:${placement}-sent-menus`}>View Sample Menus</Cta>
          <Cta href="/experiences" variant="quiet" track={`cta:${placement}-sent-experiences`}>Explore Private Dining</Cta>
        </div>
      </div>
    );
  }

  if (status === "composed") {
    return (
      <div role="status" data-testid="inquiry-composed" data-placement={placement}>
        <p className="text-eyebrow flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-accent" />Your message is ready</p>
        <h3 ref={statusRef} tabIndex={-1} className="text-h2 mt-6 max-w-[18ch]">Send it to <span className="italic text-accent">Chef Ray</span></h3>
        <p className="text-lead mt-6 max-w-lg">
          {copied ? "Your message has been copied. " : ""}Paste it into a direct message on Instagram and send it. Nothing has been submitted yet.
        </p>
        <DirectSend message={message} copied={copied} onCopy={() => void copy()} />
        <button type="button" onClick={() => setStatus("idle")} className="link-underline mt-8 min-h-11 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-fg-muted hover:text-fg">Edit my details</button>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div role="alert" data-testid="inquiry-failed" data-placement={placement}>
        <h3 ref={statusRef} tabIndex={-1} className="text-h2 max-w-[18ch]">Your inquiry <span className="italic text-accent">wasn&apos;t sent</span></h3>
        <p className="text-lead mt-6 max-w-lg">Please try again, or send the same details to Chef Ray directly. No booking was made and no date is held.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          <PrimaryButton type="button" onClick={() => void submit()}>Try Again</PrimaryButton>
          <button type="button" onClick={() => setStatus("idle")} className="link-underline min-h-11 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-fg-muted hover:text-fg">Edit my details</button>
        </div>
        <DirectSend message={message} copied={copied} onCopy={() => void copy()} />
      </div>
    );
  }

  const menu = menuTitle(answers.menu);
  const ig = site.social.instagram;

  return (
    <form ref={formRef} onSubmit={submit} noValidate data-mode={mode} data-placement={placement} data-testid="inquiry-form" aria-describedby={`${placement}-form-note`}>
      {direct ? (
        <div className="mb-10 border border-[rgb(var(--brass)/0.55)] p-5 sm:p-6" data-testid="direct-notice">
          <p className="text-eyebrow">The quickest way to reach Chef Ray</p>
          <p className="mt-3 text-fg/90">
            Online requests are being connected. For now, message Chef Ray on Instagram at{" "}
            <a href={`https://ig.me/m/${ig}`} rel="noopener" target="_blank" data-track="contact:instagram" className="link-underline pb-0.5 text-fg">@{ig}</a>.
            Fill in the form and it will prepare your message for you to send there. Nothing is submitted from this page.
          </p>
        </div>
      ) : null}

      {invite?.name ? <p className="mb-8 font-display text-xl italic text-accent">Welcome, {invite.name}.</p> : null}

      {menu ? (
        <p className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l border-accent pl-4 text-fg/90" data-testid="menu-prefill">
          <span>Starting from the sample menu <span className="italic">{menu}</span>.</span>
          <button type="button" onClick={() => set("menu", undefined)} className="link-underline min-h-6 text-[0.66rem] uppercase tracking-[0.24em] text-accent">Remove<span className="sr-only"> the sample menu</span></button>
        </p>
      ) : null}

      <p id={`${placement}-form-note`} className="text-sm text-fg-muted">
        Your name, phone number and the type of experience are all Chef Ray needs to get started.
      </p>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Text field="name" label="Full Name" value={answers.name} onChange={(v) => set("name", v)} onBlur={onBlur("name")} error={errors.name} autoComplete="name" autoCapitalize="words" enterKeyHint="next" />
        <Text field="phone" label="Phone Number" type="tel" inputMode="tel" value={answers.phone} onChange={(v) => set("phone", v)} onBlur={onBlur("phone")} error={errors.phone} autoComplete="tel" enterKeyHint="next" hint={!errors.phone ? "So Chef Ray can call you about your event." : undefined} />
        <Text field="email" label="Email Address" type="email" inputMode="email" value={answers.email} onChange={(v) => set("email", v)} onBlur={onBlur("email")} error={errors.email} autoComplete="email" autoCapitalize="none" spellCheck={false} optional enterKeyHint="next" />
        <Select field="service" label="Type of Experience" value={answers.service} onChange={(v) => set("service", (resolveService(v) ?? undefined) as Answers["service"])} onBlur={onBlur("service")} error={errors.service} placeholder="Choose one" groups={GROUPS} />
        {collab ? (
          <Text field="organization" label="Organization" value={answers.organization} onChange={(v) => set("organization", v)} autoComplete="organization" optional />
        ) : (
          <>
            <Text field="date" label="Preferred Date" type="date" min={today()} value={answers.date} onChange={(v) => set("date", v)} onBlur={onBlur("date")} error={errors.date} optional hint={!errors.date ? "Leave blank if your date is flexible." : undefined} />
            <Text field="guests" label="Estimated Guest Count" inputMode="numeric" value={answers.guests} onChange={(v) => set("guests", v)} optional placeholder="An estimate is fine" />
            <Text field="location" label="Event Location" value={answers.location} onChange={(v) => set("location", v)} autoComplete="address-level2" optional placeholder="Town or area" />
            <Text field="budget" label="Estimated Budget" value={answers.budget} onChange={(v) => set("budget", v)} optional placeholder="A range, if you have one" />
          </>
        )}
      </div>

      <div className="mt-8">
        <TextArea
          field="details"
          label={collab ? "About Your Request" : "Additional Details"}
          value={answers.details}
          onChange={(v) => set("details", v)}
          onBlur={onBlur("details")}
          error={errors.details}
          optional={!collab}
          rows={3}
          placeholder={collab ? "What you have in mind, and any dates." : "The occasion, menu ideas, dietary needs or allergies…"}
        />
      </div>

      {direct ? null : (
        <div className="mt-8">
          <Consent checked={!!answers.consent} onChange={(v) => set("consent", v)} error={errors.consent}>
            Chef Ray may contact me by phone, text or email about this inquiry.{" "}
            <span className="text-fg-muted">No marketing messages. See the <Link href="/privacy" className="link-underline text-fg">Privacy page</Link>.</span>
          </Consent>
        </div>
      )}
      {/* Anti-spam field for scripts that fill every input. Its name, id and label
          must not resemble anything browsers or password managers autofill
          (never "company", "name", "email", "phone", "address", "url" or "website"). */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${placement}-hp-field`}>Leave this field empty</label>
        <input ref={honeypot} id={`${placement}-hp-field`} name="hp_field" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" defaultValue="" />
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
        <PrimaryButton busy={status === "sending"}>
          {direct ? "Prepare My Message" : status === "sending" ? "Sending…" : "Send My Inquiry"}
        </PrimaryButton>
        <p className="text-[0.72rem] uppercase leading-relaxed tracking-[0.18em] text-fg-muted" data-testid="trust-line">
          {direct ? "Nothing is submitted or charged from this page." : "No payment or booking commitment required."}
        </p>
      </div>
    </form>
  );
}
