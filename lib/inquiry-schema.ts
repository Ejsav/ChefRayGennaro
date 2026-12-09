import "server-only";
import { z } from "zod";
import { budgetOptions, dateOptions, forms, messages, roles, today, type Answers } from "@/lib/inquiry";

const ids = <T extends readonly { id: string }[]>(o: T) => o.map((x) => x.id) as unknown as [T[number]["id"], ...T[number]["id"][]];

// ─────────────────────────────────────────────────────────────────────────
// Schema: the server's gate. The client validates each stage with the
// same rules (see stageErrors) so the visitor never meets a surprise at the end.
// ─────────────────────────────────────────────────────────────────────────

const text = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const touch = z
  .object({
    ts: z.number().optional(),
    landing: z.string().max(500).optional(),
    referrer: z.string().max(500).optional(),
    source: z.string().max(120).optional(),
    medium: z.string().max(120).optional(),
    campaign: z.string().max(120).optional(),
    content: z.string().max(120).optional(),
    term: z.string().max(120).optional(),
  })
  .nullable()
  .optional();

export const inquirySchema = z
  .object({
    role: z.enum(ids(roles), messages.role),
    form: z.enum(ids(forms)).optional(),
    location: text(200),
    dateMode: z.enum(ids(dateOptions)).optional(),
    date: text(40),
    guests: text(80),
    occasion: text(2000),
    dietary: text(1000),
    budget: z.enum(ids(budgetOptions)).optional(),
    budgetRange: text(120),
    name: z.string(messages.name).trim().min(2, messages.name).max(120),
    email: z.string(messages.email).trim().email(messages.email).max(200),
    phone: text(40),
    notes: text(4000),
    organisation: text(200),
    project: text(4000),
    proposedDates: text(200),
    menu: z.string().trim().max(80).regex(/^[a-z0-9-]*$/).optional(),
    sourcePage: z.string().trim().max(120).regex(/^\/[A-Za-z0-9\-/#]*$/).optional(),
    consent: z.literal(true, messages.consent),
    invite: text(2000),
    submissionId: z.string().trim().max(64).optional(),
    attribution: z.object({ first: touch, session: touch }).optional(),
    company: z.string().max(500).optional(), // honeypot: anything here means a bot
  })
  .superRefine((a, ctx) => {
    const req = (path: string, message: string = messages.required) => ctx.addIssue({ code: "custom", path: [path], message });
    if (a.role === "collaboration") {
      if (!a.organisation || a.organisation.length < 2) req("organisation", messages.organisation);
      if (!a.project || a.project.length < 2) req("project", messages.project);
      return;
    }
    if (!a.form) req("form", messages.form);
    if (!a.location || a.location.length < 2) req("location", messages.location);
    if (!a.dateMode) req("dateMode", messages.dateMode);
    // A day of slack either side: the visitor's calendar may differ from the server's.
    if (a.dateMode === "exact") {
      const t = new Date(`${today()}T00:00:00Z`).getTime() - 864e5;
      if (!a.date || Number.isNaN(new Date(`${a.date}T00:00:00Z`).getTime()) || new Date(`${a.date}T00:00:00Z`).getTime() < t) req("date", messages.date);
    }
    if (!a.guests) req("guests", messages.guests);
  });

export type Inquiry = z.infer<typeof inquirySchema>;

// Compile-time guard: the schema's output must stay assignable to Answers.
const _check = (i: Inquiry): Answers => i;
void _check;
