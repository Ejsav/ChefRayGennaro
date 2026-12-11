# Operations

How the live site stays reliable: where requests go, how failures surface, and how to recover.

**Production:** Vercel project `chef-ray-gennaro`, served at https://chef-ray-gennaro.vercel.app. The project `chef-ray-gennaro-mixr` is retired: it redirects (see [Domains](#domains)). Recipient addresses and keys live only in Vercel's environment variables, never in this repository.

## Where a request goes

One form (`components/inquiry/InquiryForm.tsx`) serves the homepage section `#request-a-quote` and `/inquire`; both post to the same route.

```
visitor ─► /api/inquire ─► rate limit ─► validate (zod) ─► spam signals ─► duplicate check
                                                                              │
              durable store configured? ── yes ─► write leads/<id>.json + pending/<id>   (before any email)
                                                                              │
                                      ├─► email to every LEADS_TO_EMAIL address (Resend, Idempotency-Key, one retry)
                                      ├─► JSON to LEADS_WEBHOOK_URL (signed, Idempotency-Key, one retry)
                                      │
                                      ├─ a person-read channel accepted ─► "Thank you" + reference; record updated, pending marker removed
                                      │                                     └─ email given? ─► acknowledgment (never blocks success, never sent twice)
                                      ├─ none accepted, but stored ─► "Inquiry received" (saved) + reference; retried by recovery
                                      └─ none accepted, not stored ─► 503 "wasn't sent", lead logged as [leads:undelivered], direct contact offered
```

