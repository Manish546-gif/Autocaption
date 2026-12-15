# SUBSCRIPT

AI captions for video editors: upload a cut, get word-timed captions (live
AssemblyAI in this environment), edit and style them with layered effect
presets, preview and export through one Remotion composition, and share a
private review link with clients. Built with JavaScript/JSX, React 19, Vite 8,
Express 5, Mongoose 9 on MongoDB, and a separate Node worker that renders with
Remotion. No Supabase.

## Quick start

## Requirements

Node.js 22 or newer (Node 24 is what this environment runs). Optional: system
Chrome for Remotion rendering (otherwise Remotion downloads its own).

```powershell
copy .env.example .env
npm install
npm run dev
```

`npm run dev` starts:

| Process | Address | Notes |
| --- | --- | --- |
| MongoDB | internal | `mongodb-memory-server` single-node replica set (`scripts/local-mongo.js`); real MongoDB, not a mock |
| API server | http://localhost:3001 | Express 5, seeds demo accounts |
| Worker | — | Local DB queue polling; STT, probing, exports |
| Client | http://localhost:5173 | Vite dev server proxying `/api` |

Local demo accounts (development only):

- Editor: `demo@subscript.local` / `DemoEditor123!` — 20 welcome minutes on first seed
- Admin: `admin@subscript.local` / `SubscriptAdmin123!`

### Live transcription

The local `.env` in this environment sets `STT_PROVIDER=assemblyai` with a real
`ASSEMBLYAI_API_KEY` (never committed; `.env` is gitignored). The worker
extracts mono MP3 with `ffmpeg-static` and uploads it to AssemblyAI, then polls
for word-level timings.

- If `STT_PROVIDER=assemblyai` but the key is blank: development logs a warning
  and falls back to the deterministic mock; **production refuses to start**.
- `STT_PROVIDER=mock` is local-dev only.

### Other local defaults

| Area | Development default | Production |
| --- | --- | --- |
| Database | ephemeral memory replica set | `MONGODB_URI` required |
| Queue | MongoDB-backed local queue | `QUEUE_DRIVER=bullmq` + `REDIS_URL` required |
| Storage | private disk + HMAC signed expiring URLs | Cloudflare R2 presigned URLs |
| Payments | mock Razorpay-compatible order/webhook/ledger path | Razorpay keys + webhook secret |
| Email | JSON files in `server/.mail` + log | Resend |
| Google sign-in | guarded mock | Google OAuth client |

All production guards live in `shared/src/backend/config.js`; the server and
worker fail fast on missing credentials or mock providers under
`NODE_ENV=production`.

## Commands

```powershell
npm run dev           # mongo + api + worker + client
npm run lint          # ESLint flat config (ignores generated .github/modernize tooling)
npm test              # Vitest: shared, server, worker, client
npm run build         # client SPA + SSR prerender build
npm run test:e2e      # Playwright happy path (needs `npm run dev` running)
npm run seed          # seed demo data against the configured database
npm run sync-indexes  # ensure Mongo indexes on the configured database
npm run render:test-effects -w @subscript/worker -- --presets --language-mp4 --overlay-preset
```

The last command renders one PNG per preset in English, Hinglish and Hindi to
`server/.data/render-tests/preset-frames/` (gitignored), writes
`preset-results.json`, renders synthetic Slam MP4s in the three languages and a
Paint Brush ProRes 4444 overlay. `EFFECTS.md` records the results.

### Dev restarts

`npm run dev` restarts the API and the worker through `scripts/dev-watch.js`,
which watches only `server/src`, `worker/src` and `shared/src`. Node's own
`--watch` follows every imported module, which on Windows pulls `node_modules`
into the watch set — the watcher then fires on unrelated package writes and
restarts a process in the middle of a transcription or an export.

### Testing against the production build

The E2E suite can run against the built app instead of the dev server, which
is the configuration that actually ships:

```powershell
npm run build
npm run start -w @subscript/server      # no file watching
npm run start -w @subscript/worker
npx vite preview --port 5173 --host     # serves dist/ and proxies /api
npm run test:e2e
```

## What works (and what does not)

### Working and verified here

- **Auth and workspace**: email/password, mock Google in dev, password reset,
  rotating refresh sessions, rate limits, same-origin CSRF checks, audit log.
- **Upload to captions**: Uppy + tus resumable upload, server-side magic
  byte and 1 GB size validation (video length is not capped — a long edit is
  billed by its actual length, and the editor saves and exports transcripts
  that run past the 5-minute mark), live AssemblyAI word timings,
  low-confidence flags, transcript editing (split, merge, delete, timing,
  find/replace), autosave with conflict detection, undo/redo.
- **Editor**: layer-preset rebuilding with 35 presets (34 available), scope
  selection (word / line / selected lines / all), inspector for typography,
  colours, strokes, position, transform, motion layers, safe areas and
  multi-track timeline. Custom fonts upload (≤ 2 MB WOFF2/WOFF/TTF/OTF) are
  stored with the project style and used in preview and export.
