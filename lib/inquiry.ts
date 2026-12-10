import { menus } from "@/content/menus";
import { places } from "@/content/places";
import { parsePhone, phoneLabel } from "@/lib/phone";

// ─────────────────────────────────────────────────────────────────────────
// The inquiry's vocabulary, shared by the form (homepage and /inquire), the
// API route and the emails. Lead generation directive of 2026-12-09: one
// compact form; the phone is the primary contact and is required; email is
// optional; everything about the event beyond its type is optional.
// ─────────────────────────────────────────────────────────────────────────

type Opt<T extends string = string> = { id: T; label: string };

/** What the visitor would like. Event services first, then requests that are not an event. */
export const services = [
  { id: "dinner", label: "Private dinner" },
  { id: "wedding", label: "Wedding or wedding weekend" },
  { id: "celebration", label: "Celebration or special occasion" },
  { id: "event", label: "Private event or retreat" },
  { id: "destination", label: "Destination dining or travel" },
  { id: "catering", label: "Catering or trays" },
  { id: "lesson", label: "Cooking lesson or class" },
  { id: "gift", label: "Gift experience" },
  { id: "other", label: "Something else" },
  { id: "media", label: "Press or media" },
  { id: "community", label: "Community, school or nonprofit" },
  { id: "partnership", label: "Partnership or collaboration" },
] as const satisfies readonly Opt[];

export type ServiceId = (typeof services)[number]["id"];
export const collabServices: readonly ServiceId[] = ["media", "community", "partnership"];
export const isCollab = (s?: ServiceId) => !!s && collabServices.includes(s);
export const serviceLabel = (s?: string) => services.find((x) => x.id === s)?.label;

// Field messages: each says what is missing and how to fix it.
export const messages = {
  name: "Enter your full name.",
  phone: "Enter a valid phone number, including the area code.",
  email: "Enter a valid email address, such as name@example.com, or leave it blank.",
  service: "Choose the type of experience.",
  date: "Choose a date that hasn't passed, or leave it blank if you're flexible.",
  details: "Briefly describe your request.",
  consent: "Please confirm that Chef Ray may contact you about this inquiry.",
} as const;

// No quotes, brackets, commas or spaces: the address goes into Reply-To headers and HTML.
export const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"'.]{2,}$/;

// ─────────────────────────────────────────────────────────────────────────
// Answer types. The server-side zod schema (lib/inquiry-schema.ts) is
// checked against this type at compile time.
// ─────────────────────────────────────────────────────────────────────────

export type Placement = "home" | "page";

export type Answers = {
  name: string;
  phone: string;
  email?: string;
  service: ServiceId;
  date?: string;
  guests?: string;
  location?: string;
  budget?: string;
  details?: string;
  organization?: string;
  /** the sample menu the visitor came from (a slug in content/menus.ts) */
  menu?: string;
  /** the page the visitor came from */
  sourcePage?: string;
  /** which form: the homepage section or the dedicated page */
  placement?: Placement;
  consent: boolean;
};
export type AnswerKey = keyof Answers;

/** Today in the visitor's (or server's) calendar, as YYYY-MM-DD. */
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

/** The same rules the server applies, for inline validation. */
export function validate(a: Partial<Answers>, { direct = false } = {}): Partial<Record<AnswerKey, string>> {
  const e: Partial<Record<AnswerKey, string>> = {};
  if (!a.name || a.name.trim().length < 2) e.name = messages.name;
  if (!parsePhone(a.phone).ok) e.phone = messages.phone;
  if (a.email?.trim() && !EMAIL.test(a.email.trim())) e.email = messages.email;
  if (!a.service) e.service = messages.service;
  if (a.date && a.date < today()) e.date = messages.date;
  if (isCollab(a.service) && (!a.details || a.details.trim().length < 2)) e.details = messages.details;
  if (!direct && !a.consent) e.consent = messages.consent;
  return e;
}

// ─────────────────────────────────────────────────────────────────────────
// The request in a sentence, and as rows for the office email.
// ─────────────────────────────────────────────────────────────────────────

export function summarize(a: Partial<Answers>): string {
  if (isCollab(a.service)) {
    return `${serviceLabel(a.service)}${a.organization?.trim() ? ` from ${a.organization.trim()}` : ""}.`;
  }
  const lead = ({
    dinner: "A private dinner",
    wedding: "A wedding or wedding weekend",
    celebration: "A celebration",
    event: "A private event or retreat",
    catering: "Catering or trays",
    lesson: "A cooking lesson or class",
    gift: "A gift experience",
    destination: "Destination dining",
    other: "An event",
  } as Partial<Record<ServiceId, string>>)[a.service ?? "other"] ?? "An event";
  const where = a.location?.trim() ? ` in ${a.location.trim()}` : "";
  const when = a.date ? `on ${formatDate(a.date)}` : "";
  const g = a.guests?.trim();
  const guests = g ? `for ${g}${/^\d+$/.test(g) ? (g === "1" ? " guest" : " guests") : ""}` : "";
  const tail = [when, guests].filter(Boolean);
  return `${lead}${where}${tail.length ? `, ${tail.join(", ")}` : ""}.`;
}

