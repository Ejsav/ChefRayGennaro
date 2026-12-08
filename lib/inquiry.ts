import { menus } from "@/content/menus";
import { places } from "@/content/places";

// ─────────────────────────────────────────────────────────────────────────
// The inquiry's vocabulary, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "13. INQUIRE"). Shared by the conversational client (questions, options,
// review) and the API route (validation, the email to the office).
// ─────────────────────────────────────────────────────────────────────────

type Opt<T extends string = string> = { id: T; label: string; hint?: string };

// 1. First, who's reaching out?
export const roles = [
  { id: "host", label: "I'm hosting" },
  { id: "someone", label: "I'm planning for someone else" },
  { id: "planner", label: "I'm a planner or venue" },
  { id: "collaboration", label: "I'm asking about a collaboration" },
] as const satisfies readonly Opt[];

// 2. What are you thinking about?
export const forms = [
  { id: "dinner", label: "A private dinner" },
  { id: "celebration", label: "A celebration" },
  { id: "lesson", label: "Cooking with Ray" },
  { id: "destination", label: "A destination or unusual setting" },
  { id: "catering", label: "Catering or trays" },
  { id: "gift", label: "An evening given as a gift" },
  { id: "other", label: "Something else" },
] as const satisfies readonly Opt[];

// 4. Do you have a date in mind?
export const dateOptions = [
  { id: "exact", label: "Exact date" },
  { id: "flexible", label: "Flexible dates" },
  { id: "exploring", label: "Just exploring" },
] as const satisfies readonly Opt[];

// 8. Is there a budget range you'd like us to keep in mind?
export const budgetOptions = [
  { id: "range", label: "I have a range" },
  { id: "guidance", label: "I'd like guidance" },
  { id: "private", label: "Prefer not to say" },
] as const satisfies readonly Opt[];

export const isCollab = (a: Partial<Answers>) => a.role === "collaboration";

// Field messages, verbatim from the deck's form controls.
export const messages = {
  required: "Please complete this field.",
  email: "Enter a valid email address.",
  date: "Select a future date, or choose flexible dates.",
  consent: "Please complete this field.",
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
    lesson: "Cooking with Ray",
    destination: "A destination or unusual setting",
    catering: "Catering or trays",
    gift: "An evening given as a gift",
    other: "A gathering",
  }[a.form ?? "other"];
  const where = a.location?.trim() ? ` in ${a.location.trim()}` : "";
  const when =
    a.dateMode === "exact" && a.date ? `on ${formatDate(a.date)}` :
    a.dateMode === "flexible" ? "dates flexible" :
    a.dateMode === "exploring" ? "just exploring" : "";
  const guests = a.guests?.trim() ? `for ${a.guests.trim()}` : "";
  const tail = [when, guests].filter(Boolean);
  return `${lead}${where}${tail.length ? `, ${tail.join(", ")}` : ""}.`;
}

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
        { key: "role", label: "Reaching out", value: label(roles, a.role) },
        { key: "form", label: "Thinking about", value: label(forms, a.form) },
        { key: "location", label: "Where", value: a.location },
        { key: "dateMode", label: "Date", value: a.dateMode === "exact" ? formatDate(a.date) : label(dateOptions, a.dateMode) },
        { key: "guests", label: "Guests", value: a.guests },
        { key: "occasion", label: "The occasion", value: a.occasion },
        { key: "dietary", label: "Food and dietary needs", value: a.dietary },
        { key: "budget", label: "Budget", value: a.budget === "range" && a.budgetRange?.trim() ? `${label(budgetOptions, a.budget)}: ${a.budgetRange.trim()}` : label(budgetOptions, a.budget) },
      ];
  rows.push(
    { key: "name", label: "Name", value: a.name },
    { key: "email", label: "Email", value: a.email },
    { key: "phone", label: "Phone", value: a.phone },
  );
  if (!collab) rows.push({ key: "notes", label: "Anything else", value: a.notes });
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
      "",
      "— Origin —",
      ...(origin.length ? origin : ["No attribution captured"]),
      "",
      `Reference: ${ref}`,
    ].join("\n"),
  };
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
  collaboration: "A collaboration",
};

export function prefillFromParams(q: URLSearchParams): Partial<Answers> {
  const out: Partial<Answers> = {};
  const intent = q.get("intent");
  if (intent && collaborationByIntent[intent]) {
    out.role = "collaboration";
    out.project = collaborationByIntent[intent];
    return out;
  }
  const exp = q.get("experience") ?? q.get("form");
  if (exp && formByExperience[exp]) out.form = formByExperience[exp];
  const menu = q.get("menu");
  const sample = menu ? menus.find((m) => m.slug === menu) : undefined;
  if (sample) {
    out.occasion = `Something in the spirit of the sample menu “${sample.title}”.`;
    out.form ??= "dinner";
  }
  const place = q.get("location");
  const p = place ? places.find((x) => x.slug === place) : undefined;
  if (p) out.location = p.name;
  return out;
}
