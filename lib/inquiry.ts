import { menus } from "@/content/menus";
import { places } from "@/content/places";

// ─────────────────────────────────────────────────────────────────────────
// The inquiry's vocabulary, shared by the three-stage client (questions,
// options, summary) and the API route (validation, the email to the office).
// Revised in the copy and conversion pass of 2026-12-09.
// ─────────────────────────────────────────────────────────────────────────

type Opt<T extends string = string> = { id: T; label: string; hint?: string };

// Who is writing. Hosting is assumed; the visitor can say otherwise in the
// optional details. A collaboration (press, community, partners, education)
// takes its own short path.
export const roles = [
  { id: "host", label: "I'm hosting" },
  { id: "someone", label: "I'm planning it for someone else" },
  { id: "planner", label: "I'm a planner or venue" },
  { id: "collaboration", label: "Press, community or a collaboration" },
] as const satisfies readonly Opt[];

// The experience. Labels are what a host would call it.
export const forms = [
  { id: "dinner", label: "Private dinner" },
  { id: "celebration", label: "Celebration or special occasion" },
  { id: "lesson", label: "Private cooking lesson" },
  { id: "catering", label: "Catering or trays" },
  { id: "gift", label: "A gift experience" },
  { id: "destination", label: "Destination or unusual setting" },
  { id: "other", label: "Something else" },
] as const satisfies readonly Opt[];

export const dateOptions = [
  { id: "exact", label: "I have a date" },
  { id: "flexible", label: "My dates are flexible" },
  { id: "exploring", label: "Just exploring" },
] as const satisfies readonly Opt[];

export const budgetOptions = [
  { id: "range", label: "I have a range in mind" },
  { id: "guidance", label: "I'd like guidance" },
  { id: "private", label: "Prefer not to say" },
] as const satisfies readonly Opt[];

export const isCollab = (a: Partial<Answers>) => a.role === "collaboration";

// Field messages: each says what is missing and how to fix it.
export const messages = {
  required: "Please complete this field.",
  role: "Choose who is reaching out.",
  form: "Choose the kind of experience you have in mind.",
  location: "Enter the town or area where the event will take place.",
  dateMode: "Choose one: a date, flexible dates or just exploring.",
  date: "Choose a date that hasn't passed, or select flexible dates.",
  guests: "Enter an estimated number of guests.",
  name: "Enter your name.",
  email: "Enter a valid email address, such as name@example.com.",
  consent: "Please confirm that Chef Ray may contact you about this inquiry.",
  organisation: "Enter the organization or project name.",
  project: "Briefly describe what you have in mind.",
} as const;

// ─────────────────────────────────────────────────────────────────────────
// Answer types. The server-side zod schema (lib/inquiry-schema.ts) is
// checked against this type at compile time.
// ─────────────────────────────────────────────────────────────────────────

type Id<T extends readonly { id: string }[]> = T[number]["id"];

export type Answers = {
  role: Id<typeof roles>;
  form?: Id<typeof forms>;
  location?: string;
  dateMode?: Id<typeof dateOptions>;
  date?: string;
  guests?: string;
  occasion?: string;
  dietary?: string;
  budget?: Id<typeof budgetOptions>;
  budgetRange?: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  // Collaboration fast path
  organisation?: string;
  project?: string;
  proposedDates?: string;
  /** the sample menu the visitor came from (a slug in content/menus.ts) */
  menu?: string;
  /** the page the visitor pressed "Request a Quote" on */
  sourcePage?: string;
  consent: boolean;
};
export type AnswerKey = keyof Answers;

/** Today in the visitor's (or server's) calendar, as YYYY-MM-DD. */
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// ─────────────────────────────────────────────────────────────────────────
// The request, in a sentence: shown on the review screen and used as the
// subject line of the email the office receives.
// ─────────────────────────────────────────────────────────────────────────

const label = <T extends readonly { id: string; label: string }[]>(o: T, id?: string) => o.find((x) => x.id === id)?.label;

export function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function summarize(a: Partial<Answers>): string {
  if (isCollab(a)) {
    return `A collaboration${a.organisation?.trim() ? ` with ${a.organisation.trim()}` : ""}${a.proposedDates?.trim() ? `, ${a.proposedDates.trim()}` : ""}.`;
  }
  const lead = {
    dinner: "A private dinner",
    celebration: "A celebration",
    lesson: "A private cooking lesson",
    destination: "A destination or unusual setting",
    catering: "Catering or trays",
    gift: "A gift experience",
    other: "An event",
  }[a.form ?? "other"];
  const where = a.location?.trim() ? ` in ${a.location.trim()}` : "";
  const when =
    a.dateMode === "exact" && a.date ? `on ${formatDate(a.date)}` :
    a.dateMode === "flexible" ? "flexible dates" :
    a.dateMode === "exploring" ? "just exploring" : "";
  const g = a.guests?.trim();
  const guests = g ? `for ${g}${/^\d+$/.test(g) ? (g === "1" ? " guest" : " guests") : ""}` : "";
  const tail = [when, guests].filter(Boolean);
  return `${lead}${where}${tail.length ? `, ${tail.join(", ")}` : ""}.`;
}

export const menuTitle = (slug?: string) => (slug ? menus.find((m) => m.slug === slug)?.title : undefined);