export const menuTitle = (slug?: string) => (slug ? menus.find((m) => m.slug === slug)?.title : undefined);

export const NOT_PROVIDED = "Not provided";

/** Every row the office sees, in order, with "Not provided" where the visitor left it blank. */
export function rows(a: Partial<Answers>): { key: string; label: string; value: string; provided: boolean }[] {
  const collab = isCollab(a.service);
  const phone = parsePhone(a.phone);
  const list: [string, string, string | undefined][] = [
    ["service", "Requested service", serviceLabel(a.service)],
    ...(collab ? ([["organization", "Organization", a.organization]] as [string, string, string | undefined][]) : []),
    ["date", "Preferred date", a.date ? formatDate(a.date) : undefined],
    ["guests", "Estimated guests", a.guests],
    ["location", "Event location", a.location],
    ["budget", "Estimated budget", a.budget],
    ["menu", "Sample menu", menuTitle(a.menu)],
    ["details", collab ? "About the request" : "Additional details", a.details],
  ];
  return [
    { key: "name", label: "Name", value: a.name?.trim() || NOT_PROVIDED, provided: !!a.name?.trim() },
    { key: "phone", label: "Phone", value: phone.ok ? phoneLabel(phone) : a.phone?.trim() || NOT_PROVIDED, provided: !!a.phone?.trim() },
    { key: "email", label: "Email", value: a.email?.trim() || NOT_PROVIDED, provided: !!a.email?.trim() },
    ...list.map(([key, label, v]) => ({ key, label, value: v?.trim() || (key === "date" ? "Not provided (flexible or undecided)" : NOT_PROVIDED), provided: !!v?.trim() })),
  ];
}

/** The inquiry as a message the visitor can send Chef Ray directly. */
export function directMessage(a: Partial<Answers>) {
  const phone = parsePhone(a.phone);
  const extra = rows(a).filter((r) => r.provided && !["name", "phone", "email", "service"].includes(r.key));
  const contact = [phone.ok ? phoneLabel(phone) : a.phone?.trim(), a.email?.trim()].filter(Boolean).join(" · ");
  return [
    "Hi Chef Ray, I'd like to plan an event with you.",
    "",
    summarize(a),
    ...extra.filter((r) => !["date", "guests", "location"].includes(r.key) || isCollab(a.service)).map((r) => `${r.label}: ${r.value}`),
    "",
    [a.name?.trim(), contact].filter(Boolean).join(" · "),
  ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}

// ─────────────────────────────────────────────────────────────────────────
// Arrivals from experiences, menus, places, press and community links: the
// service (and menu or town) the visitor already chose by clicking.
// ─────────────────────────────────────────────────────────────────────────

const serviceAliases: Record<string, ServiceId> = {
  // the service ids themselves
  ...Object.fromEntries(services.map((s) => [s.id, s.id])),
  // experience slugs (content/experiences.ts)
  "private-table": "dinner",
  celebrations: "celebration",
  "cooking-with-ray": "lesson",
  "beyond-the-usual-table": "destination",
  "private-events": "event",
  weddings: "wedding",
  "destination-dining": "destination",
  classes: "lesson",
  class: "lesson",
  "gift-certificate": "gift",
  // intents (press, community and partner links)
  "media-kit": "media",
  education: "community",
  collaboration: "partnership",
  // links from earlier versions of the site
  "the-private-table": "dinner",
  "the-occasion": "celebration",
  "the-kitchen-lessons": "lesson",
  "the-island-and-the-water": "destination",
};

/** A short note that starts the details box for requests that name their subject. */
const detailsByIntent: Record<string, string> = {
  "media-kit": "A request for the media kit.",
  education: "A school, culinary program or mentoring request.",
};

export const resolveService = (v?: string | null): ServiceId | undefined => (v ? serviceAliases[v] : undefined);
const safePath = (p?: string | null) => (p && /^\/[A-Za-z0-9\-/#]*$/.test(p) && p.length < 120 ? p : undefined);

export function prefillFromParams(q: URLSearchParams): Partial<Answers> {
  const out: Partial<Answers> = {};
  const intent = q.get("intent");
  const service = resolveService(q.get("service")) ?? resolveService(intent) ?? resolveService(q.get("experience")) ?? resolveService(q.get("form"));
  if (service) out.service = service;
  if (intent && detailsByIntent[intent]) out.details = detailsByIntent[intent];
  const menu = q.get("menu");
  const sample = menu ? menus.find((m) => m.slug === menu) : undefined;
  if (sample) {
    out.menu = sample.slug;
    out.service ??= "dinner";
  }
  const place = q.get("location");
  const p = place ? places.find((x) => x.slug === place) : undefined;
  if (p) out.location = p.name;
  const from = safePath(q.get("from"));
  if (from) out.sourcePage = from;
  return out;
}

export { safePath };
