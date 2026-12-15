# MONITORING

What to watch, where the signal comes from, and what should page a human.
Every number in this document comes from a record the application actually
writes — there are no synthetic counters.

---

## 1. Health and liveness

### API

```bash
curl -fsS https://app.example.com/api/health
```

```json
{
  "ok": true,
  "db": "connected",
  "providers": {
    "storage": "r2",
    "stt": "assemblyai",
    "payments": "razorpay",
    "email": "resend",
    "google": "google",
    "queue": "bullmq"
  },
  "mockMode": false,
  "version": "1.0.0"
}
```

Use it as the **liveness** probe. `ok` is `true` only when the MongoDB
connection is in state `1` (connected), so it doubles as a readiness signal for
the database.

- Liveness probe: `GET /api/health`, expect HTTP 200.
- Readiness probe: same endpoint, additionally require `body.ok === true` and
  `body.db === "connected"`.
- `mockMode: true` in production is a configuration bug — the production guard
  should have prevented startup. Treat it as an alert.

### Worker

The worker has no HTTP endpoint. Liveness is therefore observed indirectly:

- the process must stay up under a supervisor (systemd/Kubernetes),
- the `jobs` collection must keep moving (see §3),
- the worker writes one line per finished job to stdout.

If the worker dies, jobs stay `queued` and the API keeps accepting uploads.
That is why the queue-depth alert in §5 is the real worker-health signal.

## 2. Logs

### API

The API writes **structured JSON** to stdout in production (one JSON object
per line) and a compact human-readable line in development. Fields:

| Field | Meaning |
| --- | --- |
| `time` | ISO 8601 timestamp |
| `level` | `info` \| `warn` \| `error` |
| `event` | Event name, e.g. `http.request`, `http.error`, `api.listening` |
| `requestId` | Correlation id — also returned as the `x-request-id` response header |
| `method`, `path`, `status`, `durationMs` | Per-request line |
| `userId` | Authenticated user, when known |

Errors (HTTP 5xx) are logged with `event: "http.error"` and include the error
code and message. **Stack traces are never sent to the client**, but they are
present in the server log for 5xx.

Two more API events are worth alerting on:

| Event | Meaning | Action |
| --- | --- | --- |
| `api.unhandled_rejection` | A promise was rejected and nobody handled it. The process keeps serving, but the request that caused it is suspect — treat it as a defect, not a transient error. | Page the developer; the stack is in the log. |
| `api.uncaught_exception` | The process state can no longer be trusted and the API exited with code 1. The supervisor restarts it. | Page immediately and check the restart count. |

Example:

```json
{"time":"2026-12-15T09:14:02.118Z","level":"info","event":"http.request","requestId":"3f2c…","method":"GET","path":"/api/projects","status":200,"durationMs":42.7,"userId":"66a1…"}
```

Ship stdout to your aggregator (CloudWatch, Datadog, Loki, …). Because each
line is a JSON object, no parser or grok pattern is required; index `level`,
`event`, `status` and `durationMs`.

### Worker

The worker writes human-readable lines (`[worker] <type> <id> finished in Ns`,
`[worker] polling every 1500ms`, `[worker] BullMQ worker started`) and errors
to stderr. The worker does not yet emit JSON — treat its output as text and
alert on the error lines.

### Correlation

Every API response carries `x-request-id`. When a user reports a problem,
ask for that header value and grep the API log for it. The client does not send
its own request id, so the id is generated server-side unless the caller
supplies `x-request-id`.

## 3. Queue and job health

Every unit of work is a document in the `jobs` collection.

| Field | Values |
| --- | --- |
| `type` | `transcribe` \| `export` \| `cleanup` |
| `status` | `queued` \| `processing` \| `done` \| `failed` \| `cancelled` |
| `stage` | Human-readable sub-stage, e.g. `transcribing`, `preparing`, `rendering` |
| `attempts` | Retry count |
| `error.message` | Last failure reason (present on `failed`) |
| `lockedBy`, `lockedAt` | The worker that claimed the job; `lockedAt` is refreshed every 60 s as a heartbeat |
| `queuedAt`, `startedAt`, `completedAt` | Job timeline |

Useful checks:

```js
// Jobs waiting longer than 10 minutes.
db.jobs.countDocuments({
  status: { $in: ["queued", "processing"] },
  queuedAt: { $lt: new Date(Date.now() - 10 * 60 * 1000) }
});

// Failure rate over the last hour.
db.jobs.aggregate([
  { $match: { createdAt: { $gte: new Date(Date.now() - 3600e3) } } },
  { $group: { _id: "$status", n: { $sum: 1 } } }
]);

// Jobs stuck in processing (heartbeat not advancing) — the worker died mid-job.
// A lock older than 3 minutes is stale and is reclaimed automatically by the
// next worker, so this query finds jobs that keep failing and being re-claimed.
db.jobs.find({
  status: "processing",
  lockedAt: { $lt: new Date(Date.now() - 15 * 60 * 1000) }
});
```