/** Human-readable rows for the review screen and the office email. */
export function details(a: Partial<Answers>): { key: AnswerKey; label: string; value: string }[] {
  const collab = isCollab(a);
  const rows: { key: AnswerKey; label: string; value: string | undefined }[] = collab
    ? [
        { key: "role", label: "Reaching out", value: label(roles, a.role) },
        { key: "organisation", label: "Organization or project", value: a.organisation },
        { key: "project", label: "Brief description", value: a.project },
        { key: "proposedDates", label: "Proposed dates", value: a.proposedDates },
        { key: "location", label: "Location", value: a.location },
      ]
    : [
        { key: "form", label: "Experience", value: label(forms, a.form) },
        { key: "menu", label: "Sample menu", value: menuTitle(a.menu) },
        { key: "dateMode", label: "Date", value: a.dateMode === "exact" ? formatDate(a.date) : label(dateOptions, a.dateMode) },
        { key: "location", label: "Location", value: a.location },
        { key: "guests", label: "Guests", value: a.guests },
        { key: "role", label: "Planning for", value: a.role && a.role !== "host" ? label(roles, a.role) : undefined },
        { key: "occasion", label: "Occasion", value: a.occasion },
        { key: "dietary", label: "Food and dietary needs", value: a.dietary },
        { key: "budget", label: "Budget", value: a.budget === "range" && a.budgetRange?.trim() ? `${label(budgetOptions, a.budget)}: ${a.budgetRange.trim()}` : label(budgetOptions, a.budget) },
      ];
  rows.push(
    { key: "name", label: "Name", value: a.name },
    { key: "email", label: "Email", value: a.email },
    { key: "phone", label: "Phone", value: a.phone },
  );
  if (!collab) rows.push({ key: "notes", label: "Notes", value: a.notes });
  return rows.filter((r): r is { key: AnswerKey; label: string; value: string } => !!r.value && r.value.trim() !== "");
}

/** The email the office receives for an inquiry. */
export function officeEmail(a: Partial<Answers>, ref: string, origin: string[] = []) {
  const summary = summarize(a);
  return {
    subject: `${ref} · ${a.name ?? ""} · ${summary}`.slice(0, 200),
    text: [
      summary,
      "",
      ...details(a).map((r) => `${r.label}: ${r.value}`),
      "",
      `Consent to be contacted about this inquiry: ${a.consent ? "given" : "not given"}`,
      ...(a.sourcePage ? [`Sent from: ${a.sourcePage}`] : []),
      "",
      "— Origin —",
      ...(origin.length ? origin : ["No attribution captured"]),
      "",
      `Reference: ${ref}`,
    ].join("\n"),
  };
}

/** The inquiry as a message the visitor can send Chef Ray directly. */
export function directMessage(a: Partial<Answers>) {
  const rows = details(a).filter((r) => !["name", "email", "phone"].includes(r.key));
  const contact = [a.email?.trim(), a.phone?.trim()].filter(Boolean).join(" · ");
  return [
    `Hi Chef Ray, I'd like to ask about an event.`,
    "",
    summarize(a),
    ...rows.map((r) => `${r.label}: ${r.value}`),
    "",
    a.name?.trim() ? `${a.name.trim()}${contact ? ` (${contact})` : ""}` : contact,
  ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}

// Arrivals from experience, menu and place pages: pre-set the answers the
// visitor has already given by choosing where to click.
const formByExperience: Record<string, Answers["form"]> = {
  "private-table": "dinner",
  celebrations: "celebration",
  "cooking-with-ray": "lesson",
  "beyond-the-usual-table": "destination",
  // the inquiry values themselves
  dinner: "dinner",
  celebration: "celebration",
  lesson: "lesson",
  destination: "destination",
  catering: "catering",
  gift: "gift",
  "gift-certificate": "gift",
  classes: "lesson",
  // links from earlier versions of the site
  "the-private-table": "dinner",
  "the-occasion": "celebration",
  "the-kitchen-lessons": "lesson",
  "the-island-and-the-water": "destination",
};

// Arrivals that are not an evening at all: press, community and partnership
// requests take the collaboration path, with the subject already named.
const collaborationByIntent: Record<string, string> = {
  media: "A press or media request",
  "media-kit": "A request for the media kit",
  community: "A meal for a fire department or community group",
  education: "A school, culinary program or mentoring request",
  collaboration: "A collaboration",
};

export function prefillFromParams(q: URLSearchParams): Partial<Answers> {
  const out: Partial<Answers> = {};
  const intent = q.get("intent");
  if (intent && collaborationByIntent[intent]) {
    out.role = "collaboration";
    out.project = collaborationByIntent[intent];
    const from = q.get("from");
    if (from && /^\/[a-z0-9\-/#]*$/i.test(from) && from.length < 120) out.sourcePage = from;
    return out;
  }
  const exp = q.get("experience") ?? q.get("form");
  if (exp && formByExperience[exp]) out.form = formByExperience[exp];
  const menu = q.get("menu");
  const sample = menu ? menus.find((m) => m.slug === menu) : undefined;
  if (sample) {
    out.menu = sample.slug;
    out.form ??= "dinner";
  }
  const place = q.get("location");
  const p = place ? places.find((x) => x.slug === place) : undefined;
  if (p) out.location = p.name;
  const from = q.get("from");
  if (from && /^\/[a-z0-9\-/#]*$/i.test(from) && from.length < 120) out.sourcePage = from;
  return out;
}
