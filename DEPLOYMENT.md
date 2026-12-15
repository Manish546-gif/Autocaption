# DEPLOYMENT

How to run SUBSCRIPT outside the local development sandbox. Everything here is
derived from the code in this repository — there is no separate infrastructure
repository and no assumed vendor account.

The application is three processes plus three managed services:

| Process | Package | Responsibility |
| --- | --- | --- |
| API | `@subscript/server` | Express 5 HTTP API, auth, billing, admin, signed file URLs |
| Worker | `@subscript/worker` | Queue consumer: STT, probing, thumbnails, Remotion renders, retention sweep |
| Web | `@subscript/client` | Vite build output — static SPA + prerendered marketing pages |

| Service | Why it is required in production |
| --- | --- |
| MongoDB (Atlas) | `MONGODB_URI` — the only datastore. Multi-document transactions are required for token, gift and coupon operations, so a replica set is mandatory |
| Redis | `QUEUE_DRIVER=bullmq` — job queue between API and worker |
| Cloudflare R2 | `STORAGE_PROVIDER=r2` — private object storage for uploads and exports |

---

## 1. Prerequisites

- Node.js 22 or newer (the repository declares `engines.node >= 22`; Node 24 is what CI and the container images use).
- npm 10 or newer (workspaces are used).
- A Chrome/Chromium binary for Remotion rendering, or `REMOTION_BROWSER_EXECUTABLE` pointing at one.
  On Debian/Ubuntu: `apt-get install -y chromium`. On a slim image, also install
  `npx playwright install --with-deps chromium` if you let Remotion download its own browser.
- A Unix-like host is assumed for the worker (file descriptors, `ffmpeg-static` binaries).

## 2. Environment

```bash
cp .env.example .env.production
```

Fill in every value below. The server and the worker **refuse to start** under
`NODE_ENV=production` if a mock provider is selected or a required secret is
missing (see `shared/src/backend/config.js`), so a misconfigured deploy fails
loudly instead of silently serving mock data.

| Variable | Production value | Notes |
| --- | --- | --- |
| `NODE_ENV` | `production` | Enables the fail-fast guards and disables `SEED_DEMO` |
| `PORT` | `3001` (or any) | The API listens here |
| `CLIENT_ORIGIN` | `https://app.example.com` | Used for CORS and the same-origin CSRF check |
| `PUBLIC_SITE_URL` | `https://app.example.com` | Canonical URLs for prerendered marketing pages |
| `SESSION_SECRET` | 48+ random bytes | `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `MONGODB_URI` | `mongodb+srv://…` | Must be a replica set (transactions) |
| `MONGODB_DB` | `subscript` | |
| `QUEUE_DRIVER` | `bullmq` | Production rejects `local` |
| `REDIS_URL` | `redis://…` | |
| `STORAGE_PROVIDER` | `r2` | Production rejects `local` disk storage |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_ENDPOINT` | R2 bucket + scoped API token | The bucket must be **private**; the app never makes objects public |
| `STT_PROVIDER` | `assemblyai` | Production rejects `mock` |
| `ASSEMBLYAI_API_KEY` | AssemblyAI key | |
| `PAYMENTS_PROVIDER` | `razorpay` | Production rejects `mock` |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Razorpay keys | The webhook secret is used for signature verification |
| `EMAIL_PROVIDER` | `resend` | Production rejects `mock` |
| `RESEND_API_KEY`, `EMAIL_FROM` | Resend key + verified sender | |
| `GOOGLE_AUTH_PROVIDER` | `google` | Production rejects `mock` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth client | The client id is also returned to the browser by `/api/auth/google/config` |
| `REMOTION_BROWSER_EXECUTABLE` | optional | Leave blank to auto-detect |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `ADMIN_ROLE` | one-time | Only needed for the first `npm run seed`; unset the password afterwards |

Other supported variables are documented inline in `.env.example` (upload size,
video duration, retention, AssemblyAI model fallback order, translation
provider, queue poll interval, worker API origin).

### Secrets handling

- `.env` is gitignored. Never commit it; never paste a key into an issue.
- In production inject the values from your platform's secret store
  (Kubernetes Secret, systemd `EnvironmentFile=`, Docker `--env-file`, or a
  managed secret manager) rather than writing them into an image layer.
- `ADMIN_PASSWORD` is only read by the seed script. Set it for the initial
  seed run and remove it from the environment afterwards.

## 3. Build

```bash
npm ci
npm run lint
npm test
npm run build            # client SPA + prerender output in client/dist
```

`npm run build` emits `client/dist` (the deployable static site, including the
prerendered marketing pages) and `client/dist-ssr` (the build artefacts used by
the prerender step — it does not need to be served).

The worker bundles the Remotion composition at render time, so it does not need
a separate build step; it does need its fonts copied:

```bash
npm run fonts -w @subscript/worker   # copies @fontsource files into worker/public
```

## 4. Database preparation

```bash
# One-off: create the first super admin and the default catalogue/settings.
ADMIN_EMAIL=owner@example.com ADMIN_PASSWORD='…' npm run seed