In production the same information is available through the admin console's
**Jobs** tab (queue, stage, status, attempts, last error, retry/cancel
actions).

### Retention sweep

The API process runs the cleanup loop hourly (`server/src/services/cleanup.js`):
expired upload sessions are deleted and videos past `retentionDeleteAt` are
removed from storage. The worker also processes `cleanup` jobs. A rising count
of videos with `deletedAt: null` and `retentionDeleteAt < now` means the sweep
is not running.

## 4. Business metrics

These come from the same collections the app writes, so they can be computed
in MongoDB or read from the admin console's **Overview** tab.

| Metric | Source | Why it matters |
| --- | --- | --- |
| Token balance | `SUM(deltaSeconds)` over `token_ledger` per workspace | The ledger is append-only; a balance that does not equal the sum is a bug, not a rounding issue |
| Reserved vs. available | negative `reserve` rows vs. `charged` markers | A workspace with a large reserved balance and no jobs is stuck work |
| Revenue | `SUM(totalPaise)` over paid `orders` | Finance reconciliation |
| Paid order count | `orders` where `status ∈ {paid, captured}` | Conversion |
| Job failure rate | `jobs` grouped by status | Provider or renderer regressions |
| Processing cost | `SUM` of charged ledger deltas | Minutes actually billed to workspaces |
| Open tickets | `tickets` where `status ≠ resolved` | Support load |
| Referral conversion | `referrals` grouped by status | Growth feature health |

The admin console computes these server-side in `adminOverview()` — the same
numbers are available without a dashboard.

### Ledger integrity check

The balance is **not** cached: `getBalanceSeconds(workspaceId)` is always
`SUM(deltaSeconds)` over the workspace's `token_ledger` rows. The
`workspaces.ledgerVersion` counter is the write-conflict point that serialises
ledger mutations per workspace inside a transaction — it is not a balance.

Run this periodically (and after any incident):

```js
// Every workspace's ledger must sum to the balance the API reports.
// The ledger's Mongoose guards reject updates and deletes, so a discrepancy
// means a write bypassed the ledger service.
db.token_ledger.aggregate([
  { $group: {
      _id: "$workspaceId",
      sum: { $sum: "$deltaSeconds" },
      entries: { $sum: 1 },
      reserves: { $sum: { $cond: [{ $eq: ["$kind", "reserve"] }, 1, 0] } },
      charges: { $sum: { $cond: [{ $eq: ["$kind", "charge"] }, 1, 0] } },
      releases: { $sum: { $cond: [{ $eq: ["$kind", "release"] }, 1, 0] } }
  } },
  { $sort: { sum: 1 } }
]);
```

Read the result as: every workspace's `sum` must equal the balance shown in
the UI, every workspace must have at least one `welcome` credit row, and the
number of `reserve` rows must equal the number of `charge` + `release` rows
per job (a reserve that was never charged or released is a leaked
reservation and should be investigated).

The `token_reservations` collection is the authoritative view of that
transition — one row per job with `status` in `reserved` | `charged` |
`released`:

```js
// Reservations that were never settled.
db.token_reservations.find({ status: "reserved", expiresAt: { $lt: new Date() } });
```

`reserved` rows past their `expiresAt` (24 h by default) are reservations
whose job never reported back — investigate the matching job before releasing
them, because a late `charge` would otherwise be counted twice.

A correction must be an **append-only** compensating row with a clear reason —
never an update to `token_ledger`, and never a hand-edited balance. Record the
incident in `audit_logs`. Compare the offending code path against
`server/src/services/ledger.js`: every balance mutation must go through that
service.

## 5. Alerts

Start with these; tune thresholds to your traffic.

