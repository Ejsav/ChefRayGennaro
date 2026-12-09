"use client";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  budgetOptions, dateOptions, directMessage, forms, isCollab, menuTitle, messages, prefillFromParams, roles, summarize, today,
  type AnswerKey, type Answers,
} from "@/lib/inquiry";
import { getAttribution } from "@/lib/attribution";
import { peekInviteName } from "@/lib/invite-public";
import { track } from "@/lib/analytics";
import { getLenis } from "@/lib/lenis";
import { cn, submissionId } from "@/lib/utils";
import { Arrow } from "@/components/ui/Cta";
import { site } from "@/lib/site";

// ─────────────────────────────────────────────────────────────────────────
// The inquiry in three stages: the event (what, when, where, how many), the
// optional details (occasion, food, budget, notes), then contact and consent.
// Press, community, education and collaboration requests take a two-stage
// path. Links from experiences, menus and places arrive pre-filled, and the
// page and menu travel with the lead. Nothing is called "received" until the
// server confirms that a channel a person reads accepted it (lib/leads.ts).
// When no channel is configured on production (`ready` false), the form
// prepares a message for the visitor to send directly instead of submitting.
// ─────────────────────────────────────────────────────────────────────────

type A = Partial<Answers>;
type StageId = "event" | "details" | "opportunity" | "contact";

const EVENT_STAGES: StageId[] = ["event", "details", "contact"];
const COLLAB_STAGES: StageId[] = ["opportunity", "contact"];
const stagesFor = (a: A) => (isCollab(a) ? COLLAB_STAGES : EVENT_STAGES);

const STAGE_LABEL: Record<StageId, string> = {
  event: "Your event",
  details: "Details",
  opportunity: "The project",
  contact: "Contact",
};

