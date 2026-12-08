"use client";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  budgetOptions, dateOptions, details, forms, isCollab, messages, prefillFromParams, roles, summarize, today,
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
// The inquiry as a conversation, in the copy deck's exact order (13. INQUIRE):
// who, what, where, when, how many, the occasion, food, budget, contact,
// anything else, then a review with consent. A collaboration takes the fast
// path. Letter keys choose, Enter continues, progress is kept as a draft on
// this device, and nothing is called "received" until the server confirms a
// channel a person reads has accepted it (lib/leads.ts).
// ─────────────────────────────────────────────────────────────────────────

type A = Partial<Answers>;
type StepId = "role" | "form" | "where" | "date" | "guests" | "occasion" | "food" | "budget" | "opportunity" | "contact" | "notes" | "review";

const STEPS: { id: StepId; show: (a: A) => boolean; auto?: AnswerKey }[] = [
  { id: "role", show: () => true, auto: "role" },
  { id: "form", show: (a) => !isCollab(a), auto: "form" },
  { id: "where", show: (a) => !isCollab(a) },
  { id: "date", show: (a) => !isCollab(a) },
  { id: "guests", show: (a) => !isCollab(a) },
  { id: "occasion", show: (a) => !isCollab(a) },
  { id: "food", show: (a) => !isCollab(a) },
  { id: "budget", show: (a) => !isCollab(a) },
  { id: "opportunity", show: isCollab },
  { id: "contact", show: () => true },
  { id: "notes", show: (a) => !isCollab(a) },
  { id: "review", show: () => true },
];

