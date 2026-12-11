// Where serious clients come from. On every visit we keep the first touch
// (30 days, localStorage) and the current session's touch. Both travel with an
// inquiry so the office can see that a request began on Instagram, a
// concierge's link, a Google search or a private invitation.

export type Touch = {
  ts: number;
  landing: string;
  referrer?: string;
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
};

const FIRST = "rg:first-touch";
const SESSION = "rg:session-touch";
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

function read(store: Storage, key: string): Touch | null {
  try { return JSON.parse(store.getItem(key) ?? "null") as Touch | null; } catch { return null; }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams(location.search);
  const ref = document.referrer && new URL(document.referrer).origin !== location.origin ? document.referrer : undefined;
  const touch: Touch = {
    ts: Date.now(),
    landing: location.pathname + location.search,
    referrer: ref,
    source: q.get("utm_source") ?? q.get("ref") ?? undefined,
    medium: q.get("utm_medium") ?? undefined,
    campaign: q.get("utm_campaign") ?? undefined,
    content: q.get("utm_content") ?? undefined,
    term: q.get("utm_term") ?? undefined,
  };
  try {
    const first = read(localStorage, FIRST);
    if (!first || Date.now() - first.ts > THIRTY_DAYS) localStorage.setItem(FIRST, JSON.stringify(touch));
    if (!sessionStorage.getItem(SESSION)) sessionStorage.setItem(SESSION, JSON.stringify(touch));
  } catch {}
}

export function getAttribution(): { first: Touch | null; session: Touch | null } {
  if (typeof window === "undefined") return { first: null, session: null };
  try { return { first: read(localStorage, FIRST), session: read(sessionStorage, SESSION) }; } catch { return { first: null, session: null }; }
}

/** Attribution as lines for the office email: where this visitor came from. */
type Maybe = Partial<Touch> | null | undefined;
export function originLines(a?: { first?: Maybe; session?: Maybe } | null) {
  const line = (label: string, t: Maybe) =>
    t && `${label}: ${[t.source, t.medium, t.campaign].filter(Boolean).join(" / ") || "direct"} — landed on ${t.landing ?? "?"}${t.referrer ? ` from ${t.referrer}` : ""}${t.ts ? ` (${new Date(t.ts).toDateString()})` : ""}`;
  return [line("First touch", a?.first), line("This visit", a?.session)].filter(Boolean) as string[];
}

// ── Discovery channel ───────────────────────────────────────────────────────
// Which kind of source a touch came from, so organic search, answer engines
// and the Google Business Profile can be told apart in completed inquiries.
// Derived only from the referrer's host and campaign tags; never personal.
// For the Business Profile, tag its website link with utm_source=google,
// utm_medium=organic, utm_campaign=gbp (docs/discovery/README.md).
export type Channel = "organic_search" | "ai_assistant" | "local_listing" | "social" | "paid" | "email" | "referral" | "direct";

const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|meta\.ai|poe\.com|phind\.com|kagi\.com)$/;
const SEARCH = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|search\.brave\.com|ecosia\.org|startpage\.com|yandex\.[a-z.]+|baidu\.com|qwant\.com)$/;
const SOCIAL = /(^|\.)(instagram\.com|facebook\.com|fb\.com|threads\.net|threads\.com|tiktok\.com|linkedin\.com|lnkd\.in|t\.co|x\.com|twitter\.com|pinterest\.[a-z.]+|youtube\.com|youtu\.be|reddit\.com|nextdoor\.com)$/;

const hostOf = (u?: string) => {
  try { return u ? new URL(u).hostname.toLowerCase() : ""; } catch { return ""; }
};

export function classifyChannel(t?: Partial<Touch> | null): Channel {
  if (!t) return "direct";
  const medium = (t.medium ?? "").toLowerCase();
  const source = (t.source ?? "").toLowerCase();
  const campaign = (t.campaign ?? "").toLowerCase();
  const host = hostOf(t.referrer);
  if (/^(cpc|ppc|paid|paidsearch|paid_social|display)$/.test(medium)) return "paid";
  if (/^(email|newsletter)$/.test(medium)) return "email";
  if (AI.test(host) || AI.test(source)) return "ai_assistant";
  if (campaign === "gbp" || source === "gbp" || /business[_ ]?profile|google[_ ]?maps/.test(`${source} ${campaign}`) || host === "maps.google.com") return "local_listing";
  if (SEARCH.test(host) || medium === "organic") return "organic_search";
  if (SOCIAL.test(host) || medium === "social" || SOCIAL.test(source) || /^(instagram|ig|facebook|fb|threads|tiktok)$/.test(source)) return "social";
  if (host || source) return "referral";
  return "direct";
}

export const channelLabel: Record<Channel, string> = {
  organic_search: "Organic search",
  ai_assistant: "AI assistant",
  local_listing: "Google Business Profile",
  social: "Social",
  paid: "Paid",
  email: "Email",
  referral: "Referral",
  direct: "Direct",
};

/** A landing page as a bare path: no query string, so nothing a link carried leaves the site. */
export const landingPath = (t?: Partial<Touch> | null) => (t?.landing ? t.landing.split(/[?#]/)[0] || "/" : undefined);