- **Preview and export**: one `CaptionComposition` powers the editor Player,
  review page, export page preview and worker renders. Exports: MP4 (H.264),
  transparent overlay (ProRes 4444, rejected when a video-dependent effect is
  active) and SRT. Local renders serve the single source video over an
  ephemeral loopback HTTP server with Range support.
- **Export screen**: real project preview/title/size estimate; polls the real
  export record and shows actual size when ready; history with signed download.
- **Tokens and billing**: append-only `token_ledger` with reserve/charge/release,
  packs, server-priced orders, verified/idempotent webhook handling, coupons
  with atomic redemption, gifts with atomic single redemption, referrals,
  invoices, admin panel with audited mutations.
- **Clients and review**: client records with custom word lists and brand
  styles (`/app/clients`), saved styles editable from the editor's Brand tab,
  private review links with timestamped comments, approve and request-changes
  flows.
- **Billing surface**: token packs, order history and signed invoices from the
  API; a referral panel with the user's own code, share link, reward counters
  and a field to apply a friend's code.
- **Admin console**: thirteen tabs — overview (users, revenue, job failure
  rate, processing cost, charts, recent audit), users (search, detail,
  suspend/restore, token adjustment with a reason), jobs, orders (invoice and
  refund), catalogue, coupons, gifts, referrals (reward/reject), templates,
  tickets, announcements, feature flags and the immutable audit log. Support
  admins can read but cannot change prices or roles.
- **In-app notifications**: a bell with an unread badge, a notification panel
  and read receipts, backed by the notifications API.
- **Tests**: shared (presets, graphemes, captions, transliteration), server
  (auth, tenant isolation, ledger integrity, gift/coupon atomicity, idle-token
  denial, export validation, admin role boundaries, review rate limiting,
  exactly-once referral payout), worker (STT adapters, render pipeline units),
  client component tests (login, dashboard, clients, billing, gifts, export,
  review, editor, admin, app shell), Playwright happy path.

### Deliberately unavailable (not faked)

- **Sound effects**: no licence-verified audio assets bundled; the tab is
  disabled with a reason.
- **Text behind speaker**: no commercially licensed segmentation model;
  `behind-speaker-giant` is marked unavailable.
- **Real 3D / WebGL**: 3D presets use CSS 3D transforms and layered shadows
  (`@remotion/three`, `@remotion/skia`, `three` are not installed).
- **Full video transform manipulation**: inspector fields work; canvas
  drag/resize/rotate handles are not implemented. Timeline clip drag/trim is
  limited to captions; no waveform.
- **Source-specific caption adapters**: the seven reference projects were
  reviewed and licence-checked (see `LICENSES.md`) but no code was imported.
  All presets are original recipes; see `EFFECTS.md`.
- **All-preset MP4/overlay parity**: every available preset has three-language
  PNG frames; MP4 is verified for Slam and overlay for Paint Brush. Per-preset
  MP4 renders are tracked in `EFFECTS.md` and `BLOCKERS.md`.

## Project layout

```
client/   React 19 + Vite 8 SPA (player, editor, export, review, admin)
server/   Express 5 API, services, models via shared, seed and tests
worker/   STT + media + Remotion renderer + queue loop
shared/   Zod schemas, models, caption utils, templates, effects, backend config
scripts/  local MongoDB launcher
e2e/      Playwright happy path
code/     Original design reference — never modified
```

## Documentation

- `EFFECTS.md` — all 35 presets, sources, licences, per-language test results, limitations.
- `LICENSES.md` — dependency and reference-project licence review.
- `EDITOR_PROGRESS.md`, `EDITOR_AUDIT.md` — editor rebuild phases and audit.
- `PROGRESS.md` — overall phase checklist.
- `DECISIONS.md` — architecture and behaviour decisions.
- `BLOCKERS.md` — real external blockers and unavailable features.
- `DEPLOYMENT.md` — production topology, provider setup, index sync, backups and the restore drill.
- `MONITORING.md` — health checks, log format, queue and ledger-integrity queries, alerts and incident runbooks.
- `.env.example` — every environment variable with production notes.
- `AGENTS.md` — project rules.

## Production checklist (not yet done in this environment)

- Provide real credentials: MongoDB Atlas URI, Cloudflare R2, Redis (BullMQ),
  Razorpay, Resend, Google OAuth, and an AssemblyAI key.
- Purchase a Remotion company licence if the deploying company exceeds
  Remotion's free threshold (see `LICENSES.md`).
- Run `npm run build`, serve the SPA + API same-origin behind HTTPS, and run
  the worker as a separate process — the full procedure is in `DEPLOYMENT.md`.
- Run `npm run sync-indexes` against the production database and perform the
  restore drill described in `DEPLOYMENT.md` §7.
- Turn on the alerts listed in `MONITORING.md` §5 before taking real traffic.