// Which step owns which answer: used to route errors and "Edit" links back.
const ownerOf = (key: string, a: A): StepId | undefined => {
  if (isCollab(a) && (key === "organisation" || key === "project" || key === "proposedDates" || key === "location")) return "opportunity";
  return ({
    role: "role", form: "form", location: "where", dateMode: "date", date: "date", guests: "guests", occasion: "occasion",
    dietary: "food", budget: "budget", budgetRange: "budget", name: "contact", email: "contact", phone: "contact", notes: "notes", consent: "review",
  } as Partial<Record<string, StepId>>)[key];
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stepErrors(id: StepId, a: A): Partial<Record<AnswerKey, string>> {
  const e: Partial<Record<AnswerKey, string>> = {};
  const blank = (v?: string, min = 2) => !v || v.trim().length < min;
  if (id === "role" && !a.role) e.role = messages.required;
  if (id === "form" && !a.form) e.form = messages.required;
  if (id === "where" && blank(a.location)) e.location = messages.required;
  if (id === "date") {
    if (!a.dateMode) e.dateMode = messages.required;
    else if (a.dateMode === "exact" && (!a.date || a.date < today())) e.date = messages.date;
  }
  if (id === "guests" && blank(a.guests, 1)) e.guests = messages.required;
  if (id === "opportunity") {
    if (blank(a.organisation)) e.organisation = messages.required;
    if (blank(a.project)) e.project = messages.required;
  }
  if (id === "contact") {
    if (blank(a.name)) e.name = messages.required;
    if (!a.email || !EMAIL.test(a.email.trim())) e.email = messages.email;
  }
  if (id === "review" && !a.consent) e.consent = messages.consent;
  return e;
}

const DRAFT = "rg:inquiry-draft";
type Draft = { answers: A; step: StepId; ts: number };

export function Concierge() {
  const [answers, setAnswers] = useState<A>({});
  const [stepId, setStepId] = useState<StepId>("role");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [ref, setRef] = useState("");
  const [resume, setResume] = useState<Draft | null>(null);
  const [invite, setInvite] = useState<{ token: string; name: string | null } | null>(null);
  const touched = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const autoTimer = useRef<number>(0);
  const submission = useRef("");

  const visible = useMemo(() => STEPS.filter((s) => s.show(answers)), [answers]);
  const index = Math.max(0, visible.findIndex((s) => s.id === stepId));
  const step = visible[index] ?? visible[0]!;
  const isLast = step.id === "review";
  const collab = isCollab(answers);

  // Arrival: URL prefill (experiences, menus, places, invitations) or a saved draft.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const pre = prefillFromParams(q);
    const token = q.get("invite");
    if (token) setInvite({ token, name: peekInviteName(token) });
    if (Object.keys(pre).length) { setAnswers(pre); return; }
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT) ?? "null") as Draft | null;
      if (d && Date.now() - d.ts < 14 * 864e5 && Object.keys(d.answers).length > 1) setResume(d);
    } catch {}
  }, []);

  // Keep a draft on this device as they go (never the consent).
  useEffect(() => {
    if (!touched.current || status === "sent") return;
    try { localStorage.setItem(DRAFT, JSON.stringify({ answers: { ...answers, consent: undefined }, step: stepId, ts: Date.now() } satisfies Draft)); } catch {}
  }, [answers, stepId, status]);

  // New step: move focus to the question, bring it into view, report it.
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
    track("inquiry_step", { step: stepId, index });
  }, [stepId]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = useCallback(<K extends AnswerKey>(key: K, value: Answers[K] | undefined) => {
    touched.current = true;
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }, []);

  const goTo = (id: StepId) => { setErrors({}); setStepId(id); };

  const next = useCallback((from?: A) => {
    const a = from ?? answers;
    const e = stepErrors(step.id, a);
    if (Object.keys(e).length) {
      setErrors(e);
      const first = Object.keys(e)[0];
      rootRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    const steps = STEPS.filter((s) => s.show(a));
    const i = steps.findIndex((s) => s.id === step.id);
    const n = steps[i + 1];
    if (n) goTo(n.id);
  }, [answers, step.id]);

  const back = () => { const p = visible[index - 1]; if (p) goTo(p.id); };

  // Pure single-choice steps advance on their own after a choice by pointer or
  // letter key, never on arrow-key browsing, which would yank focus away.
  const choose = (key: AnswerKey, value: string, advance: boolean) => {
    set(key, value as never);
    window.clearTimeout(autoTimer.current);
    if (advance && step.auto === key) {
      const a = { ...answers, [key]: value };
      autoTimer.current = window.setTimeout(() => next(a), 380);
    }
  };

  async function submit() {
    if (status === "sending") return; // a second press while the first is in flight
    const e = stepErrors("review", answers);
    if (Object.keys(e).length) { setErrors(e); rootRef.current?.querySelector<HTMLElement>('[data-field="consent"]')?.focus(); return; }
    if (honeypot.current?.value) { setStatus("sent"); return; }
    setStatus("sending");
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
        setErrors(body.errors);
        const owner = ownerOf(Object.keys(body.errors)[0] ?? "", answers);
        if (owner) setStepId(owner);
        return;
      }
      if (!res.ok || !body.ok) { setStatus("failed"); return; }
      setRef(body.ref ?? "");
      setStatus("sent");
      track("inquiry_submit", { form: answers.form ?? "collaboration", role: answers.role, invited: !!invite });
      try { localStorage.removeItem(DRAFT); } catch {}
    } catch {
      setStatus("failed");
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const t = e.target as HTMLElement;
    const typing = t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && !["radio", "checkbox"].includes((t as HTMLInputElement).type));
    if (e.key === "Enter" && !e.shiftKey && t.tagName !== "TEXTAREA" && t.tagName !== "BUTTON" && t.tagName !== "A" && (t as HTMLInputElement).type !== "checkbox") {
      e.preventDefault();
      if (isLast) void submit(); else next();
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey || !/^[a-z]$/i.test(e.key)) return;
    const group = rootRef.current?.querySelector<HTMLElement>("[data-letters]");
    const option = group?.querySelectorAll<HTMLInputElement>("input[type=radio]")[e.key.toLowerCase().charCodeAt(0) - 97];
    if (option) { e.preventDefault(); option.focus(); option.dataset.viaLetter = "1"; option.click(); }
  };

  // ── Received (only after the server confirmed delivery) ─────────────
  if (status === "sent") {
    return (
      <div role="status" className="animate-[fade-up_1s_var(--ease-out-expo)_both]">
        <p className="text-eyebrow flex items-center gap-4"><span aria-hidden className="h-px w-10 bg-accent" />Received</p>
        <h2 className="text-h1 mt-8 max-w-[16ch]">Your inquiry <span className="italic text-accent">is in.</span></h2>
        <p className="text-lead mt-8 max-w-lg">
          Thank you for telling us about your gathering. Keep this reference number for your records: <span className="whitespace-nowrap font-medium text-fg">{ref}</span>.
        </p>
        <p className="mt-6 max-w-lg text-fg-muted">Submitting an inquiry does not confirm availability or a booking. We&apos;ll respond using the details you provided.</p>
        <div className="mt-12">
          <Link href="/" className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Back to home</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  }

  // ── Not confirmed: nothing was received, nothing is held ─────────────
  if (status === "failed") {
    return (
      <div role="alert" className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
        <h2 className="text-h1 max-w-[16ch]">We couldn&apos;t send <span className="italic text-accent">that yet.</span></h2>
        <p className="text-lead mt-8 max-w-lg">Your inquiry wasn&apos;t confirmed. Please try again. We haven&apos;t made any booking or held your date.</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button type="button" onClick={() => void submit()} className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Try again</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </button>
        </div>
        <DirectContact />
      </div>
    );
  }

  // ── Resume a draft ───────────────────────────────────────────────────
  if (resume) {
    return (
      <div className="animate-[fade-up_900ms_var(--ease-out-expo)_both]">
        <p className="text-eyebrow">Welcome back</p>
        <h2 className="text-h2 mt-6 max-w-[20ch]">You began an inquiry on {new Date(resume.ts).toLocaleDateString("en-US", { month: "long", day: "numeric" })}.</h2>
        <p className="mt-6 max-w-lg font-display text-xl italic text-fg/80">&ldquo;{summarize(resume.answers)}&rdquo;</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button type="button" onClick={() => { touched.current = true; setAnswers(resume.answers); setStepId(resume.step); setResume(null); }} className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Continue</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </button>
          <button type="button" onClick={() => { try { localStorage.removeItem(DRAFT); } catch {} setResume(null); }} className="link-underline pb-1 text-[0.74rem] font-medium uppercase tracking-[0.26em] text-fg-muted hover:text-fg">
            Start again
          </button>
        </div>
      </div>
    );
  }

  // ── The conversation ─────────────────────────────────────────────────
  const progress = visible.length > 1 ? index / (visible.length - 1) : 0;

  return (
    <div ref={rootRef} onKeyDown={onKeyDown}>
      <div className="flex items-center justify-between gap-6 text-[0.66rem] uppercase tracking-[0.26em] text-fg-muted">
        <span aria-live="polite">
          <span className="text-fg">{String(index + 1).padStart(2, "0")}</span> / {String(visible.length).padStart(2, "0")}
          <span className="sr-only">: step {index + 1} of {visible.length}</span>
        </span>
        {index > 0 ? (
          <button type="button" onClick={back} className="group flex h-11 items-center gap-3 hover:text-fg">
            <Arrow className="rotate-180 transition-transform duration-700 ease-out-expo group-hover:-translate-x-1" /> Back
          </button>
        ) : <span className="h-11" />}
      </div>
      <div aria-hidden className="mt-3 h-px bg-line">
        <div className="h-px origin-left bg-accent transition-transform duration-1000 ease-out-expo" style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }} />
      </div>

      {index === 0 && invite?.name ? (
        <p className="mt-10 font-display text-xl italic text-accent animate-[fade-up_900ms_var(--ease-out-expo)_both]">Welcome, {invite.name}.</p>
      ) : null}

      <div key={step.id} className="mt-12 animate-[fade-up_800ms_var(--ease-out-expo)_both] md:mt-16">
        {step.id === "role" && (
          <Question headingRef={headingRef} title="First, who's reaching out?">
            <Choices field="role" options={roles} value={answers.role} onChoose={(v, adv) => choose("role", v, adv)} error={errors.role} letters />
          </Question>
        )}

        {step.id === "form" && (
          <Question headingRef={headingRef} title="What are you thinking about?">
            <Choices field="form" options={forms} value={answers.form} onChoose={(v, adv) => choose("form", v, adv)} error={errors.form} letters />
          </Question>
        )}

        {step.id === "where" && (
          <Question headingRef={headingRef} title="Where would it happen?" sub="A town or general location is enough for now. No street address needed yet.">
            <Text field="location" label="Town or general location" value={answers.location} onChange={(v) => set("location", v)} error={errors.location} autoComplete="address-level2" />
          </Question>
        )}

        {step.id === "date" && (
          <Question headingRef={headingRef} title="Do you have a date in mind?" sub="If you have a date, select it below.">
            <Choices field="dateMode" options={dateOptions} value={answers.dateMode} onChoose={(v) => choose("dateMode", v, false)} error={errors.dateMode} letters />
            {answers.dateMode === "exact" ? (
              <Text field="date" label="The date" type="date" value={answers.date} onChange={(v) => set("date", v)} error={errors.date} min={today()} />
            ) : null}
          </Question>
        )}

        {step.id === "guests" && (
          <Question headingRef={headingRef} title="How many people would gather?" sub="An estimate is fine.">
            <Text field="guests" label="Number of people" value={answers.guests} onChange={(v) => set("guests", v)} error={errors.guests} inputMode="text" />
          </Question>
        )}

        {step.id === "occasion" && (
          <Question headingRef={headingRef} title="Tell us a little about the occasion." sub="What are you celebrating? What should the evening feel like?">
            <TextArea field="occasion" label="The occasion" value={answers.occasion} onChange={(v) => set("occasion", v)} optional rows={5} />
          </Question>
        )}

        {step.id === "food" && (
          <Question headingRef={headingRef} title="Any food preferences or dietary needs we should know?" sub="Share allergies, restrictions and favorite foods. We will discuss safe accommodations separately.">
            <TextArea field="dietary" label="Food preferences and dietary needs" value={answers.dietary} onChange={(v) => set("dietary", v)} optional rows={4} />
          </Question>
        )}

        {step.id === "budget" && (
          <Question headingRef={headingRef} title="Is there a budget range you'd like us to keep in mind?" sub="Optional. It helps us understand what you're planning, not lock you into a package.">
            <Choices field="budget" options={budgetOptions} value={answers.budget} onChoose={(v) => choose("budget", v, false)} letters />
            {answers.budget === "range" ? (
              <Text field="budgetRange" label="Your range" value={answers.budgetRange} onChange={(v) => set("budgetRange", v)} optional />
            ) : null}
          </Question>
        )}

        {step.id === "opportunity" && (
          <Question headingRef={headingRef} title="What's the opportunity?">
            <Text field="organisation" label="Organization or project" value={answers.organisation} onChange={(v) => set("organisation", v)} error={errors.organisation} autoComplete="organization" />
            <TextArea field="project" label="Brief description" value={answers.project} onChange={(v) => set("project", v)} error={errors.project} rows={5} />
            <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
              <Text field="proposedDates" label="Proposed dates" value={answers.proposedDates} onChange={(v) => set("proposedDates", v)} optional />
              <Text field="location" label="Location" value={answers.location} onChange={(v) => set("location", v)} optional />
            </div>
          </Question>
        )}

        {step.id === "contact" && (
          <Question headingRef={headingRef} title="Who can we get back to?" sub="We'll use this information only to respond to your request and follow up about your inquiry.">
            <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
              <Text field="name" label={collab ? "Contact name" : "Name"} value={answers.name} onChange={(v) => set("name", v)} error={errors.name} autoComplete="name" />
              <Text field="email" label="Email" type="email" value={answers.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" inputMode="email" />
              <Text field="phone" label="Phone" type="tel" value={answers.phone} onChange={(v) => set("phone", v)} autoComplete="tel" optional />
            </div>
            <p className="text-sm text-fg-muted">See our <Link href="/privacy" className="link-underline inline-block py-1 text-fg">Privacy page</Link>.</p>
          </Question>
        )}

        {step.id === "notes" && (
          <Question headingRef={headingRef} title="Anything else?" sub="You can add notes about the venue, timing, accessibility or anything we haven't asked.">
            <TextArea field="notes" label="Notes" value={answers.notes} onChange={(v) => set("notes", v)} optional rows={5} />
          </Question>
        )}

        {step.id === "review" && (
          <Question headingRef={headingRef} title="Here's what you told us." sub="Check the details before sending. You can edit anything.">
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] italic leading-snug text-fg">&ldquo;{summarize(answers)}&rdquo;</p>
            <dl className="border-t border-line">
              {details(answers).map((r) => (
                <div key={r.key} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr_auto]">
                  <dt className="text-[0.66rem] uppercase tracking-[0.24em] text-fg-muted">{r.label}</dt>
                  <dd className="col-span-2 row-start-2 whitespace-pre-line break-words text-fg sm:col-span-1 sm:row-start-auto">{r.value}</dd>
                  <dd className="col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto">
                    {ownerOf(r.key, answers) ? (
                      <button type="button" onClick={() => goTo(ownerOf(r.key, answers)!)} className="link-underline inline-flex min-h-6 items-center text-[0.66rem] uppercase tracking-[0.24em] text-accent">
                        Edit<span className="sr-only"> {r.label}</span>
                      </button>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
            <Consent checked={!!answers.consent} onChange={(v) => set("consent", v)} error={errors.consent} />
            <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input ref={honeypot} id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
          </Question>
        )}
      </div>

      {/* Actions */}
      <div className="mt-14 flex flex-col-reverse gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.66rem] uppercase leading-relaxed tracking-[0.2em] text-fg-muted">
          {isLast
            ? "No payment is collected through this form. Availability, menus and pricing are confirmed separately."
            : <>Press <kbd className="font-body text-fg">Enter ↵</kbd> to continue</>}
        </p>
        <button
          type="button"
          onClick={() => (isLast ? void submit() : next())}
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          data-magnetic="0.2"
          className="cta-primary group shrink-0 self-start sm:self-auto"
        >
          <span className="cta-fill" aria-hidden />
          <span className="relative">{isLast ? (status === "sending" ? "Sending your inquiry..." : collab ? "Send collaboration inquiry" : "Send my inquiry") : "Continue"}</span>
          <Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
        </button>
      </div>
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
        <span className="text-fg/85">I agree to be contacted about this inquiry and understand how my information will be used.</span>
      </label>
      {error ? <p id={`${id}-err`} className="mt-3 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}

// ── Building blocks ────────────────────────────────────────────────────

function Question({ title, sub, children, headingRef }: { title: string; sub?: string; children: React.ReactNode; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-h1 max-w-[18ch] outline-none">{title}</h2>
      {sub ? <p className="mt-6 max-w-lg text-fg-muted">{sub}</p> : null}
      <div className="mt-12 space-y-12">{children}</div>
    </div>
  );
}

type ChoiceOpt = { readonly id: string; readonly label: string; readonly hint?: string };

function Choices({
  field, options, value, onChoose, error, legend, letters, columns, inline,
}: {
  field: string;
  options: readonly ChoiceOpt[];
  value?: string;
  onChoose: (v: string, advance: boolean) => void;
  error?: string;
  legend?: string;
  letters?: boolean;
  columns?: boolean;
  inline?: boolean;
}) {
  const name = useId();
  const pointer = useRef(false);
  return (
    <fieldset className="min-w-0" data-letters={letters ? "" : undefined} aria-describedby={error ? `${name}-err` : undefined}>
      <legend className={legend ? "text-eyebrow mb-5" : "sr-only"}>{legend ?? "Choose one"}</legend>
      <div className={cn(inline ? "flex flex-wrap gap-3" : columns ? "grid gap-x-8 sm:grid-cols-2" : "grid", !inline && "border-t border-line")}>
        {options.map((o, i) => {
          const checked = o.id === value;
          const id = `${name}-${o.id}`;
          return (
            <label
              key={o.id}
              htmlFor={id}
              onPointerDown={() => { pointer.current = true; }}
              className={cn(
                "group relative flex cursor-pointer items-baseline gap-5 transition-colors duration-500",
                inline ? "border px-5 py-3 text-sm" : "border-b border-line py-5",
                inline && (checked ? "border-accent text-fg" : "border-line text-fg/60 hover:text-fg"),
              )}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={o.id}
                checked={checked}
                data-field={i === 0 ? field : undefined}
                onChange={(e) => {
                  const viaLetter = e.currentTarget.dataset.viaLetter === "1";
                  delete e.currentTarget.dataset.viaLetter;
                  onChoose(o.id, pointer.current || viaLetter);
                  pointer.current = false;
                }}
                onClick={(e) => {
                  // Re-choosing the current answer by pointer still advances.
                  if (checked && pointer.current) { onChoose(o.id, true); pointer.current = false; }
                  void e;
                }}
                className="peer sr-only"
              />
              {!inline ? (
                <span aria-hidden className={cn("flex h-6 w-6 shrink-0 items-center justify-center border text-[0.62rem] uppercase transition-colors duration-500", checked ? "border-accent bg-accent text-[rgb(var(--ink))]" : "border-line text-fg-muted group-hover:border-fg/50")}>
                  {letters ? String.fromCharCode(65 + i) : ""}
                </span>
              ) : null}
              <span className="min-w-0">
                <span className={cn(inline ? "" : "block font-display text-[1.35rem] leading-snug transition-colors duration-500 md:text-[1.55rem]", !inline && (checked ? "text-fg" : "text-fg/65 group-hover:text-fg"))}>
                  {checked && !inline ? <span className="italic">{o.label}</span> : o.label}
                </span>
                {o.hint ? <span className="mt-1 block text-sm text-fg-muted">{o.hint}</span> : null}
              </span>
              <span aria-hidden className="pointer-events-none absolute -inset-x-2 inset-y-1 hidden outline outline-1 outline-accent peer-focus-visible:block" />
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
  value?: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">;

function Text({ field, label, value, onChange, error, optional, ...rest }: TextProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-eyebrow">{label}</label>
        {optional ? <span className="text-[0.62rem] uppercase tracking-[0.2em] text-fg-muted">Optional</span> : null}
      </div>
      <input
        id={id}
        data-field={field}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="field [color-scheme:dark]"
        {...rest}
      />
      {error ? <p id={`${id}-err`} className="mt-2 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}

function TextArea({ field, label, value, onChange, error, optional, rows = 4, placeholder, autoFocus }: { field: string; label: string; value?: string; onChange: (v: string) => void; error?: string; optional?: boolean; rows?: number; placeholder?: string; autoFocus?: boolean }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-eyebrow">{label}</label>
        {optional ? <span className="text-[0.62rem] uppercase tracking-[0.2em] text-fg-muted">Optional</span> : null}
      </div>
      <textarea
        id={id}
        data-field={field}
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="field"
      />
      {error ? <p id={`${id}-err`} className="mt-2 text-sm text-[#d98c88]">{error}</p> : null}
    </div>
  );
}

/** The way to reach Ray that never depends on this form's delivery. */
function DirectContact() {
  const ig = site.social.instagram;
  if (!site.email && !ig) return null;
  return (
    <div className="mt-12 max-w-lg border-t border-line pt-8" data-testid="direct-contact">
      <p className="text-eyebrow">Or reach Ray directly</p>
      <ul className="mt-4 space-y-2">
        {site.email ? <li><a href={`mailto:${site.email}`} className="link-underline pb-0.5">{site.email}</a></li> : null}
        {ig ? <li><a href={`https://www.instagram.com/${ig}/`} rel="noopener" target="_blank" className="link-underline pb-0.5">Message @{ig} on Instagram</a></li> : null}
      </ul>
      <p className="mt-4 text-sm text-fg-muted">Your answers are kept on this device, so nothing you wrote is lost.</p>
    </div>
  );
}
