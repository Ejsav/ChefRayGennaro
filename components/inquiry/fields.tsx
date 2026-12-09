"use client";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { Arrow } from "@/components/ui/Cta";
import { site } from "@/lib/site";

// Form building blocks shared by the inquiry forms: permanently visible
// labels, accurate Optional tags, hints and errors wired to the control with
// aria-describedby, and the brand's underlined field style.

const ERR = "mt-2 text-sm text-[#e3a19d]";

export function FieldHead({ htmlFor, label, optional, as = "label" }: { htmlFor?: string; label: string; optional?: boolean; as?: "label" | "legend" }) {
  const cls = "text-eyebrow text-fg/85";
  return (
    <span className="flex items-baseline justify-between gap-4">
      {as === "label" ? <label htmlFor={htmlFor} className={cls}>{label}</label> : <span className={cls}>{label}</span>}
      {optional ? <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.2em] text-fg-muted">Optional</span> : null}
    </span>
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

export function Text({ field, label, hint, value, onChange, error, optional, ...rest }: TextProps) {
  const id = useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <FieldHead htmlFor={id} label={label} optional={optional} />
      <input
        id={id}
        name={field}
        data-field={field}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={!optional || undefined}
        aria-describedby={described}
        className="field [color-scheme:dark]"
        {...rest}
      />
      {hint ? <p id={`${id}-hint`} className="mt-2 text-[0.8rem] text-fg-muted">{hint}</p> : null}
      {error ? <p id={`${id}-err`} className={ERR}>{error}</p> : null}
    </div>
  );
}

export function TextArea({ field, label, hint, value, onChange, onBlur, error, optional, rows = 4, placeholder }: { field: string; label: string; hint?: string; value?: string; onChange: (v: string) => void; onBlur?: () => void; error?: string; optional?: boolean; rows?: number; placeholder?: string }) {
  const id = useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <FieldHead htmlFor={id} label={label} optional={optional} />
      <textarea
        id={id}
        name={field}
        data-field={field}
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-required={!optional || undefined}
        aria-describedby={described}
        className="field"
      />
      {hint ? <p id={`${id}-hint`} className="mt-2 text-[0.8rem] text-fg-muted">{hint}</p> : null}
      {error ? <p id={`${id}-err`} className={ERR}>{error}</p> : null}
    </div>
  );
}

export function Select({ field, label, value, onChange, onBlur, error, optional, placeholder, groups }: {
  field: string;
  label: string;
  value?: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  error?: string;
  optional?: boolean;
  placeholder: string;
  groups: { label: string; options: readonly { id: string; label: string }[] }[];
}) {
  const id = useId();
  return (
    <div>
      <FieldHead htmlFor={id} label={label} optional={optional} />
      <select
        id={id}
        name={field}
        data-field={field}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-required={!optional || undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn("field [color-scheme:dark]", !value && "text-fg/45")}
      >
        <option value="" disabled>{placeholder}</option>
        {groups.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </optgroup>
        ))}
      </select>
      {error ? <p id={`${id}-err`} className={ERR}>{error}</p> : null}
    </div>
  );
}

export function Consent({ checked, onChange, error, children }: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-4">
        <input
          id={id}
          type="checkbox"
          name="consent"
          data-field="consent"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-required
          aria-describedby={error ? `${id}-err` : undefined}
          className="peer sr-only"
        />
        <span aria-hidden className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent", checked ? "border-accent bg-accent text-[rgb(var(--ink))]" : error ? "border-[#c4625f]" : "border-fg/35 group-hover:border-fg/60")}>
          {checked ? <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 6.5l2.5 2.5L10 3.5" /></svg> : null}
        </span>
        <span className="text-[0.95rem] leading-relaxed text-fg/85">{children}</span>
      </label>
      {error ? <p id={`${id}-err`} className={ERR}>{error}</p> : null}
    </div>
  );
}

export function PrimaryButton({ children, busy, type = "submit", onClick }: { children: React.ReactNode; busy?: boolean; type?: "submit" | "button"; onClick?: () => void }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={busy}
      aria-busy={busy || undefined}
      className="cta-primary cta-solid group w-full justify-between sm:w-auto"
    >
      <span className="cta-fill" aria-hidden />
      <span className="relative">{children}</span>
      <Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
    </button>
  );
}

/** The message, ready to send on Instagram (or by email when one is configured). */
export function DirectSend({ message, copied, onCopy }: { message: string; copied: boolean; onCopy: () => void }) {
  const ig = site.social.instagram;
  const id = useId();
  return (
    <div className="mt-10 border-t border-line pt-8" data-testid="direct-contact">
      <p className="text-eyebrow">Send it to Chef Ray directly</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        {ig ? (
          <a href={`https://ig.me/m/${ig}`} rel="noopener" target="_blank" data-track="contact:instagram" className="cta-primary group">
            <span className="cta-fill" aria-hidden /><span className="relative">Message @{ig}</span><Arrow className="relative transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
          </a>
        ) : null}
        {site.email ? (
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(message)}`} data-track="contact:email" className="link-underline pb-1 text-fg">Email {site.email}</a>
        ) : null}
        <button type="button" onClick={onCopy} className="link-underline min-h-11 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-fg-muted hover:text-fg">
          {copied ? "Copied" : "Copy message"}
        </button>
      </div>
      <label htmlFor={id} className="text-eyebrow mt-8 block">Your message</label>
      <textarea id={id} readOnly value={message} rows={Math.min(10, message.split("\n").length + 1)} className="field mt-2 text-sm" onFocus={(e) => e.currentTarget.select()} />
    </div>
  );
}
