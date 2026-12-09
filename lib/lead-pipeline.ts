import "server-only";
import { deliver, type Delivery, type Lead } from "@/lib/leads";
import { category, pendingIds, readLead, record, type StoredLead } from "@/lib/lead-store";

// The step shared by a new inquiry (app/api/inquire) and the daily recovery
// job (app/api/cron/leads): send a stored lead exactly as it was composed,
// with the same idempotency keys, and record what happened on the stored copy.

export const notified = (s: StoredLead) => s.delivery.state === "delivered" || s.delivery.state === "partial";
export const acknowledged = (s: StoredLead) => s.delivery.acknowledgment.some((a) => a.outcome === "accepted");

export function toLead(s: StoredLead): Lead {
  return {
    ref: s.ref,
    submissionId: s.submissionId,
    subject: s.outbox.office.subject,
    text: s.outbox.office.text,
    html: s.outbox.office.html,
    replyTo: s.outbox.office.replyTo,
    record: { ...s.submission, ref: s.ref },
    // Never acknowledge twice.
    ack: s.outbox.ack && !acknowledged(s) ? s.outbox.ack : undefined,
  };
}

export async function deliverStored(s: StoredLead): Promise<Delivery> {
  const result = await deliver(toLead(s), { stored: true });
  const { notification, webhook, acknowledgment } = result.attempts;
  if (notification) s.delivery.notification.push(notification);
  if (webhook) s.delivery.webhook.push(webhook);
  if (acknowledgment) s.delivery.acknowledgment.push(acknowledgment);
  s.delivery.lastAttemptAt = new Date().toISOString();
  s.delivery.state = result.ok && (result.status === "delivered" || result.status === "partial") ? result.status : "pending";
  try {
    await record(s);
  } catch (err) {
    // The lead itself is already stored; only this outcome note is missing.
    console.error(`[leads] ${s.ref}: could not record the delivery outcome (${category(err)})`);
  }
  return result;
}

/**
 * Retry stored inquiries the office has not been notified about. Used by the
 * daily job and, opportunistically, after any successful delivery (the
 * provider is evidently back), so recovery does not wait for the schedule.
 */
export async function recoverPending(limit: number) {
  const ids = await pendingIds();
  const summary = { pending: ids.length, notified: 0, stillPending: 0, abandoned: 0, errors: 0 };
  for (const id of ids.slice(0, limit)) {
    try {
      const lead = await readLead(id);
      if (!lead) continue;
      if (notified(lead) || lead.delivery.state === "abandoned") {
        await record(lead); // clears a stale marker
        continue;
      }
      const result = await deliverStored(lead);
      const state = lead.delivery.state as string;
      if (result.ok) summary.notified++;
      else if (state === "abandoned") summary.abandoned++;
      else summary.stillPending++;
      console.info(`[leads] ${lead.ref}: recovery attempt → ${state}`);
    } catch (err) {
      summary.errors++;
      console.error(`[leads] recovery of a pending inquiry failed (${category(err)})`);
    }
  }
  if (summary.abandoned) console.error(`[leads] ${summary.abandoned} inquiry(ies) could not be delivered after every retry; see the Blob store, leads/`);
  return summary;
}