| # | Alert | Condition | Severity |
| --- | --- | --- | --- |
| A1 | API down | `/api/health` fails 3× in 5 min | Page |
| A2 | Database disconnected | `db !== "connected"` for 2 min | Page |
| A3 | Mock provider in production | `mockMode: true` in `/api/health` | Page (config bug) |
| A4 | Queue backed up | Jobs `queued` for > 10 min ≥ 5 | Page |
| A5 | Worker stuck | Jobs `processing` with `lockedAt` older than 15 min ≥ 1 (reclaimed after 3 min, so this means repeated failure) | Page |
| A6 | Job failure rate | > 25 % of jobs failed in 15 min | Page |
| A7 | Transcription failures | `transcribe` jobs failing with the same `error.message` 5× in 10 min | Page (AssemblyAI or ffmpeg) |
| A8 | Export failures | `export` jobs failing 5× in 15 min | Warn (Chrome / disk) |
| A9 | 5xx spike | > 5 % of requests returning 5xx over 5 min | Page |
| A10 | Latency | p95 `durationMs` > 1500 ms for `/api/projects*` over 10 min | Warn |
| A11 | Rate-limit spike | > 50 `RATE_LIMITED` responses in 10 min | Warn (abuse) |
| A12 | Ledger mismatch | the §4 integrity query shows a workspace whose ledger sum does not match the balance the API reports | Page |
| A13 | Disk pressure (worker) | free space < 20 % | Page (renders fill the disk) |
| A14 | Mail failures | `email` provider errors > 10 in 10 min | Warn |
| A15 | Redis errors | BullMQ connection errors in the worker log | Page |
| A16 | Upload finalisation timeouts | `409 UPLOAD_FINALIZING` responses ≥ 5 in 15 min | Warn (slow disk or R2) |
| A17 | Unhandled rejections | `event: "api.unhandled_rejection"` in the API log | Page (defect) |

A1/A2/A3 are the "the deploy is wrong" alerts — they fire immediately after a
bad configuration change.

## 6. Dashboards

Four panels are enough to run the service.

### 1. API traffic
- Request rate by route (top 10).
- Status-code split (2xx/3xx/4xx/5xx).
- p50/p95/p99 `durationMs`.
- 4xx by error code (`RATE_LIMITED`, `FORBIDDEN`, `UNAUTHORIZED`).

### 2. Jobs
- Jobs by status over time.
- Median and p95 job duration by type.
- Failure count by `error.message` (top error strings).
- Oldest `queued` job age.

### 3. Money
- Orders per day by status.
- Revenue per day (paid only).
- Token minutes charged per day.
- Outstanding reservations (balance − available).

### 4. Provider health
- AssemblyAI transcript latency and failures (from job stages).
- Resend delivery failures.
- R2 upload/download errors.
- Render durations and Chrome failures.

The admin console's **Overview** tab provides the numbers for panels 2 and 3
directly (users, queued/failed jobs, total jobs, failure rate, revenue, paid
orders, processing cost, open tickets, projects) plus sign-up and revenue
charts.

## 7. Incident runbooks

### Transcription failures

1. Check a failed job's `error.message` in the Jobs tab.
2. `error.code` from AssemblyAI usually means an invalid key or a rejected
   file — the job stores the provider's message verbatim.
3. Confirm `ASSEMBLYAI_API_KEY` is present and the provider is
   `assemblyai` in `/api/health`.
4. Re-run the job from the Jobs tab (retry) after the fix.

### Export failures

1. Check the worker's disk space and that Chrome is installed
   (`REMOTION_BROWSER_EXECUTABLE` or auto-detection).
2. A `chrome` crash usually means the worker host ran out of memory — reduce
   `REMOTION_CONCURRENCY` (already 1 by default) and the container memory
   limit's headroom.
3. Retry the export from the Jobs tab; the project and captions are untouched.

### Queue backlog

1. `A4` fired: confirm the worker process is running and connected to Redis.
2. If the worker is running, the backlog is throughput, not failure — add a
   worker instance (each worker has concurrency 1; scale out, not up).
3. If the worker is down, restart it before touching queued jobs; the worker
   resumes from the `jobs` collection.

### Ledger mismatch (A12)

1. Do not attempt a manual balance fix.
2. Capture the affected workspace id and the full ledger for that workspace.
3. The correct repair is an **append-only** correction entry, never an update
   to `token_ledger` or to the cached balance — append a compensating row with
   a clear reason and record the incident in `audit_logs`.
4. Compare the offending code path against `server/src/services/ledger.js`:
   every mutation of a balance must go through that service.

### Suspected abuse

- `A11` firing together with many `RATE_LIMITED` responses on login,
  redemption, review-link or contact endpoints is a scripted attack.
- The per-endpoint limits are configurable only in the test environment
  (`RATE_LIMIT_*` variables); in production they are fixed constants in
  `server/src/security.js`. Raise a limit only with a decision record in
  `DECISIONS.md`.

## 8. Maintenance schedule

| Frequency | Task |
| --- | --- |
| Daily | Review the overnight alert summary; check the ledger integrity query. |
| Weekly | Review job failure rates and slow queries; check worker disk usage. |
| Monthly | Run the restore drill from `DEPLOYMENT.md` §7 and record the date. |
| Monthly | Review Atlas backup retention and R2 versioning. |
| On every deploy | Confirm `/api/health` shows `mockMode: false` and the expected providers; confirm one transcription and one export complete. |
