// Phone numbers, shared by the form (inline validation) and the server (the
// gate and the normalised copy the office receives). The phone is the primary
// way Chef Ray replies, so it must be a number that can actually ring.
//
// Accepted: US and Canadian (NANP) numbers in any everyday shape — pasted,
// spaced, dotted, with parentheses, hyphens, a leading 1 or +1, and an
// optional extension ("x12", "ext. 12"). International numbers are accepted
// only in full international form (+ and country code), 8–15 digits.
// Refused: anything too short or long, area codes or exchanges that cannot
// exist (starting 0 or 1), the fictional 555-01xx block, and runs of one digit.

export type Phone =
  | { ok: true; e164: string; display: string; ext?: string; country: "US" | "intl" }
  | { ok: false };

const EXT = /\s*(?:#|x|ext\.?|extension)\s*(\d{1,6})\s*$/i;

export function parsePhone(input: string | undefined | null): Phone {
  if (!input) return { ok: false };
  let raw = String(input).trim();
  if (!raw || raw.length > 40) return { ok: false };
  let ext: string | undefined;
  const m = raw.match(EXT);
  if (m) {
    ext = m[1];
    raw = raw.slice(0, m.index).trim();
  }
  // Only digits, spaces and the usual punctuation; a letter means it isn't a number.
  if (!/^\+?[\d\s().\-–]+$/.test(raw)) return { ok: false };
  const plus = raw.startsWith("+");
  let digits = raw.replace(/\D/g, "");

  // International form, other than +1.
  if (plus && !digits.startsWith("1")) {
    if (digits.length < 8 || digits.length > 15 || /^(\d)\1+$/.test(digits)) return { ok: false };
    return { ok: true, e164: `+${digits}`, display: `+${digits}`, ext, country: "intl" };
  }

  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10) return { ok: false };
  const area = digits.slice(0, 3);
  const exchange = digits.slice(3, 6);
  const line = digits.slice(6);
  if (!/^[2-9]/.test(area) || !/^[2-9]/.test(exchange)) return { ok: false };
  if (/^(\d)\1+$/.test(digits)) return { ok: false };
  if (exchange === "555" && /^01\d\d$/.test(line)) return { ok: false }; // reserved for fiction
  if (area[1] === area[2] && area[1] === "1") return { ok: false }; // N11 service codes (411, 911…)
  return {
    ok: true,
    e164: `+1${digits}`,
    display: `(${area}) ${exchange}-${line}`,
    ext,
    country: "US",
  };
}

/** The number for a `tel:` link, extension included where one was given. */
export const telHref = (p: Extract<Phone, { ok: true }>) => `tel:${p.e164}${p.ext ? `;ext=${p.ext}` : ""}`;

/** A readable number with its extension. */
export const phoneLabel = (p: Extract<Phone, { ok: true }>) => `${p.display}${p.ext ? ` ext. ${p.ext}` : ""}`;