# One-off: make sure every index declared in shared/src/models/*.js exists.
npm run sync-indexes
```

`npm run sync-indexes` is required after the first deploy and after any model
change: the token ledger's append-only guards, the unique gift/coupon/referral
indexes and the audit-log guards are enforced by indexes and Mongoose hooks.

The Atlas connection string must use a **replica set** and `retryWrites=true`.
The server refuses to start when transactions are unavailable, because token
reserve/charge/release, gift redemption and coupon redemption are transactional.

### Audit-log immutability

`audit_logs` is append-only in code: Mongoose middleware blocks `updateOne`,
`findOneAndUpdate`, `deleteOne` and `deleteMany`, and there is no route that
mutates an audit entry. For defence in depth, give the application a database
user that is **not** granted update/delete on that collection, and enable Atlas
backup plus point-in-time recovery (see §7).

## 5. Running the processes

### API

```bash
NODE_ENV=production node server/src/index.js
```

or

```bash
npm start
```

The API exposes `GET /api/health`, which reports database connectivity and the
active providers. Use it as the container/orchestrator liveness probe.

### Worker

```bash
NODE_ENV=production node worker/src/index.js
```

The worker consumes the BullMQ queue, runs transcription, probing, thumbnail
and export jobs, and performs the retention sweep. It needs the same
environment as the API, plus `WORKER_API_ORIGIN` if the API is reachable at a
different origin than the default.

### Web

Serve `client/dist` as static files with:

- SPA fallback: unknown paths → `index.html` (except files that exist).
- `Cache-Control: no-cache` for `index.html` and the prerendered HTML.
- Long-lived immutable caching for hashed assets under `assets/`.

### Recommended topology

Put the API and the static web behind one origin (same host, or one CDN +
reverse proxy that routes `/api` to the API and everything else to the static
site). The app is built for a single origin: session cookies are `httpOnly`,
`secure` in production and `sameSite=lax`, and cookie-authenticated mutations
are checked against `CLIENT_ORIGIN`.

A minimal nginx routing sketch:

```nginx
server {
  listen 443 ssl http2;
  server_name app.example.com;

  root /srv/subscript/client/dist;
  index index.html;

  location /api/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_request_buffering off;   # required for tus uploads
    client_max_body_size 1024m;    # 1 GB video ceiling
    proxy_read_timeout 300s;
  }

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

`proxy_request_buffering off` and a raised body limit are required for the
resumable tus upload path to work through a reverse proxy.

### Process supervision

Run both the API and at least one worker under a supervisor that restarts on
failure and drains on stop:

```ini
# /etc/systemd/system/subscript-api.service
[Unit]
Description=SUBSCRIPT API
After=network-online.target
[Service]
EnvironmentFile=/etc/subscript/api.env
ExecStart=/usr/bin/node /srv/subscript/server/src/index.js
WorkingDirectory=/srv/subscript
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
```

Create an equivalent unit for the worker (`worker/src/index.js`). The worker
should not run as `root`; Remotion launches Chrome, and Chrome refuses to run
as root without `--no-sandbox`, which this project does not add.

## 6. Vendor configuration

### Cloudflare R2

- Create a **private** bucket.
- Create an API token scoped to that bucket only (`Object Read & Write`).
- The S3-compatible endpoint is `https://<account-id>.r2.cloudflarestorage.com`.
- The app never sets a public bucket policy; downloads go through short-lived
  presigned URLs, and local files go through HMAC-signed expiring URLs.

### Razorpay

