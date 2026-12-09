import "server-only";
import { category, type Attempt } from "@/lib/lead-store";
import { createHmac, randomBytes } from "node:crypto";
import { addressOf, parseRecipients, parseSender } from "@/lib/recipients";
import { site } from "@/lib/site";

// Where a request goes once it has been validated. Every lead fans out to
// each configured channel; the visitor is told it arrived only when at least
// one channel that a person reads has accepted it.
//
//   Email    RESEND_API_KEY + LEADS_TO_EMAIL + LEADS_FROM_EMAIL
//            LEADS_TO_EMAIL may list several addresses (comma separated);
//            each is trimmed, checked and de-duplicated, and every one
//            receives the lead. (INQUIRY_TO_EMAIL / INQUIRY_FROM_EMAIL are
//            read as fallbacks.) RESEND_API_URL overrides the API base; the
//            test suite points it at a local stand-in. Leave it unset.
//   Webhook  LEADS_WEBHOOK_URL: a durable copy in a sheet, CRM or automation
//            (Google Apps Script, Zapier, Make). Signed with
//            LEADS_WEBHOOK_SECRET when set. See docs/OPERATIONS.md.
//
// Outcomes: "delivered" (every channel accepted), "partial" (at least one
// channel accepted, another failed: the visitor is told it arrived and the
// failure is logged), "failed" (no channel accepted: the visitor is told
// plainly and shown the direct route; the lead is written to the server log
// so it can be recovered), "unconfigured" (production with no channel).
// Locally and in CI an unconfigured lead is printed to the server log.

export type Lead = {
  ref: string;
  /** client-generated id for this submission; the same id is never delivered twice */
  submissionId: string;
  subject: string;
  text: string;
  html: string;
  /** the visitor's address, when they gave one; omitted otherwise */
  replyTo?: string;
  /** structured copy for the webhook (sheet or CRM row) */
  record: Record<string, unknown>;
  /** an acknowledgment to the visitor, sent once the lead is safe, only when they gave an address */
  ack?: { to: string; subject: string; text: string; html: string };
};

export type Delivery = {
  ok: boolean;
  status: "delivered" | "partial" | "failed" | "unconfigured" | "logged";
  channels: string[];
  failed: string[];
  acknowledged: boolean;
  /** per-channel outcomes for the stored record (ids, counts, failure categories; no personal data) */
  attempts: { notification?: Attempt; webhook?: Attempt; acknowledgment?: Attempt };
};

const env = () => {
  const to = parseRecipients(process.env.LEADS_TO_EMAIL || process.env.INQUIRY_TO_EMAIL);
  return {
    key: process.env.RESEND_API_KEY?.trim(),
    to: to.valid,
    invalidTo: to.invalid,
    from: parseSender(process.env.LEADS_FROM_EMAIL || process.env.INQUIRY_FROM_EMAIL, site.publicName),
    hook: process.env.LEADS_WEBHOOK_URL?.trim(),
    hookSecret: process.env.LEADS_WEBHOOK_SECRET,
  };
};

const emailReady = (e: ReturnType<typeof env>) => !!(e.key && e.to.length && e.from);

/** True when at least one channel a person reads is configured. */
export function deliveryConfigured() {
  const e = env();
  return emailReady(e) || !!e.hook;
}

/**
 * Whether the form may submit. Locally and in CI an unconfigured lead is
 * logged (development); on a production deployment without a channel the form
 * instead prepares a message for the visitor to send directly, so nobody
 * spends time on a request that cannot reach Ray. Vercel applies new
 * environment variables to new deployments only, so a redeploy follows any
 * change to them.
 */
export function deliveryReady() {
  return deliveryConfigured() || process.env.VERCEL_ENV !== "production";
}

/** Which channels are configured, by name only: never a value. */
export function deliveryStatus() {
  const e = env();
  return {
    email: emailReady(e),
    recipients: e.to.length,
    invalidRecipients: e.invalidTo.length,
    sender: !!e.from,
    webhook: !!e.hook,
  };
}

