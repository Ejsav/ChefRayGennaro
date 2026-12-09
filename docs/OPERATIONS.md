# Operations

How the live site stays reliable: where requests go, how failures surface, and how to recover.

## Where a request goes

One form (`components/inquiry/InquiryForm.tsx`) serves the homepage section `#request-a-quote` and `/inquire`; both post to the same route.

```
visitor ─► /api/inquire ─► rate limit ─► validate (zod) ─► honeypot ─► duplicate check
                                      │
                                      ├─► email to every LEADS_TO_EMAIL address (Resend, Idempotency-Key, one retry)
                                      ├─► JSON to LEADS_WEBHOOK_URL (signed, Idempotency-Key, one retry)
                                      │
                                      └─ at least one accepted? ─► "Thank you" + reference
                                                   │                 └─ email given? ─► acknowledgment copy (optional, never blocks success)
                                                   └─ none ─► 503 "wasn't sent", lead logged as [leads:undelivered], direct contact offered
```

- **Required from the visitor:** full name, a valid phone number, the type of experience, and permission to be contacted about the inquiry. Everything else is optional, email included. Phone numbers are parsed by `lib/phone.ts` (US formats and `+` international), stored as E.164 with the original input kept.
- **No silent success.** The visitor is told a request arrived only when a channel a person reads accepted it. "Accepted" means the provider took the message; it does not prove an inbox received it.
- **Unconfigured production says so up front.** With no channel on a production deployment, the static pages are built in direct mode: the form prepares a message for Instagram and posts nothing. The API answers 503 `unconfigured`. Locally and in CI the lead is printed to the console instead.
- **Duplicates.** The form sends one `submissionId` per request (kept across "Try Again"). The server remembers it for 30 minutes per instance and shares an in-flight request, and the same id is sent to Resend and the webhook as `Idempotency-Key`.
- **Retries.** A network error, 429 or 5xx is retried once after 700 ms with the same key.
- **Spam.** A filled honeypot is answered with success and delivered nowhere. A request with more than three links is delivered with a "[Possible spam]" subject, never dropped.
- **References.** Each request gets an unguessable reference such as `RG-7K2QXM`, shown to the visitor, in the subject and in the acknowledgment.

### Configuration (Vercel → Settings → Environment Variables → Production)

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | a Resend API key (server-side only; never in code, logs or screenshots) |
| `LEADS_FROM_EMAIL` | the sender, e.g. `leads@mail.<verified-domain>`; a bare address is shown as "Chef Ray Gennaro" |
| `LEADS_TO_EMAIL` | one or more recipients separated by commas, e.g. `first@example.com, second@example.com`. Entries are trimmed, validated and de-duplicated; invalid entries are skipped and logged by count only |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | optional second channel and system of record (below) |

The sending domain must be verified in Resend (its SPF and DKIM records added to DNS) before mail from it is delivered. **Vercel applies variables only to new deployments: redeploy after setting them**, then send one clearly labelled test lead and confirm it in every recipient's inbox, not only in the Resend dashboard.

### The emails

- **To Ray** (all recipients in one message): subject `New quote request: {Service} · {Name} · {Ref}`; a "Call" button (`tel:`), an email button only when the visitor gave one, every field with "Not provided" where blank, the originating page, form placement, landing page, referrer, UTM campaign and first visit. Reply-To is the visitor's address only when they gave one. HTML is escaped; a plain-text part is always included.
- **To the visitor**, only when they gave an email: "Your inquiry to Chef Ray Gennaro · {Ref}", with Reply-To set to the recipients. Its failure is logged and does not fail the request.

### Redundancy and a sheet or CRM

Configure **both** channels for anything that matters: email for reading, the webhook as the system of record and backup. The webhook body is `{ kind, subject, text }` plus a flat row (`leadRecord()` in `lib/lead-email.ts`: ref, receivedAt, service, name, phone, phoneDisplay, email, date, guests, location, budget, details, menu, sourcePage, placement, landingPage, referrer, utm fields, consent) that maps one-to-one onto spreadsheet columns or CRM fields. A receiver can verify `X-Lead-Signature: sha256=<hmac>` with `LEADS_WEBHOOK_SECRET`. For Google Sheets, a Zapier/Make "catch hook → add row" or an Apps Script web app that appends those fields, works without code changes here.

## Rate limiting

`lib/rate-limit.ts` limits each address to 6 requests per 10 minutes, per server instance. Serverless instances do not share memory, so add a platform rule for a hard limit:

Vercel → (Ray's project, not yet created) → **Firewall → Rules → Add rule**: *If* Request Path starts with `/api/` *then* **Rate Limit**, fixed window, 20 requests per 60 seconds per IP, action *Deny* (429).

## Monitoring

| What | Where |
|---|---|
| Real-user Web Vitals (LCP, INP, CLS at p75) | Vercel → Speed Insights |
| Traffic, sources, conversions (`cta:*`, `inquiry_*` by `placement`) | Vercel → Analytics → Events |
| Delivery failures | Vercel → Logs, filter `[leads]` |
| Render errors | `page_error` analytics event; Vercel → Logs |
| Uptime | An external monitor (Better Stack, UptimeRobot) on `/` and `/inquire`, alerting by email or phone. Recommended; not configured from this repository. |

A useful log drain or alert: notify when any log line contains `[leads:undelivered]`, or `[leads]` with `failed` or `no delivery channel`. An undelivered lead's details are in that log line, so it can be recovered by hand.

## Staging and releases

- Every branch and pull request gets a **preview deployment** on Vercel: review there, never on production.
- `main` is production. CI must be green (identity guard, type-check, lint, build, dependency audit, end-to-end checks) before merging. No production deployment or domain change without Eric's go-ahead.
- Rollback: Vercel → Deployments → choose the last good deployment → **Promote to Production**. Deployments are immutable, so a rollback is exact.
- Reproducible builds: `npm ci` from the committed lockfile on Node 22.

## Backups

- **Code and content** live in git; every version of the site is recoverable.
- **Photography**: production derivatives live in `public/media/` in git; originals stay outside git, untouched, in the shoot's own archive (docs/MEDIA.md). The rights register `docs/media/RIGHTS_REGISTER.csv` is committed.
- **Leads** live in the inbox and, if configured, the CRM/sheet. The site itself stores no personal data, so there is no database to back up.

## Secrets

Keys (`RESEND_API_KEY`, `LEADS_WEBHOOK_SECRET`, `INVITE_SECRET`) live only in Vercel environment variables, never in the repository or in client code. Only `NEXT_PUBLIC_*` values reach the browser, and none of them is secret. Give collaborators the least access they need on the Vercel team.