// Which stage owns which answer: used to route server errors and "Edit" links.
const ownerOf = (key: string, a: A): StageId | undefined => {
  if (isCollab(a)) {
    if (["organisation", "project", "proposedDates", "location"].includes(key)) return "opportunity";
    if (["name", "email", "phone", "consent"].includes(key)) return "contact";
    return undefined;
  }
  return ({
    form: "event", menu: "event", dateMode: "event", date: "event", location: "event", guests: "event",
    role: "details", occasion: "details", dietary: "details", budget: "details", budgetRange: "details", notes: "details",
    name: "contact", email: "contact", phone: "contact", consent: "contact",
  } as Partial<Record<string, StageId>>)[key];
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stageErrors(id: StageId, a: A, direct: boolean): Partial<Record<AnswerKey, string>> {
  const e: Partial<Record<AnswerKey, string>> = {};
  const blank = (v?: string, min = 2) => !v || v.trim().length < min;
  if (id === "event") {
    if (!a.form) e.form = messages.form;
    if (!a.dateMode) e.dateMode = messages.dateMode;
    else if (a.dateMode === "exact" && (!a.date || a.date < today())) e.date = messages.date;
    if (blank(a.location)) e.location = messages.location;
    if (blank(a.guests, 1)) e.guests = messages.guests;
  }
  if (id === "opportunity") {
    if (blank(a.organisation)) e.organisation = messages.organisation;
    if (blank(a.project)) e.project = messages.project;
  }
  if (id === "contact") {
    if (blank(a.name)) e.name = messages.name;
    if (direct) {
      if (a.email && !EMAIL.test(a.email.trim())) e.email = messages.email;
    } else {
      if (!a.email || !EMAIL.test(a.email.trim())) e.email = messages.email;
      if (!a.consent) e.consent = messages.consent;
    }
  }
  return e;
}

// The draft keeps only the shape of the event, never contact details, dietary
// needs or free text, and it expires after seven days.
const DRAFT = "rg:inquiry-draft";
const DRAFT_DAYS = 7;
const DRAFT_KEYS = ["role", "form", "menu", "dateMode", "date", "location", "guests", "budget", "sourcePage"] as const satisfies readonly AnswerKey[];
type Draft = { answers: A; stage: StageId; ts: number };
const draftable = (a: A): A => Object.fromEntries(DRAFT_KEYS.filter((k) => a[k] !== undefined).map((k) => [k, a[k]])) as A;
const clearDraft = () => { try { localStorage.removeItem(DRAFT); } catch {} };

export function Concierge({ ready = true }: { ready?: boolean }) {
  const direct = !ready;
  const [answers, setAnswers] = useState<A>({ role: "host" });
  const [stageId, setStageId] = useState<StageId>("event");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "composed">("idle");
  const [ref, setRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [resume, setResume] = useState<Draft | null>(null);
  const [invite, setInvite] = useState<{ token: string; name: string | null } | null>(null);
  const [prefilled, setPrefilled] = useState(false);
  const touched = useRef(false);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const submission = useRef("");

  const stages = useMemo(() => stagesFor(answers), [answers]);
  const index = Math.max(0, stages.indexOf(stageId));
  const stage = stages[index] ?? stages[0]!;
  const isLast = stage === "contact";
  const collab = isCollab(answers);
  const mode = direct ? "direct" : "deliver";

  // Arrival: URL prefill (experiences, menus, places, press, invitations) or a saved draft.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const pre = prefillFromParams(q);
    let from: string | null = null;
    try { from = sessionStorage.getItem("rg:last-page"); } catch {}
    const source = pre.sourcePage ?? (from && /^\/[A-Za-z0-9\-/]*$/.test(from) ? from.slice(0, 120) : undefined);
    if (source) setAnswers((a) => ({ ...a, sourcePage: source }));
    delete pre.sourcePage;
    const token = q.get("invite");
    if (token) setInvite({ token, name: peekInviteName(token) });
    if (Object.keys(pre).length) {
      setAnswers((a) => ({ ...a, ...pre }));
      setStageId(isCollab(pre) ? "opportunity" : "event");
      setPrefilled(true);
      return;
    }
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT) ?? "null") as Draft | null;
      if (d && Date.now() - d.ts < DRAFT_DAYS * 864e5 && Object.keys(d.answers).length > 1) setResume(d);
      else if (d) clearDraft();
    } catch {}
  }, []);

  // Keep the shape of the event on this device as they go.
  useEffect(() => {
    if (!touched.current || status === "sent" || status === "composed") return;
    try { localStorage.setItem(DRAFT, JSON.stringify({ answers: draftable(answers), stage: stageId, ts: Date.now() } satisfies Draft)); } catch {}
  }, [answers, stageId, status]);

  // New stage: move focus to its heading and bring it into view.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus({ preventScroll: true });
    const top = (rootRef.current?.getBoundingClientRect().top ?? 0) + scrollY - 120;
    if (Math.abs(scrollY - top) > 40) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { duration: 1 });
      else window.scrollTo({ top, behavior: "smooth" });
    }
  }, [stageId]);

  const set = useCallback(<K extends AnswerKey>(key: K, value: Answers[K] | undefined) => {
    touched.current = true;
    if (!started.current) {
      started.current = true;
      track("inquiry_start", { mode, prefilled });
    }
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }, [mode, prefilled]);

  const goTo = (id: StageId) => { setErrors({}); setStageId(id); };

  const fail = (id: StageId, e: Partial<Record<string, string>>) => {
    setErrors(e);
    track("inquiry_validation_error", { stage: id, fields: Object.keys(e).join(","), mode });
    const first = Object.keys(e)[0];
    rootRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
  };

  const next = () => {
    const e = stageErrors(stage, answers, direct);
    if (Object.keys(e).length) return fail(stage, e);
    track("inquiry_stage_complete", { stage, index: index + 1, mode, form: answers.form ?? (collab ? "collaboration" : null) });
    const n = stages[index + 1];
    if (n) goTo(n);
  };

  const back = () => { const p = stages[index - 1]; if (p) goTo(p); };

  const switchPath = (toCollab: boolean) => {
    set("role", toCollab ? "collaboration" : "host");
    goTo(toCollab ? "opportunity" : "event");
  };

  async function submit() {
    if (status === "sending") return; // a second press while the first is in flight
    const e = stageErrors("contact", answers, direct);
    if (Object.keys(e).length) return fail("contact", e);
    if (direct) return compose();
    if (honeypot.current?.value) { setStatus("sent"); return; }
    setStatus("sending");
    track("inquiry_submit", { form: answers.form ?? "collaboration", role: answers.role ?? null });
    // One id per request: a retry after a dropped connection is recognised as
    // the same request, never delivered twice.
    submission.current ||= submissionId();
    const attribution = getAttribution();
    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, invite: invite?.token, attribution, submissionId: submission.current, company: "" }),
      });
      const body = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; ref?: string; errors?: Record<string, string> };
      if (res.status === 422 && body.errors) {
        setStatus("idle");
        const owner = ownerOf(Object.keys(body.errors)[0] ?? "", answers);
        if (owner) setStageId(owner);
        setErrors(body.errors);
        track("inquiry_validation_error", { stage: owner ?? "server", fields: Object.keys(body.errors).join(","), mode });
        return;
      }
      if (!res.ok || !body.ok) { setStatus("failed"); track("inquiry_delivery_failed", { status: res.status }); return; }
      setRef(body.ref ?? "");
      setStatus("sent");
      track("inquiry_delivered", { form: answers.form ?? "collaboration", role: answers.role ?? null, invited: !!invite, menu: !!answers.menu });
      clearDraft();
    } catch {
      setStatus("failed");
      track("inquiry_delivery_failed", { status: "network" });
    }
  }

  const message = directMessage(answers);
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); } catch { setCopied(false); }
  };
  async function compose() {
    await copy();
    setStatus("composed");
    track("inquiry_direct_compose", { form: answers.form ?? "collaboration" });
    clearDraft();
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (e.key === "Enter" && !e.shiftKey && t.tagName !== "TEXTAREA" && t.tagName !== "BUTTON" && t.tagName !== "A" && (t as HTMLInputElement).type !== "checkbox") {
      e.preventDefault();
      if (isLast) void submit(); else next();
    }
  };

  // ── Received (only after the server confirmed delivery) ─────────────
  if (status === "sent") {
    return (
      <div role="status" className="animate-[fade-up_1s_var(--ease-out-expo)_both]">
        <p className="text-eyebrow flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-accent" />Inquiry received</p>
        <h2 className="text-h1 mt-8 max-w-[16ch]">Thank you. <span className="italic text-accent">Your inquiry is in.</span></h2>
        <p className="text-lead mt-8 max-w-lg">
          Chef Ray will reply using the details you provided. Your reference number is <span className="whitespace-nowrap font-medium text-fg">{ref}</span>.
        </p>
        <p className="mt-6 max-w-lg text-fg-muted">Submitting an inquiry does not confirm a booking or require payment. Chef Ray can discuss menu ideas, availability and pricing with you before anything is confirmed.</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <Link href="/menus" className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">View Sample Menus</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </Link>
          <Link href="/" className="link-underline pb-1 text-[0.74rem] font-medium uppercase tracking-[0.26em] text-fg-muted hover:text-fg">Back to home</Link>
        </div>
      </div>
    );
  }

  // ── Prepared for direct sending (no delivery channel on this deployment) ──
  if (status === "composed") {
    return (
      <div role="status" className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
        <p className="text-eyebrow flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-accent" />Your message is ready</p>
        <h2 className="text-h1 mt-8 max-w-[16ch]">Send it to <span className="italic text-accent">Chef Ray.</span></h2>
        <p className="text-lead mt-8 max-w-lg">
          {copied ? "Your message is copied. " : ""}Open Instagram, paste it into a message to @{site.social.instagram} and send. Nothing has been submitted from this page.
        </p>
        <DirectSend message={message} copied={copied} onCopy={copy} />
      </div>
    );
  }

  // ── Not confirmed: nothing was received, nothing is held ─────────────
  if (status === "failed") {
    return (
      <div role="alert" className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
        <h2 className="text-h1 max-w-[16ch]">Your inquiry <span className="italic text-accent">wasn&apos;t sent.</span></h2>
        <p className="text-lead mt-8 max-w-lg">Please try again, or send the same details to Chef Ray directly. No booking was made and no date is held.</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button type="button" onClick={() => void submit()} className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Try again</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </button>
        </div>
        <DirectSend message={message} copied={copied} onCopy={copy} />
      </div>
    );
  }

  // ── Resume a draft ───────────────────────────────────────────────────
  if (resume) {
    return (
      <div className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
        <p className="text-eyebrow">Welcome back</p>
        <h2 className="text-h2 mt-6 max-w-[20ch]">You started an inquiry on {new Date(resume.ts).toLocaleDateString("en-US", { month: "long", day: "numeric" })}.</h2>
        <p className="mt-6 max-w-lg font-display text-xl italic text-fg/80">&ldquo;{summarize(resume.answers)}&rdquo;</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button type="button" onClick={() => { touched.current = true; setAnswers({ role: "host", ...resume.answers }); setStageId(stagesFor(resume.answers).includes(resume.stage) ? resume.stage : "event"); setResume(null); }} className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Continue</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </button>
          <button type="button" onClick={() => { clearDraft(); setResume(null); }} className="link-underline pb-1 text-[0.74rem] font-medium uppercase tracking-[0.26em] text-fg-muted hover:text-fg">
            Start over
          </button>
        </div>
        <p className="mt-10 max-w-md text-sm text-fg-muted">Only your event details were saved on this device, for {DRAFT_DAYS} days. Contact details and dietary notes are never saved.</p>
      </div>
    );
  }

  // ── The three stages ─────────────────────────────────────────────────
  const menu = menuTitle(answers.menu);

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} data-stage={stage} data-mode={mode}>
      {direct ? (
        <div className="mb-12 border border-[rgb(var(--brass)/0.5)] p-6 sm:p-7" data-testid="direct-notice">
          <p className="text-eyebrow">The quickest way to reach Chef Ray</p>
          <p className="mt-4 max-w-lg text-fg/90">
            Message Chef Ray on Instagram at{" "}
            <a href={`https://ig.me/m/${site.social.instagram}`} rel="noopener" target="_blank" data-track="contact:instagram" className="link-underline pb-0.5 text-fg">@{site.social.instagram}</a>.
            Online inquiries are not connected yet, so this form prepares your message for you to send there. Nothing is submitted from this page.
          </p>
        </div>
      ) : null}

      <ol aria-label="Inquiry progress" className={cn("grid gap-3 text-[0.62rem] uppercase tracking-[0.24em]", stages.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {stages.map((s, i) => (
          <li key={s} aria-current={i === index ? "step" : undefined} className={cn("border-t pt-3 transition-colors duration-700", i <= index ? "border-accent text-fg" : "border-line text-fg-muted")}>
            <span className="text-accent">{i + 1}</span> <span className="ml-1">{STAGE_LABEL[s]}</span>
            {i < index ? <span className="sr-only"> (completed)</span> : null}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex min-h-11 items-center justify-between gap-6 text-[0.66rem] uppercase tracking-[0.26em] text-fg-muted">
        <span aria-live="polite">Step {index + 1} of {stages.length}</span>
        {index > 0 ? (
          <button type="button" onClick={back} className="group flex h-11 items-center gap-3 hover:text-fg">
            <Arrow className="rotate-180 transition-transform duration-700 ease-out-expo group-hover:-translate-x-1" /> Back
          </button>
        ) : null}
      </div>

      {index === 0 && invite?.name ? (
        <p className="mt-8 font-display text-xl italic text-accent animate-[fade-up_900ms_var(--ease-out-expo)_both]">Welcome, {invite.name}.</p>
      ) : null}

      <div key={stage} className="mt-10 animate-[fade-up_800ms_var(--ease-out-expo)_both] md:mt-12">
        {stage === "event" && (
          <Stage headingRef={headingRef} title="Tell us about your event." sub="Four quick answers. An estimate is fine for anything you haven't decided.">
            {menu ? (
              <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l border-accent pl-4 text-fg/90" data-testid="menu-prefill">
                <span>Starting from the sample menu <span className="italic">{menu}</span>.</span>
                <button type="button" onClick={() => set("menu", undefined)} className="link-underline text-[0.66rem] uppercase tracking-[0.24em] text-accent">Change<span className="sr-only"> or remove the sample menu</span></button>
              </p>
            ) : null}
            <Choices field="form" legend="What kind of experience?" options={forms} value={answers.form} onChoose={(v) => set("form", v as Answers["form"])} error={errors.form} columns />
            <div>
              <Choices field="dateMode" legend="When is your event?" options={dateOptions} value={answers.dateMode} onChoose={(v) => set("dateMode", v as Answers["dateMode"])} error={errors.dateMode} inline />
              {answers.dateMode === "exact" ? (
                <div className="mt-8 max-w-xs">
                  <Text field="date" label="Event date" type="date" value={answers.date} onChange={(v) => set("date", v)} error={errors.date} min={today()} />
                </div>
              ) : null}
            </div>
            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 md:items-end">
              <Text field="location" label="Where will the event take place?" hint="Town or area. No street address yet." value={answers.location} onChange={(v) => set("location", v)} error={errors.location} autoComplete="address-level2" />
              <Text field="guests" label="How many guests are you expecting?" hint="An estimate is fine." value={answers.guests} onChange={(v) => set("guests", v)} error={errors.guests} inputMode="numeric" />
            </div>
            <p className="text-sm text-fg-muted">
              Press, community, education or a collaboration?{" "}
              <button type="button" onClick={() => switchPath(true)} className="link-underline inline-block py-1 text-fg">Use the shorter form</button>
            </p>
          </Stage>
        )}

        {stage === "details" && (
          <Stage headingRef={headingRef} title="Help Chef Ray plan the menu." sub="Everything here is optional. Share what you know now; the rest can wait for the conversation.">
            <TextArea field="occasion" label="What's the occasion?" value={answers.occasion} onChange={(v) => set("occasion", v)} optional rows={3} placeholder="A birthday, an anniversary, a family dinner…" />
            <TextArea field="dietary" label="Food preferences or dietary needs" hint="Note any allergies here. Chef Ray will discuss them with you directly before planning the menu." value={answers.dietary} onChange={(v) => set("dietary", v)} optional rows={3} />
            <div>
              <Choices field="budget" legend="Do you have an estimated budget?" options={budgetOptions} value={answers.budget} onChoose={(v) => set("budget", v as Answers["budget"])} inline optional />
              {answers.budget === "range" ? (
                <div className="mt-8 max-w-sm">
                  <Text field="budgetRange" label="Your range" value={answers.budgetRange} onChange={(v) => set("budgetRange", v)} optional />
                </div>
              ) : null}
            </div>
            <Choices field="role" legend="Who's planning?" options={roles.filter((r) => r.id !== "collaboration")} value={answers.role} onChoose={(v) => set("role", v as Answers["role"])} inline optional />
            <TextArea field="notes" label="Anything else you'd like Chef Ray to know?" value={answers.notes} onChange={(v) => set("notes", v)} optional rows={3} placeholder="Timing, the venue, accessibility, a dish you love…" />
          </Stage>
        )}

        {stage === "opportunity" && (
          <Stage headingRef={headingRef} title="Tell us about the project." sub="For press, community, education and partnership requests.">
            <Text field="organisation" label="Organization or project" value={answers.organisation} onChange={(v) => set("organisation", v)} error={errors.organisation} autoComplete="organization" />
            <TextArea field="project" label="What do you have in mind?" value={answers.project} onChange={(v) => set("project", v)} error={errors.project} rows={4} />
            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              <Text field="proposedDates" label="Proposed dates" value={answers.proposedDates} onChange={(v) => set("proposedDates", v)} optional />
              <Text field="location" label="Location" value={answers.location} onChange={(v) => set("location", v)} optional />
            </div>
            <p className="text-sm text-fg-muted">
              Planning a dinner or event instead?{" "}
              <button type="button" onClick={() => switchPath(false)} className="link-underline inline-block py-1 text-fg">Use the event inquiry</button>
            </p>
          </Stage>
        )}

        {stage === "contact" && (
          <Stage headingRef={headingRef} title="Where should Chef Ray reply?" sub={direct ? "Add your name so Chef Ray knows who's writing. Email and phone are optional here." : "Your details are used only to reply to this inquiry."}>
            <div className="border-y border-line py-6">
              <p className="font-display text-[clamp(1.3rem,2.2vw,1.75rem)] italic leading-snug text-fg" data-testid="inquiry-summary">&ldquo;{summarize(answers)}&rdquo;</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.66rem] uppercase tracking-[0.24em]">
                {stages.filter((s) => s !== "contact").map((s) => (
                  <button key={s} type="button" onClick={() => goTo(s)} className="link-underline inline-flex min-h-6 items-center text-accent">
                    Edit {STAGE_LABEL[s].toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              <Text field="name" label={collab ? "Contact name" : "Your name"} value={answers.name} onChange={(v) => set("name", v)} error={errors.name} autoComplete="name" />
              <Text field="email" label="Email" type="email" value={answers.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" inputMode="email" optional={direct} />
              <Text field="phone" label="Phone" type="tel" value={answers.phone} onChange={(v) => set("phone", v)} autoComplete="tel" optional />
            </div>
            {direct ? null : (
              <>
                <Consent checked={!!answers.consent} onChange={(v) => set("consent", v)} error={errors.consent} />
                <p className="text-sm text-fg-muted">Read how your information is handled on the <Link href="/privacy" className="link-underline inline-block py-1 text-fg">Privacy page</Link>.</p>
                <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="company">Company</label>
                  <input ref={honeypot} id="company" name="company" tabIndex={-1} autoComplete="off" />
                </div>
              </>
            )}
          </Stage>
        )}
      </div>

      {/* Actions */}
      <div className="mt-12 flex flex-col-reverse gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.7rem] uppercase leading-relaxed tracking-[0.18em] text-fg-muted" data-testid="trust-line">
          {direct
            ? "Nothing is submitted or charged from this page."
            : "Submitting an inquiry does not confirm a booking or require payment."}
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4 self-start sm:self-auto">
          {stage === "details" ? (
            <button type="button" onClick={next} className="link-underline pb-1 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-fg-muted hover:text-fg">Skip for now</button>
          ) : null}
          <button
            type="button"
            onClick={() => (isLast ? void submit() : next())}
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            data-magnetic="0.2"
            className="cta-primary group"
          >
            <span className="cta-fill" aria-hidden />
            <span className="relative">{isLast ? (direct ? "Prepare My Message" : status === "sending" ? "Sending…" : "Send My Inquiry") : "Continue"}</span>
            <Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** The message, ready to send on Instagram (or by email when one is configured). */
function DirectSend({ message, copied, onCopy }: { message: string; copied: boolean; onCopy: () => void }) {
  const ig = site.social.instagram;
  const id = useId();
  return (
    <div className="mt-12 max-w-xl border-t border-line pt-8" data-testid="direct-contact">
      <p className="text-eyebrow">Send it to Chef Ray directly</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        {ig ? (
          <a href={`https://ig.me/m/${ig}`} rel="noopener" target="_blank" data-track="contact:instagram" className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Message @{ig}</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </a>
        ) : null}
        {site.email ? (
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Event inquiry")}&body=${encodeURIComponent(message)}`} data-track="contact:email" className="link-underline pb-1 text-fg">Email {site.email}</a>
        ) : null}
        <button type="button" onClick={onCopy} className="link-underline pb-1 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-fg-muted hover:text-fg">
          {copied ? "Copied" : "Copy message"}
        </button>
      </div>
      <label htmlFor={id} className="text-eyebrow mt-8 block">Your message</label>
      <textarea id={id} readOnly value={message} rows={Math.min(12, message.split("\n").length + 1)} className="field mt-2 text-sm" onFocus={(e) => e.currentTarget.select()} />
    </div>
  );
}

function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-4">
        <input
          id={id}
          type="checkbox"
          data-field="consent"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className="peer sr-only"
        />
        <span aria-hidden className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border transition-colors duration-500 peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent", checked ? "border-accent bg-accent text-[rgb(var(--ink))]" : "border-line group-hover:border-fg/50")}>
          {checked ? <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 6.5l2.5 2.5L10 3.5" /></svg> : null}
        </span>
        <span className="text-fg/85">Chef Ray may contact me about this inquiry.</span>
      </label>
      {error ? <p id={`${id}-err`} className="mt-3 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}

// ── Building blocks ────────────────────────────────────────────────────

function Stage({ title, sub, children, headingRef }: { title: string; sub?: string; children: React.ReactNode; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-h2 max-w-[20ch] outline-none">{title}</h2>
      {sub ? <p className="mt-5 max-w-lg text-fg-muted">{sub}</p> : null}
      <div className="mt-10 space-y-10">{children}</div>
    </div>
  );
}

function FieldHead({ htmlFor, label, optional, as = "label" }: { htmlFor?: string; label: string; optional?: boolean; as?: "label" | "legend" }) {
  const cls = "text-eyebrow";
  return (
    <span className="flex items-baseline justify-between gap-4">
      {as === "label" ? <label htmlFor={htmlFor} className={cls}>{label}</label> : <span className={cls}>{label}</span>}
      {optional ? <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.2em] text-fg-muted">Optional</span> : null}
    </span>
  );
}

type ChoiceOpt = { readonly id: string; readonly label: string; readonly hint?: string };

function Choices({
  field, options, value, onChoose, error, legend, columns, inline, optional,
}: {
  field: string;
  options: readonly ChoiceOpt[];
  value?: string;
  onChoose: (v: string) => void;
  error?: string;
  legend: string;
  columns?: boolean;
  inline?: boolean;
  optional?: boolean;
}) {
  const name = useId();
  return (
    <fieldset className="min-w-0" aria-describedby={error ? `${name}-err` : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-4 w-full"><FieldHead as="legend" label={legend} optional={optional} /></legend>
      <div className={cn(inline ? "flex flex-wrap gap-3" : columns ? "grid border-t border-line sm:grid-cols-2 sm:gap-x-8" : "grid border-t border-line")}>
        {options.map((o, i) => {
          const checked = o.id === value;
          const id = `${name}-${o.id}`;
          return (
            <label
              key={o.id}
              htmlFor={id}
              className={cn(
                "group relative flex cursor-pointer items-center gap-4 transition-colors duration-500",
                inline ? "min-h-11 border px-4 py-2.5 text-[0.95rem]" : "border-b border-line py-4",
                inline && (checked ? "border-accent bg-[rgb(var(--brass)/0.12)] text-fg" : "border-line text-fg/70 hover:border-fg/40 hover:text-fg"),
              )}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={o.id}
                checked={checked}
                data-field={i === 0 ? field : undefined}
                onChange={() => onChoose(o.id)}
                className="peer sr-only"
              />
              {!inline ? (
                <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500", checked ? "border-accent" : "border-line group-hover:border-fg/50")}>
                  {checked ? <span className="h-2.5 w-2.5 rounded-full bg-accent" /> : null}
                </span>
              ) : null}
              <span className={cn(inline ? "" : "font-display text-[1.2rem] leading-snug transition-colors duration-500 md:text-[1.3rem]", !inline && (checked ? "text-fg" : "text-fg/70 group-hover:text-fg"))}>
                {o.label}
              </span>
              <span aria-hidden className="pointer-events-none absolute -inset-x-1 inset-y-0.5 hidden outline outline-1 outline-accent peer-focus-visible:block" />
            </label>
          );
        })}
      </div>
      {error ? <p id={`${name}-err`} className="mt-3 text-sm text-[#d98c88]">{error}</p> : null}
    </fieldset>
  );
}

type TextProps = {
  field: string;
  label: string;
  hint?: string;
  value?: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">;

function Text({ field, label, hint, value, onChange, error, optional, ...rest }: TextProps) {
  const id = useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <FieldHead htmlFor={id} label={label} optional={optional} />
      {hint ? <p id={`${id}-hint`} className="mt-2 text-sm text-fg-muted">{hint}</p> : null}
      <input
        id={id}
        data-field={field}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={described}
        className="field [color-scheme:dark]"
        {...rest}
      />
      {error ? <p id={`${id}-err`} className="mt-2 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}

function TextArea({ field, label, hint, value, onChange, error, optional, rows = 4, placeholder }: { field: string; label: string; hint?: string; value?: string; onChange: (v: string) => void; error?: string; optional?: boolean; rows?: number; placeholder?: string }) {
  const id = useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <FieldHead htmlFor={id} label={label} optional={optional} />
      {hint ? <p id={`${id}-hint`} className="mt-2 text-sm text-fg-muted">{hint}</p> : null}
      <textarea
        id={id}
        data-field={field}
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={described}
        className="field"
      />
      {error ? <p id={`${id}-err`} className="mt-2 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}
