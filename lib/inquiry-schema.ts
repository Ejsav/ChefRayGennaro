import "server-only";
import { z } from "zod";
import { collabServices, EMAIL, messages, services, today, type Answers } from "@/lib/inquiry";
import { parsePhone } from "@/lib/phone";

// ─────────────────────────────────────────────────────────────────────────
// Schema: the server's gate. The form validates with the same rules
// (lib/inquiry.ts → validate) so the visitor never meets a surprise.
// Required: name, a phone number that can ring, the service and consent.
// Email is optional; when present it must be valid.
// ─────────────────────────────────────────────────────────────────────────

const text = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));
const ids = services.map((s) => s.id) as unknown as [Answers["service"], ...Answers["service"][]];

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
    name: z.string(messages.name).trim().min(2, messages.name).max(120),
    phone: z.string(messages.phone).trim().max(40).refine((v) => parsePhone(v).ok, messages.phone),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .or(z.literal(""))
      .refine((v) => !v || EMAIL.test(v), messages.email),
    service: z.enum(ids, messages.service),
    date: text(40),
    guests: text(80),
    location: text(200),
    budget: text(120),
    details: text(4000),
    organization: text(200),
    menu: z.string().trim().max(80).regex(/^[a-z0-9-]*$/).optional(),
    sourcePage: z.string().trim().max(120).regex(/^\/[A-Za-z0-9\-/#]*$/).optional(),
    placement: z.enum(["home", "page"]).optional(),
    consent: z.literal(true, messages.consent),
    invite: text(2000),
    // Names the stored record: letters, digits and hyphens only (the form sends a UUID).
    submissionId: z.string().trim().regex(/^[A-Za-z0-9-]{8,64}$/).optional(),
    attribution: z.object({ first: touch, session: touch }).optional(),
    // Anti-spam signals. Neither one discards an inquiry on its own (see app/api/inquire/route.ts).
    hp: z.string().max(500).optional(), // the hidden field; browsers' autofill must not reach it
    company: z.string().max(500).optional(), // the hidden field's former name, still sent by pages cached before 2026-12-09
    elapsedMs: z.number().int().min(0).max(864e5).optional(), // time from the form appearing to the press of the button
  })
  .superRefine((a, ctx) => {
    // A day of slack: the visitor's calendar may differ from the server's.
    if (a.date) {
      const t = new Date(`${today()}T00:00:00Z`).getTime() - 864e5;
      const d = new Date(`${a.date}T00:00:00Z`).getTime();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date) || Number.isNaN(d) || d < t) ctx.addIssue({ code: "custom", path: ["date"], message: messages.date });
    }
    if (collabServices.includes(a.service) && (!a.details || a.details.length < 2)) {
      ctx.addIssue({ code: "custom", path: ["details"], message: messages.details });
    }
  });

export type Inquiry = z.infer<typeof inquirySchema>;

// Compile-time guard: the schema's output must stay assignable to Answers.
const _check = (i: Inquiry): Answers => i;
void _check;
