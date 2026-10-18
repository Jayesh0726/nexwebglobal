# Project inquiry inbox

The inquiry form sends a JSON request to `POST /api/inquiries`. In development, Vite must mount `handleInquiry` from `server/inquiries.mjs` on this path. The production server serves the built `dist` site and this endpoint together.

## Run

Build the site with `npm run build`, then run `node server/index.mjs` (or the root `npm start` script). The default address is `http://127.0.0.1:4173`. `HOST` and `PORT` can override it. To bind for deployment behind a reverse proxy, set the appropriate host such as `0.0.0.0` in your deployment environment.

Submissions are stored as one JSON record per line in `.data/inquiries.jsonl`. Set `INQUIRIES_DIR` to an absolute directory outside the site build to use persistent storage elsewhere. This directory must be writable by the Node process and should be accessible only to the site operator. Keep it out of source control and backups with public access. The HTTP server exposes no inbox read route and never serves `.data`.

The interface explicitly identifies this as a local demo inbox. No notification email is sent. A visitor can download their brief after a confirmed save.

## API

Send `Content-Type: application/json` with these properties:

| Field | Accepted value |
| --- | --- |
| `name` | Required string, 1–120 characters after trimming |
| `email` | Required valid email string, maximum 254 characters |
| `company` | Optional string, maximum 160 characters |
| `projectType` | `website`, `web-app`, `mobile-app`, `saas`, `ui-ux`, `ai-automation`, `cloud-devops`, `ecommerce`, `other` |
| `budget` | Empty or `under-1l`, `1l-3l`, `3l-5l`, `5l-plus`, `discuss` |
| `message` | Required string, 20–5,000 characters after trimming |
| `consent` | Required literal `true` |
| `website` | Honeypot; empty string or omitted |

A successful append returns `201` with `{ ok: true, id, createdAt, message }`. The stored record includes the normalized fields, UUID, and UTC creation time. Validation returns `422` with `{ ok: false, message, errors }`, where errors are keyed by field. Other responses include malformed JSON `400`, oversize requests `413`, unsupported content type `415`, rate limiting `429` with `Retry-After`, and a storage failure `503`. Requests are capped at 16 KiB. The rate limit is 12 attempts per source IP in 15 minutes, stored in memory and reset on a process restart.

## Before a live launch

1. Configure a genuine destination and an email provider in the server environment. Keep API keys in environment variables. Use a verified sender domain and provider SDK/API; never put credentials in browser code.
2. Add delivery after storage succeeds, ideally through a durable outbox with retries so an email outage cannot lose an inquiry. Keep the visitor's address in `Reply-To`, not the sender address. Escape user content if generating HTML email.
3. Update the form and success messages only after delivery and its failure states are implemented. Current copy correctly says that no email is sent.
4. Replace demonstration privacy/terms text with approved company details, retention periods, and contact channels. Choose and implement a retention/deletion policy for the inbox and its backups.
5. Deploy with HTTPS and persistent private storage. Multiple application instances should share a database or inbox service rather than independent local files. Set a shared upstream rate limit behind the reverse proxy; this handler deliberately does not trust client-supplied forwarding headers.

Run the isolated backend checks with `node --test server/inquiries.test.mjs`. They create and remove a temporary directory; no sample submission is written to the real inbox.