/** A short, unguessable reference such as RG-7K2QXM. */
export function reference(prefix: string) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  return `${prefix}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

class Retryable extends Error {}
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** One attempt, then one more after a short pause for a timeout, a 429 or a 5xx. Same idempotency key both times. */
async function withRetry<T>(label: string, attempt: () => Promise<T>): Promise<T> {
  try {
    return await attempt();
  } catch (err) {
    if (!(err instanceof Retryable)) throw err;
    console.warn(`[leads] ${label}: ${err.message}; retrying once`);
    await pause(700);
    return attempt();
  }
}

/** Resolves with the provider's message id when it returns one (Resend does). */
async function post(url: string, init: RequestInit, label: string): Promise<string | undefined> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(8_000) });
  } catch (err) {
    throw new Retryable(`${label} network error (${(err as Error).name})`);
  }
  if (res.status === 429 || res.status >= 500) throw new Retryable(`${label} ${res.status}`);
  if (!res.ok) {
    // The provider's message names the problem (an unverified domain, a bad key) without echoing the key.
    const detail = (await res.text().catch(() => "")).slice(0, 300);
    throw new Error(`${label} ${res.status}: ${detail}`);
  }
  const data = (await res.json().catch(() => null)) as { id?: unknown } | null;
  return typeof data?.id === "string" ? data.id.slice(0, 80) : undefined;
}

function sendEmail(body: Record<string, unknown>, idempotencyKey: string) {
  const { key } = env();
  return withRetry("email", () =>
    post(
      `${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`,
      { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey }, body: JSON.stringify(body) },
      "Resend",
    ),
  );
}

function sendWebhook(lead: Lead) {
  const { hook, hookSecret } = env();
  const body = JSON.stringify({ kind: "inquiry", subject: lead.subject, text: lead.text, ...lead.record });
  const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": lead.submissionId };
  if (hookSecret) headers["X-Lead-Signature"] = `sha256=${createHmac("sha256", hookSecret).update(body).digest("hex")}`;
  return withRetry("webhook", () => post(hook!, { method: "POST", headers, body }, "Webhook"));
}

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200);

/**
 * Deliver a lead. `stored` says the lead is already safe in durable storage:
 * then a total failure leaves it pending for recovery instead of writing its
 * contents to the server log (the last resort when storage is also down).
 */
export async function deliver(lead: Lead, opts: { stored?: boolean } = {}): Promise<Delivery> {
  const e = env();
  const email = emailReady(e);
  if (e.invalidTo.length) console.error(`[leads] LEADS_TO_EMAIL has ${e.invalidTo.length} entr${e.invalidTo.length === 1 ? "y" : "ies"} that are not email addresses; they were skipped.`);

  if (!email && !e.hook) {
    if (process.env.VERCEL_ENV === "production") {
      console.error(`[leads] ${lead.ref}: no delivery channel configured in production; the visitor was shown the direct route.`);
      return { ok: false, status: "unconfigured", channels: [], failed: [], acknowledged: false, attempts: {} };
    }
    console.info(`[leads] No channel configured (development). Lead received:\n${lead.text}`);
    return { ok: true, status: "logged", channels: ["log"], failed: [], acknowledged: false, attempts: {} };
  }

  const attempts: Delivery["attempts"] = {};
  const at = () => new Date().toISOString();
  const tasks: [string, Promise<unknown>][] = [];
  if (email) {
    tasks.push([
      "email",
      sendEmail(
        {
          from: e.from,
          to: e.to,
          ...(lead.replyTo ? { reply_to: lead.replyTo } : {}),
          subject: clean(lead.subject),
          text: lead.text,
          html: lead.html,
          tags: [{ name: "type", value: "lead" }],
        },
        `lead-${lead.submissionId}`,
      ).then((id) => {
        // Evidence for the owners without personal data: the provider's id (look it up in Resend → Emails) and a count.
        console.info(`[leads] ${lead.ref}: email accepted by Resend${id ? ` (id ${id})` : ""} for ${e.to.length} recipient${e.to.length === 1 ? "" : "s"}`);
        attempts.notification = { at: at(), outcome: "accepted", messageId: id, recipients: e.to.length };
      }, (err) => {
        attempts.notification = { at: at(), outcome: "failed", recipients: e.to.length, failure: category(err) };
        throw err;
      }),
    ]);
  }
  if (e.hook) {
    tasks.push(["webhook", sendWebhook(lead).then(
      () => { attempts.webhook = { at: at(), outcome: "accepted" }; },
      (err) => { attempts.webhook = { at: at(), outcome: "failed", failure: category(err) }; throw err; },
    )]);
  }

  const results = await Promise.allSettled(tasks.map(([, p]) => p));
  const channels = tasks.filter((_, i) => results[i]!.status === "fulfilled").map(([name]) => name);
  const failed = tasks.filter((_, i) => results[i]!.status === "rejected").map(([name]) => name);
  results.forEach((r, i) => {
    // A category only: provider messages can quote addresses.
    if (r.status === "rejected") console.error(`[leads] ${lead.ref}: ${tasks[i]![0]} failed (${category(r.reason)})`);
  });

  if (!channels.length) {
    if (!opts.stored) {
      // Nothing accepted it and durable storage is unavailable too: the server
      // log (visible only to the project's owners) is the last copy.
      console.error(`[leads:undelivered] ${lead.ref} ${lead.submissionId}\n${lead.text}`);
    }
    return { ok: false, status: "failed", channels, failed, acknowledged: false, attempts };
  }

  // The lead is safe. Acknowledge it once (the idempotency key covers retries);
  // a failed acknowledgment never fails the request.
  let acknowledged = false;
  if (lead.ack && email) {
    try {
      const id = await sendEmail(
        { from: e.from, to: [lead.ack.to], reply_to: e.to.map(addressOf), subject: clean(lead.ack.subject), text: lead.ack.text, html: lead.ack.html, tags: [{ name: "type", value: "acknowledgment" }] },
        `ack-${lead.submissionId}`,
      );
      acknowledged = true;
      attempts.acknowledgment = { at: at(), outcome: "accepted", messageId: id, recipients: 1 };
      console.info(`[leads] ${lead.ref}: acknowledgment accepted by Resend${id ? ` (id ${id})` : ""}`);
    } catch (err) {
      attempts.acknowledgment = { at: at(), outcome: "failed", recipients: 1, failure: category(err) };
      console.error(`[leads] ${lead.ref}: acknowledgment failed (${category(err)})`);
    }
  }
  return { ok: true, status: failed.length ? "partial" : "delivered", channels, failed, acknowledged, attempts };
}

// Duplicate protection: a double-click, a retry after a slow network, or a
// resubmitted form returns the first answer instead of a second lead. Per
// instance; the email provider and the webhook also receive the same
// Idempotency-Key, which covers retries that land on another instance.
const seen = new Map<string, { at: number; body: unknown }>();
const inflight = new Map<string, Promise<unknown>>();
export function remembered(submissionId: string) {
  const hit = seen.get(submissionId);
  return hit && Date.now() - hit.at < 30 * 60_000 ? hit.body : null;
}
export function remember(submissionId: string, body: unknown) {
  seen.set(submissionId, { at: Date.now(), body });
  if (seen.size > 2_000) {
    const cutoff = Date.now() - 30 * 60_000;
    for (const [k, v] of seen) if (v.at < cutoff) seen.delete(k);
  }
}
/** Two identical requests arriving together share one delivery. */
export function once<T>(submissionId: string, run: () => Promise<T>): Promise<T> {
  const running = inflight.get(submissionId) as Promise<T> | undefined;
  if (running) return running;
  const p = run().finally(() => inflight.delete(submissionId));
  inflight.set(submissionId, p);
  return p;
}

/** Very rough spam signal: link-stuffed free text. Flagged, never dropped. */
export function looksLikeSpam(...texts: (string | undefined)[]) {
  const links = texts.join(" ").match(/https?:\/\/|www\./gi)?.length ?? 0;
  return links > 3;
}