- **Required from the visitor:** full name, a valid phone number, the type of experience, and permission to be contacted. Everything else is optional, email included. Phone numbers are parsed by `lib/phone.ts` and stored as E.164 with the original input kept.
- **No silent success.** The visitor sees "Thank you" only when a channel a person reads accepted the lead, and "Inquiry received" only when it is stored and queued for retry. "Accepted" means the provider took the message; it does not prove an inbox received it. Nothing here guarantees exactly-once delivery: idempotency keys make a duplicate unlikely, not impossible.
- **Duplicates.** The form sends one `submissionId` per request (kept across "Try Again"). The server shares an in-flight request, remembers the result for 30 minutes per instance, and, with the store, recognises the id across instances. The same id is the `Idempotency-Key` sent to Resend and the webhook, on the first attempt and on every recovery attempt.
- **Retries.** A network error, 429 or 5xx is retried once after 700 ms with the same key. Anything still undelivered is retried by [recovery](#recovery).
- **Spam signals never drop a lead.** A filled hidden field (`hp`, or the legacy `company`) or more than three links flags the email "[Possible spam]" and it is still delivered. A request is set aside, with a log line, only when the hidden field is filled **and** the form was submitted less than 2.5 seconds after it appeared, which no person does.
- **Test leads.** A name beginning with `TEST` is delivered normally, stored with `test: true`, and not counted in analytics.
- **References.** Each request gets an unguessable reference such as `RG-7K2QXM`, shown to the visitor, in the subject and in the acknowledgment.

### Incident of 2026-12-09: autofilled inquiries vanished

The anti-spam hidden field was named `company`. Chrome, Safari and password managers fill a field with that name from the visitor's saved address, and the form then showed "Thank you" **without sending anything**. Reproduced on production with Chrome's own autofill (0 requests, success screen shown). Fixed in Ejsav/ChefRayGennaro#9: the field is now `hp_field` (Chrome classifies it `UNKNOWN_TYPE`, verified in tests), the client never fakes success, and the server flags rather than drops. Regression tests: `tests/e2e/inquiry.spec.ts` (real browser autofill per form, an extension-filled field, a second inquiry after refresh, flagged delivery, the bot set-aside).

### Configuration (Vercel → `chef-ray-gennaro` → Settings → Environment Variables → Production)

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | a Resend API key (server-side only; never in code, logs or screenshots) |
| `LEADS_FROM_EMAIL` | the sender on the verified sending subdomain; a bare address is shown as "Chef Ray Gennaro" |
| `LEADS_TO_EMAIL` | the recipients, separated by commas. Entries are trimmed, validated and de-duplicated; invalid entries are skipped and logged by count only |
| `CRON_SECRET` | set (sensitive). Authorises Vercel's daily call to `/api/cron/leads`; nobody needs to know its value |
| `BLOB_READ_WRITE_TOKEN` | set **by Vercel** when a Blob store is connected to the project ([Lead records](#lead-records)); never set by hand |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | optional second channel (below) |

**Vercel applies variables only to new deployments: redeploy after changing them**, then run the [owner test](#owner-test).

### The emails

- **To Ray** (all recipients in one message): subject `New quote request: {Service} · {Name} · {Ref}`; a "Call" button (`tel:`), an email button only when the visitor gave one, every field with "Not provided" where blank, the originating page, form placement, landing page, referrer, UTM campaign and first visit. Reply-To is the visitor's address only when they gave one. HTML is escaped; a plain-text part is always included.
- **To the visitor**, only when they gave an email: "Your inquiry to Chef Ray Gennaro · {Ref}", with Reply-To set to the recipients. Its failure is logged and does not fail the request.

### Email authentication (audited 2026-12-09, from the Vercel DNS zone; nothing changed)

| Record | State |
|---|---|
| DKIM `resend._domainkey.mail` | present; Resend shows it verified. The signature domain `mail.ericjokl.com` aligns with the organizational domain. |
| SPF / return path `send.mail`, `rsend.mail` | Resend's records, present and verified; the return path aligns (relaxed) with the organizational domain. |
| DMARC `_dmarc` (organizational, ericjokl.com) | `p=none` with aggregate reports to the domain's own mailbox (hosted on the domain's Google Workspace mail). With no `sp=` tag it also covers `mail.ericjokl.com`: monitoring only, nothing quarantined or rejected. |
| DMARC `_dmarc.mail` (the row Resend lists as "not started") | Not needed: the organizational record already applies. Adding it would change nothing today, so it was not added. |

The root domain also carries Google Workspace SPF, DKIM and MX for other mail; none of it was touched. Before ever moving to `quarantine`/`reject`, read a few weeks of aggregate reports and confirm every legitimate sender (Google Workspace, Resend) passes.

## Lead records

Every inquiry is written to a **private Vercel Blob store** before any email is attempted: `leads/<submissionId>.json` holds the submission exactly as received, the composed emails, and every delivery attempt (time, outcome, provider message id, recipient count, or a failure *category* such as `provider-auth` or `timeout`, never a key or message body). `pending/<submissionId>` exists while the office has not been notified.

**Status: built and deployed, waiting for the store.** Creating a store is not possible with the access this project has. One step, in the Vercel dashboard:

> Vercel → **Storage** → **Create Database** → **Blob** → name `chef-ray-gennaro-leads`, access **Private**, region **Washington, D.C. (iad1)** → **Connect** to project `chef-ray-gennaro`, environment **Production** → then **Redeploy** production.

Blob is included in the Hobby plan; a site of this size stays far inside its free allowance. Until the store exists, delivery works exactly as before, without the stored copy and without recovery. After the redeploy, the privacy page describes the stored copy automatically.

- **Browse:** Vercel → Storage → the store → `leads/`. Records are private: only team members can open them.
- **Export to a spreadsheet:** `vercel env pull .env.leads` (or copy the store's read-write token into `.env.leads` as `BLOB_READ_WRITE_TOKEN=…`), then `npm run leads:export > leads.csv` and import the CSV into Google Sheets (File → Import). Cells that a spreadsheet would read as a formula are neutralised. `.env.leads` and `leads*.csv` are git-ignored; delete them when done.
- **Retention:** records are kept as business records and deleted on request (Vercel → Storage → the store → select → Delete).

### Google Sheet "Chef Ray Gennaro - Lead Management"

Writing rows into a sheet automatically requires a Google credential (a service account, OAuth client, or a script deployment) that this project does not have, and the directive rules out creating new ones. So it is **not automated**. Two ways that need no code change here:

1. **The CSV export** above, imported into that sheet whenever wanted (suggested columns: `ref, receivedAt, state, test, service, name, phone, email, date, guests, location, budget, details, sourcePage, placement, utmSource, utmCampaign`, plus `status, owner, nextAction, notes` for Ray's own follow-up).
2. **Later, if Eric chooses:** a Google Apps Script web app bound to the sheet (it runs as his Google account, no API key), whose URL goes into `LEADS_WEBHOOK_URL`. The site already posts a flat, signed row (`leadRecord()` in `lib/lead-email.ts`) to that URL for every lead.

## Recovery

A stored lead that no person-read channel accepted is retried, with the same idempotency keys and the same composed emails:

- **Daily** at 14:23 UTC by Vercel Cron (`vercel.json` → `/api/cron/leads`; Hobby allows one run a day, and it may start up to an hour late). The route refuses any call without `Authorization: Bearer $CRON_SECRET`.
- **Immediately after any successful delivery** (the provider is evidently back), up to three pending leads, in the background.
- After 12 failed attempts a lead is marked `abandoned`, kept, and logged: `[leads] N inquiry(ies) could not be delivered after every retry`.

Run it by hand: Vercel → `chef-ray-gennaro` → Settings → **Cron Jobs** → **Run**.

## Domains

All hostnames are defined in `lib/domains.ts`; the canonical origin for pages is `site.url` in `lib/site.ts`.

| Host | Role |
|---|---|
| `www.chefraygennaro.com` | Production and the canonical origin (`officialOrigin` in `lib/site.ts`, `OFFICIAL_ORIGIN` in `lib/domains.ts`) |
| `chefraygennaro.com` | Answers **308** to `www` (Vercel domain redirect) |
| `chef-ray-gennaro.vercel.app` | The same production deployment under Vercel's own name. Pages answer **308** to `www`, path and query kept (`DUPLICATE_HOSTS`, `middleware.ts`), so every page has one address. `/api/*` is not redirected: the retired project's inquiry pass-through and Vercel Cron call it. |
| `chef-ray-gennaro-mixr.vercel.app` | Retired. Every page answers **308** to the same path and query on production. `POST /api/inquire` is passed through server-side to production, so an old open tab still delivers. Other `/api/*` routes answer 404. The project still deploys `main` to production (so the redirect stays current) but skips preview builds (`ignoreCommand` in `vercel.json`), keeping Hobby's single build slot free. Not deleted. |

Canonical tags, the sitemap, `robots.txt`, structured data and email links all derive from `site.url`: `NEXT_PUBLIC_SITE_URL` when set, otherwise `https://www.chefraygennaro.com` on a production build, otherwise the project's production address. Preview deployments sit behind Vercel Authentication and receive Vercel's `X-Robots-Tag: noindex`. The form posts to the same origin (`/api/inquire`), so it works on every attached domain without CORS.

### Search engine verification

- **Google Search Console:** not yet verified from this repository. Add the Domain property for `chefraygennaro.com` (DNS TXT record, at Vercel DNS) and submit `https://www.chefraygennaro.com/sitemap.xml`. This needs Eric's go-ahead, because it is a DNS change.
- **IndexNow:** the key file `public/<32 hex>.txt` is public by design. After each production deploy, `.github/workflows/indexnow.yml` submits only the pages whose `updated` date in `lib/routes.ts` changed. Run it by hand from Actions → IndexNow → *Run workflow* with a list of URLs, or with `all` once after a domain change. IndexNow reaches Bing and its partners. Google does not take part.
- **Bing Webmaster Tools:** `public/BingSiteAuth.xml`, served at `https://www.chefraygennaro.com/BingSiteAuth.xml`, exactly as Bing supplied it (2026-12-10). Keep it unchanged and in place: Bing re-checks it and withdraws verification if it disappears. A Playwright test guards it. The file only proves ownership. It holds no credential.

### Adding a custom domain (when Eric chooses one)

1. Vercel → `chef-ray-gennaro` → Settings → **Domains** → Add `example.com` and `www.example.com`; make the apex (or `www`) primary and let Vercel redirect the other to it.
2. Add the DNS records Vercel shows (at Vercel DNS or the registrar). Wait for "Valid Configuration" and the certificate.
3. Set `NEXT_PUBLIC_SITE_URL=https://example.com` (Production) and redeploy. Canonicals, sitemap and structured data move with it.
4. Optional: set `chef-ray-gennaro.vercel.app` to redirect to the new domain (Domains → Edit → Redirect to), and change `OFFICIAL_ORIGIN` in `lib/domains.ts` so the retired address redirects there in one hop.
5. Run the [owner test](#owner-test) on the new domain. Resend needs no change: the sender domain is independent of the site's domain.

## Owner test

After any change to delivery settings or a redeploy:

1. Open the site in a normal browser window (autofill on is fine; it is now covered).
2. Homepage → **Request a Quote** form: name `TEST Owner {date}`, your mobile number, any experience, consent, **no email** → Send. Expect "Thank you" and a reference `RG-…`.
3. `/inquire`: name `TEST Owner {date} 2`, your number, **your email**, a short note → Send. Expect "Thank you", the reference, and an acknowledgment in your inbox.
4. Within a few minutes both office emails should be in **both** recipients' inboxes (check spam once and mark "Not spam"). The subject carries the reference.
5. If a reference was shown but no email arrives: Vercel → `chef-ray-gennaro` → Logs, search the reference. `email accepted by Resend (id …)` means it left; check Resend → Emails for that id's status. `email failed (category)` names the cause.

## Rate limiting

`lib/rate-limit.ts` limits each address to 6 requests per 10 minutes, per server instance. Inquiries passed through from the retired address share that project's address, which is acceptable at its volume. For a hard limit across instances, where the plan offers firewall rate limiting:

Vercel → `chef-ray-gennaro` → **Firewall → Rules → Add rule**: *If* Request Path equals `/api/inquire` *then* **Rate Limit**, fixed window, 20 requests per 60 seconds per IP, action *Deny* (429).

## Monitoring

| What | Where |
|---|---|
| Each inquiry's stages | Vercel → Logs, search `[leads]`: `received`, `email accepted by Resend (id …) for N recipients`, `acknowledgment accepted`, `outcome … channels=…`. No names, phone numbers, addresses or messages in these lines. |
| Failures | `[leads:undelivered]` (not stored and not delivered: the line holds the lead so it can be recovered by hand), `email failed (category)`, `storage unavailable`, `could not be delivered after every retry` |
| Recovery runs | `[leads] recovery: {…}` once a day |
| Traffic and conversions | Vercel → Analytics → Events: `cta:*`, `inquiry_*` by `placement` (no personal data is ever sent; test leads excluded) |
| Real-user Web Vitals | Vercel → Speed Insights |
| Discovery health | `npm run seo:audit` (production, plain HTTP: sitemap, robots, canonicals, indexability, structured data, internal links, llms.txt). Run it after each release; it exits 1 on a critical finding. |
| Where inquiries come from | The office email's *Discovery channel* row and the lead record's `channel` / `firstChannel`; the `inquiry_delivered` event's `channel`, `first_channel` and `landing` (path only) in Vercel Analytics |
| Search performance | GitHub → Actions → **Search performance** (every Monday: the production audit, then the Search Console report and URL Inspection, in the run summary). Directly: Google Search Console and Bing Webmaster Tools (Bing's AI Performance report covers Copilot citations), once verified. Setup and the monthly loop: `docs/discovery/GROWTH.md` |
| Uptime | An external monitor (Better Stack, UptimeRobot) on `/` and `/inquire`. Recommended; not configured from this repository. |

Hobby keeps runtime logs for one hour, so the stored record, not the log, is the lasting account of each lead. Alerts on log lines (`[leads:undelivered]`, `failed`) need a log drain, which Hobby does not offer; the Resend dashboard and the stored records cover the gap.

## Staging and releases

- Every branch and pull request gets a **preview deployment** on `chef-ray-gennaro`: review there, never on production.
- `main` is production. CI must be green (identity guard, type-check, lint, build, dependency audit, end-to-end checks) before merging.
- Rollback: Vercel → `chef-ray-gennaro` → Deployments → the last good deployment → **Instant Rollback**. Deployments are immutable, so a rollback is exact.
- Reproducible builds: `npm ci` from the committed lockfile on Node 22.

## Backups

- **Code and content** live in git; every version of the site is recoverable.
- **Photography**: production derivatives live in `public/media/` in git; originals stay outside git (docs/MEDIA.md). The rights register `docs/media/RIGHTS_REGISTER.csv` is committed.
- **Leads** live in the inboxes and, once the store is connected, in the Blob store. Export it periodically (`npm run leads:export`) for an offline copy.

## Secrets

Keys (`RESEND_API_KEY`, `CRON_SECRET`, `BLOB_READ_WRITE_TOKEN`, `LEADS_WEBHOOK_SECRET`, `INVITE_SECRET`) live only in Vercel environment variables, never in the repository or in client code. Only `NEXT_PUBLIC_*` values reach the browser, and none of them is secret. Give collaborators the least access they need on the Vercel team.
