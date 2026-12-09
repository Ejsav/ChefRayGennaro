// Export every stored inquiry as CSV (spreadsheet-ready), newest last.
//
//   npx vercel env pull .env.leads --environment=production   (needs the Vercel CLI, logged in)
//   node --env-file=.env.leads scripts/leads-export.mjs > leads.csv
//
// Or download files one by one in Vercel → Storage → the Blob store (leads/).
// Cells that a spreadsheet would run as a formula (=, +, -, @) are prefixed
// with an apostrophe. Delete .env.leads afterwards: it holds a storage token.
import { get, list } from "@vercel/blob";

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is not set. See the instructions at the top of this file.");
  process.exit(1);
}

const columns = [
  "ref", "receivedAt", "test", "state", "service", "serviceLabel", "name", "phoneDisplay", "phone", "email", "date", "guests",
  "location", "budget", "details", "organization", "menu", "placement", "sourcePage", "landingPage", "referrer",
  "utmSource", "utmMedium", "utmCampaign", "possibleSpam", "notifiedMessageId", "notifiedRecipients", "acknowledged", "submissionId",
];
const cell = (v) => {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const rows = [];
let cursor;
do {
  const page = await list({ prefix: "leads/", cursor, limit: 1000 });
  for (const b of page.blobs) {
    const r = await get(b.pathname, { access: "private", useCache: false });
    if (!r?.stream) continue;
    const lead = JSON.parse(await new Response(r.stream).text());
    const ok = lead.delivery.notification.find((a) => a.outcome === "accepted");
    rows.push({
      ...lead.submission, ref: lead.ref, receivedAt: lead.receivedAt, test: lead.test, state: lead.delivery.state,
      notifiedMessageId: ok?.messageId, notifiedRecipients: ok?.recipients,
      acknowledged: lead.delivery.acknowledgment.some((a) => a.outcome === "accepted"), submissionId: lead.submissionId,
    });
  }
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);

rows.sort((a, b) => String(a.receivedAt).localeCompare(String(b.receivedAt)));
process.stdout.write([columns.join(","), ...rows.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\n") + "\n");
console.error(`${rows.length} inquiries exported.`);
