import "server-only";
import { BlobNotFoundError, del, get, list, put } from "@vercel/blob";

// Durable lead storage: one private JSON file per inquiry in a Vercel Blob
// store connected to the project (BLOB_READ_WRITE_TOKEN is set by Vercel when
// the store is connected; nothing to manage by hand). A lead is written here
// BEFORE any email is attempted, so a provider outage never loses it, and the
// delivery outcome is recorded on the same file afterwards.
//
//   leads/<submissionId>.json   the record (schema below); private, owners only
//   pending/<submissionId>      a marker while the office has not been notified;
//                               the daily recovery job (app/api/cron/leads) retries these
//
// Browse or download in Vercel → Storage → the Blob store. Export with
// `npm run leads:export`.

export const LEAD_SCHEMA = 1;
const MAX_ATTEMPTS = 6;

export type Attempt = { at: string; outcome: "accepted" | "failed"; messageId?: string; recipients?: number; failure?: string };

export type StoredLead = {
  schema: typeof LEAD_SCHEMA;
  ref: string;
  submissionId: string;
  receivedAt: string;
  /** a labelled test ("TEST …" as the name): kept, but excluded from business figures */
  test: boolean;
  /** what the visitor sent, normalised; never edited after it is written */
  submission: Record<string, unknown>;
  /** the office email and acknowledgment as composed, so recovery resends exactly the same message */
  outbox: {
    office: { subject: string; text: string; html: string; replyTo?: string };
    ack?: { to: string; subject: string; text: string; html: string };
  };
  delivery: {
    /** received → stored before delivery; delivered/partial → a person-read channel accepted it; pending → not yet, recovery will retry */
    state: "received" | "delivered" | "partial" | "pending" | "abandoned";
    notification: Attempt[];
    acknowledgment: Attempt[];
    webhook: Attempt[];
    lastAttemptAt?: string;
  };
};

// Two interchangeable backends: Vercel Blob (production), and a local
// directory for the test suite only (LEADS_STORE_DIR, refused on Vercel).
type Backend = {
  read(path: string): Promise<string | null>;
  write(path: string, body: string, overwrite: boolean): Promise<void>;
  remove(path: string): Promise<void>;
  list(prefix: string): Promise<string[]>;
};

const blobBackend: Backend = {
  async read(path) {
    try {
      const r = await get(path, { access: "private", useCache: false });
      if (!r || r.statusCode !== 200 || !r.stream) return null;
      return await new Response(r.stream).text();
    } catch (err) {
      if (err instanceof BlobNotFoundError) return null;
      throw err;
    }
  },
  async write(path, body, overwrite) {
    await put(path, body, { access: "private", addRandomSuffix: false, allowOverwrite: overwrite, contentType: path.endsWith(".json") ? "application/json" : "text/plain", cacheControlMaxAge: 60 });
  },
  async remove(path) {
    await del(path);
  },
  async list(prefix) {
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      out.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return out;
  },
};

function dirBackend(root: string): Backend {
  // Loaded lazily so the production bundle never touches the filesystem.
  const fs = () => import("node:fs/promises");
  const at = (p: string) => `${root}/${p}`;
  return {
    async read(p) { try { return await (await fs()).readFile(at(p), "utf8"); } catch { return null; } },
    async write(p, body, overwrite) {
      const f = await fs();
      await f.mkdir(at(p).replace(/\/[^/]+$/, ""), { recursive: true });
      // Tests simulate a storage outage by creating <root>/.fail.
      if (await f.access(`${root}/.fail`).then(() => true, () => false)) throw new Error("storage unavailable (test)");
      await f.writeFile(at(p), body, { flag: overwrite ? "w" : "wx" });
    },
    async remove(p) { await (await fs()).rm(at(p), { force: true }); },
    async list(prefix) {
      const f = await fs();
      const dir = at(prefix).replace(/\/$/, "");
      try { return (await f.readdir(dir)).map((n) => `${prefix}${n}`); } catch { return []; }
    },
  };
}

function backend(): Backend | null {
  const dir = process.env.LEADS_STORE_DIR;
  if (dir && !process.env.VERCEL) return dirBackend(dir);
  return process.env.BLOB_READ_WRITE_TOKEN ? blobBackend : null;
}

export const storeConfigured = () => backend() !== null;

const safeId = (id: string) => id.replace(/[^A-Za-z0-9-]/g, "").slice(0, 64);
const leadPath = (id: string) => `leads/${safeId(id)}.json`;
const pendingPath = (id: string) => `pending/${safeId(id)}`;

export async function readLead(submissionId: string): Promise<StoredLead | null> {
  const text = await backend()!.read(leadPath(submissionId));
  return text ? (JSON.parse(text) as StoredLead) : null;
}

/**
 * Write a new lead, or return the one already stored under this submission id
 * (a retry, possibly on another server instance). Throws if storage is down.
 */
export async function claim(lead: StoredLead): Promise<{ created: boolean; lead: StoredLead }> {
  const existing = await readLead(lead.submissionId);
  if (existing) return { created: false, lead: existing };
  try {
    await backend()!.write(leadPath(lead.submissionId), JSON.stringify(lead, null, 2), false);
    return { created: true, lead };
  } catch (err) {
    // Two requests with the same id raced; the other one wrote first.
    const other = await readLead(lead.submissionId).catch(() => null);
    if (other) return { created: false, lead: other };
    throw err;
  }
}

/** Record a delivery outcome. Keeps a pending marker exactly while the office has not been notified. */
export async function record(lead: StoredLead) {
  const b = backend()!;
  const notified = lead.delivery.state === "delivered" || lead.delivery.state === "partial";
  if (!notified && lead.delivery.notification.length + lead.delivery.webhook.length >= MAX_ATTEMPTS * 2) lead.delivery.state = "abandoned";
  await b.write(leadPath(lead.submissionId), JSON.stringify(lead, null, 2), true);
  if (lead.delivery.state === "pending") await b.write(pendingPath(lead.submissionId), lead.ref, true);
  else await b.remove(pendingPath(lead.submissionId)).catch(() => {});
}

/** Submission ids still waiting for the office to be notified. */
export async function pendingIds(): Promise<string[]> {
  return (await backend()!.list("pending/")).map((p) => p.slice("pending/".length));
}

export async function allLeads(): Promise<StoredLead[]> {
  const out: StoredLead[] = [];
  for (const p of await backend()!.list("leads/")) {
    const lead = await readLead(p.slice("leads/".length).replace(/\.json$/, ""));
    if (lead) out.push(lead);
  }
  return out.sort((a, b) => a.receivedAt.localeCompare(b.receivedAt));
}

/** A failure reduced to a category that is safe to store and log (never a key, address or message body). */
export function category(err: unknown): string {
  const m = String((err as Error)?.message ?? err);
  if (/ 40[13]\b/.test(m)) return "provider-auth";
  if (/ 422\b| 400\b/.test(m)) return "provider-rejected";
  if (/ 429\b/.test(m)) return "provider-rate-limit";
  if (/ 5\d\d\b/.test(m)) return "provider-unavailable";
  if (/TimeoutError|timeout|AbortError/i.test(m)) return "timeout";
  if (/network/i.test(m)) return "network";
  return "other";
}

export const isTestLead = (name: string | undefined) => /^\s*TEST\b/.test(name ?? "");