- Create a webhook endpoint pointing at `https://app.example.com/api/payments/webhook`.
- Subscribe to `payment.captured` (and `payment.failed` if you want failure
  records).
- Set the webhook secret as `RAZORPAY_WEBHOOK_SECRET`.
- The handler verifies the signature against the **raw** body, deduplicates by
  `providerEventId`, and recomputes the amount from the pack on the server.
  Amounts sent by the client are never trusted.

### Resend

- Verify the sending domain, then set `EMAIL_FROM` to a verified address.
- The app sends transactional mail for welcome, password reset, gift codes,
  referral rewards, review links, ticket replies and retention notices.

### Google OAuth

- Create a Web application OAuth client.
- Add `https://app.example.com` to **Authorized JavaScript origins** and
  `https://app.example.com/auth/google/callback` to **Authorized redirect URIs**.
- Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
- The client id is served to the browser by `/api/auth/google/config`; the
  secret never leaves the server.

### AssemblyAI

- Create an API key and set `ASSEMBLYAI_API_KEY`.
- The worker extracts a mono MP3 with `ffmpeg-static` and uploads it directly,
  so private storage never needs to be publicly reachable.

## 7. Backups and restore

### What to back up

| Data | Where it lives | Why |
| --- | --- | --- |
| Business records | MongoDB (`token_ledger`, `orders`, `gifts`, `coupon_uses`, `referrals`, `audit_logs`, `users`, `workspaces`, `projects`, `styles`, `clients`, `tickets`) | Source of truth for balances, revenue and the audit trail |
| Uploaded and rendered media | R2 bucket | Private objects; can be re-created from source only if the source still exists |

### MongoDB backup

Atlas has continuous cloud backups with point-in-time recovery (PITR) — enable
it and set a retention window that covers your longest financial reporting
period (at least 30 days, or the regulatory minimum for your region). Enable
cross-region backup if the data must survive a regional failure.

For a self-managed replica set, use `mongodump`/`mongorestore`:

```bash
# Backup (from a host that can reach the cluster)
mongodump --uri="$MONGODB_URI" --archive="subscript-$(date +%F).gz" --gzip

# Restore into a clean cluster
mongorestore --uri="$MONGODB_URI" --archive="subscript-2026-12-15.gz" --gzip --drop
```

### R2 backup

R2 objects are not included in the MongoDB backup. Either:

- enable R2 object versioning and keep previous versions for a defined window,
  or
- mirror the bucket to a second bucket/location on a schedule.

### Restore drill

1. Restore MongoDB into a scratch database (`MONGODB_DB=subscript_restore`).
2. Point a staging API at it with `NODE_ENV=production` but the real secrets;
   confirm `GET /api/health` reports `db: connected`.
3. Spot-check:
   - a workspace's token balance equals the sum of its `token_ledger` rows,
   - the most recent `audit_logs` rows are present,
   - a paid order still has its invoice.
4. Re-point R2 traffic if media was restored too, and run one export end-to-end.

A restore is only "done" when step 3 passes. Record the date of the drill.

### Retention

The worker deletes videos and derived media older than
`VIDEO_RETENTION_DAYS` (default 30) and notifies the owner in-app and by
email. Transcripts, captions, ledger entries and audit records are retained
regardless — they are financial and contractual records.

## 8. Deploy checklist

- [ ] `npm ci && npm run lint && npm test && npm run build` pass on the release commit.
- [ ] `NODE_ENV=production` with no mock provider selected; the API starts.
- [ ] `GET /api/health` returns `ok: true` and `mockMode: false`.
- [ ] `npm run sync-indexes` has been run against the production database.
- [ ] The first super admin exists; `ADMIN_PASSWORD` has been removed from the environment.
- [ ] R2 bucket is private; Razorpay webhook secret, Resend key, Google client and AssemblyAI key are set.
- [ ] The worker is supervised and has picked up a job (see `MONITORING.md`).
- [ ] Atlas continuous backup + PITR is enabled; a restore drill has been performed.
- [ ] The worker host has Chrome installed and `REMOTION_BROWSER_EXECUTABLE` (or auto-detection) works.
- [ ] TLS is terminated in front of the app and `CLIENT_ORIGIN`/`PUBLIC_SITE_URL` use the `https://` origin.
- [ ] `.env` is not present in the image, the repository, or any log.
