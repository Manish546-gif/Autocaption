# PROGRESS

Status legend: `[ ]` not done · `[x]` done and verified · `[~]` documented blocker. Read BLOCKERS.md for external dependencies.

## Verified in this session (2026-12-15)

- **Fixed the editor autosave 400 that broke every project longer than five minutes.** The video-duration cap had been removed from upload, probing and billing, but the shared Zod schemas still capped every caption/word/overlay/layout timestamp at `300000` ms. `PUT /api/projects/:id/editor` therefore rejected the payload of any video past 5:00 with `VALIDATION_ERROR — Too big: expected number to be <=300000`, the editor showed "Save failed", and the error banner shifted the transcript under the pointer. The stale cap is gone: timestamps now use `LIMITS.MAX_TIMELINE_MS` (a 24 hour sanity ceiling, not a duration cap), and the client's caption/word drag gestures clamp to the real video length instead of 5:00. Verified live on the demo project's 19:55 video (800 captions, 3 878 words, last word at 1 193 090 ms): the save now answers `200` (version 1, transcript version 2). Regression tests cover the schema, the overlay and layout-range payloads, and the caption helpers.
- **Fixed the editor transcript jumping when a word is selected.** Selecting a word mounted the "Words on screen in this template chunk" stepper above the transcript, pushing the list down 65 px (and collapsing it to 7.5 px), so the second click of "click a word again to edit it" landed on the `HIGHLIGHTED WORDS` label instead of the word and the inline editor never opened. The stepper is now always rendered (disabled with a reason when no word is selected), the tools/highlight strip are compacted into a single scrolling row, and the transcript list keeps a stable 132 px height. Verified in the browser: the chip no longer moves on selection (0 px shift) and a double click opens the inline editor.
- **Completed the WhiteStair public-template implementation extraction.** `WhiteStair Scrape/effect-code/` now contains the de-minified production editor renderer, public-catalog preview dispatcher, 62 production branches, 71 preview branches, 22 generic transitions, both recovered transition-CSS payloads, the deployed stylesheets, and one mapped source file with exact resolved configuration for each of the 73 templates. The deterministic extractor regenerated and parsed all 215 generated JavaScript files with zero errors, audited all 6 downloaded JavaScript bundles with zero parse errors, and confirmed zero missing implementation mappings (`effect-code/verification.json`). No application source under `code/` was changed.
- **Fixed the "gift received but balance unchanged" bug.** The emailed gift link (`/app/gifts?code=SUB-XXXX-XXXX`) was never read by the Gifts page and the received-gift list had no redeem action, so a recipient saw the gift listed as "Sent" with an unchanged balance and no way to claim it. The page now reads `?code=`, previews the gift ("GIFT READY" panel) and redeems it; `POST /api/gifts/:id/redeem` redeems a gift addressed to the signed-in recipient straight from the list; both paths share one atomic `redeemGiftRecord` helper. Verified live: balance 20 → 95 → 170 min through the link and the list button; a second redemption returns `409 GIFT_ALREADY_REDEEMED`; another user's redemption returns `403 GIFT_RECIPIENT_MISMATCH`.
- A gift sent to an address that later signs up is now claimed at login (register/login/Google login call `claimPendingGifts`), so the minutes are not stranded.
- The gift ledger `reason` was inverted (it credited "SUBSCRIPT" for friend gifts and "a friend" for admin gifts); it now reports the real sender.
- **Fixed a broken production build.** The prerender replaced the built HTML with a hand-written document that pointed at `/src/main.jsx` (a 404 in production) and carried no stylesheet link, so `/`, `/login` and `/signup` shipped blank. It now injects the server-rendered markup into the empty `#root` of the document Vite built, so the hashed bundle and stylesheet tags survive; the build fails loudly if the bundle is missing or the render produced no content. The prerendered pages now contain the real landing/signup/login copy (55 KB of markup on `/`).
- The prerendered pages were also empty of content, because the auth state started as "loading" and the server never runs effects. `AuthProvider` now starts "not loading" when there is no `window`, so the server render produces the real page.
- Fixed a landing-page crash: `LiveDemoSection.jsx` referenced `CAPTION_TEMPLATES` without importing it.
- `npm run test:e2e` now passes against the **production build** (`vite preview` over `dist`), not only the Vite dev server — the configuration the app actually ships in.
- The dev stack no longer restarts mid-job. `node --watch` on Windows watches `node_modules`, fired on unrelated package writes and abandoned transcriptions and exports; `scripts/dev-watch.js` watches only the source folders.
- The video duration cap was removed end to end: a 5:30 upload is accepted, probed, stored and billed by its real length (6 token-minutes). The 1 GB size cap, MIME/extension and magic-byte checks are unchanged.
- Fixed a server crash found during that verification: `assertUploadComplete()` is async but was called without `await`, so its rejection escaped the request, the API answered a false `200` and the process died on the unhandled rejection. It now answers `409 UPLOAD_FINALIZING`, the API stays up, and both the API and the worker log unhandled rejections instead of exiting.
- The upload completion request now waits for the tus finalisation with a size-aware budget (60 s minimum, 15 min maximum) instead of a fixed 15 s, and the browser retries the "still finalising" answer.
- Jobs that fail because of the input (no speech, no audio, unreadable video) are no longer retried, so a bad upload cannot burn the STT provider's quota on repeat attempts.
- `npm run lint` — zero errors (3 `react-hooks/exhaustive-deps` warnings remain in `client/src/pages/Editor.jsx`, from work in progress in that file).
- `npm test` — 227 tests pass: 81 shared, 42 server, 16 worker (3 skipped), 88 client.
- `npm run build` — client SPA + prerender build pass, and the prerendered HTML carries the hashed bundle, the stylesheet link and real content.
- `npm run test:e2e` — Playwright happy path passes against the production build (signup → upload → transcribe → edit → export → review).
- The demo account was topped up with 100 minutes (6000 s) through the admin ledger-adjustment endpoint; the balance went from 840 s to 6840 s (114 minutes) with an `admin_adjustment` ledger entry. The gift flow was re-verified live against the rebuilt app (admin gift of 25 min → balance 6840 → 8340 s, toast "Redeemed 25 minutes. The balance is updated."); the verification gift was then reversed with an audited adjustment so the demo account sits at the clean 114-minute baseline.
- Fixed the local API MongoDB port mismatch: the API now uses the same `MONGO_PORT` (default 27018) as the local replica-set process. Verified API startup, `/api/health` through Vite's proxy, and the upload-session route (401 unauthenticated rather than 502). Targeted lint and server/shared/client tests pass.
- Added 22 MIT-licensed caption presets (11 each from `remotion-captions-kit` and `remotion-captions-themes`) to the editor and homepage examples. One-click application persists the renderer, and preview/export use the shared Remotion composition. Worker bundle compilation and a still render from each package passed; the package peer-dependency workaround is documented in DECISIONS.md.
- `npm test` — 190 tests pass, 3 skipped (75 shared, 35 server, 16 worker, 64 client); `npm run build` and targeted ESLint pass.
- Live AssemblyAI transcription verified end-to-end with a real key: a narrated MP4 produced word-level captions in the editor and the worker logged `stt=assemblyai`.
- MP4 export verified through the export screen: real project preview, polling by export id, 720p draft render completed and downloaded through a signed URL.
- Editor/effects rebuild: all 34 available recipes rendered in English, Hinglish and Hindi (102 PNGs + manifest); Slam synthetic MP4s for all three languages probed; Paint Brush overlay passed ProRes 4444/`yuva444p10le` verification.
- Custom font upload implemented and verified: WOFF2 stored on the project style, persisted across save/reload, and injected into preview/export renders.
- Fake data removed from the live site: pricing, stats and the demo transcript now come from the API; no hardcoded catalogue, testimonial, transaction or stock photo remains.
- Admin console split into one component per tab (13 tabs): overview, users, jobs, orders, catalogue, coupons, gifts, referrals, templates, tickets, announcements, feature flags and the immutable audit log.
- New end-user screens wired and verified: `/app/clients` (client CRUD, custom word list, brand styles), the referral panel in `/app/billing`, and the notification bell with an unread badge in the app shell.
- Uploads use a real Uppy 6 instance with the tus plugin (10 MB chunks, retries, `meta.uploadId`); `tus-js-client` was removed as a direct dependency.
- Security pass: structured JSON logging in production, a real Content Security Policy via Helmet, same-origin CSRF checks on cookie mutations, rate limits on login/register/upload/redemption/review/contact, and `aria-label` on every icon-only control.
- New tests: admin role boundaries (support admin cannot change prices or roles), review-link rate limiting (429 + `RATE_LIMITED`), referral payout exactly-once, and client component suites for login, dashboard, billing, gifts, export, review, editor brand styles, clients and the app shell.
- Fixed a temporal-dead-zone bug in the Editor: `splitAtActiveWord` was referenced in a `useEffect` dependency list before its declaration, which crashed the editor on mount. It is now declared before the hook that consumes it.
- Source-specific adapters, all-preset MP4/overlay parity, and video reactions over real footage remain unfinished; see EDITOR_PROGRESS.md, EFFECTS.md and BLOCKERS.md.

## Phase 1 — Plan, setup, design system
- [x] PLAN.md, AGENTS.md, DECISIONS.md, BLOCKERS.md, PROGRESS.md
- [x] Monorepo (client, server, worker, shared) + package scripts
- [x] Design tokens (colours, Inter Tight, spacing, radius) in Tailwind v4 theme
- [x] Reuse landing screen (hero, comparison, how, templates, features, pricing, FAQ, footer)
- [x] Reuse login/signup visual layout
- [x] Reuse dashboard, upload/setup, processing, editor, export, billing visual components
- [x] App shell/sidebar/mobile app bar
- [x] Public routes + SEO metadata + prerender build
- [x] Lint/test/build pass

## Phase 2 — Auth, roles, database, security
- [x] MongoDB/Mongoose connection (Atlas prod, memory replica set dev/test)
- [x] Models/indexes for every collection in PLAN.md
- [x] Roles seed: super_admin, support_admin, editor, client
- [x] Email/password register/login with validation
- [x] Google login (prod provider + guarded local mock)
- [x] Password reset (token, expiry, single use, email)
- [x] Rotating refresh sessions, httpOnly cookies, logout, session revocation
- [x] Profile edit, soft delete account, data export? (not required)
- [x] Server permission checks on every editor/admin route
- [x] Rate limits: login/register/upload/redemption/review/contact
- [x] CSRF/origin checks for cookie mutations
- [x] Append-only audit log (guards + tests)
- [x] Tenant isolation tests (projects/clients/videos/exports/transcripts/notifications/billing)
- [x] Login and data-privacy tests per updated SPEC

## Phase 3 — Dashboard, clients, upload, storage, queue
- [x] Dashboard with folders, projects, search, balance, activity, empty/error states
- [x] Clients CRUD, per-client custom word list, brand styles
- [x] Project creation/setup with language, script, template, token estimate
- [x] Uppy 6 + tus resumable upload
- [x] Server upload session auth + metadata binding
- [x] Server checks: MP4/MOV/WebM, magic bytes, ≤1GB (no duration cap — long videos are billed by length)
- [x] Private storage adapter: local disk signed URLs + R2 presigner
- [x] Local queue + BullMQ production adapter
- [x] Processing status: uploading/transcribing/preparing/ready/failed + retry
- [x] Thumbnails + duration via ffprobe
- [x] Retention cleanup job + user notice

## Phase 4 — Transcription and Hinglish
- [x] STT interface + mock (word timings, confidence) + AssemblyAI adapter
- [x] Devanagari↔Roman transliteration + Hinglish rules
- [x] Caption script: native / Roman-Hinglish / English
- [x] Per-client custom word post-processing
- [x] Word-level caption segmentation with sentence/silence rules
- [x] Low-confidence word flags
- [x] Transcription tests

## Phase 5 — Editor and templates
- [x] Remotion Player preview with real video
- [x] Transcript list, inline word edit, click-to-seek
- [x] Caption split, merge, delete
- [x] Timing edit (nudge/inputs)
- [x] Find and replace
- [x] Undo/redo (Zustand)
- [x] Autosave with status + conflict-safe PUT
- [x] Keyboard shortcuts
- [x] Low-confidence highlighting toggle
- [x] 6 original caption templates + 22 imported Remotion package presets (one-click apply; homepage examples)
- [x] Style controls: font (Indian scripts), size, colour, position, animation, emphasis words
- [x] Saved brand styles per client (create, edit, delete, attach to a client)
- [x] Effects plugin registry + settings panel
- [x] Text effects: fade, pop, bounce, slide, zoom, typewriter, karaoke, word highlight, box highlight, glow, outline, shake, glitch, wave, blur reveal, motion blur
- [~] Scene effects: transitions, key-word zoom, progress bar, shapes, stickers — implemented as frame-driven CSS/DOM layers; Lottie and real sticker packs are not bundled
- [~] Text-behind-speaker effect (no licensed segmentation model; see BLOCKERS.md #11)
- [~] Sound effects (no licence-verified assets; see BLOCKERS.md #12)
- [~] 35 layered recipes appear in the editor; only the Slam recipe has multilingual MP4 smoke-test evidence; see EFFECTS.md
- [~] EFFECTS.md records recipe source references, licence status and test results; source-specific imports/adapters are not implemented

## Phase 6 — Export and rendering
- [x] SRT export
- [x] MP4 1080p export via Remotion
- [x] Transparent overlay ProRes 4444 export
- [x] Preview/export same component
- [~] Shared preview/export composition and MP4-only labels exist; Paint Brush overlay passed, but all-preset MP4/overlay parity remains unverified
- [x] Free re-export same project+resolution within 24h
- [x] Export job status/progress/retry
- [x] Signed download URLs
- [~] Synthetic multilingual MP4 renders, one layered transparent overlay and per-preset PNG frames recorded in EFFECTS.md; all-preset overlay parity remains unverified

## Phase 7 — Tokens, payments, coupons
- [x] Append-only token ledger; no client writes
- [x] Reserve/charge/release on job lifecycle
- [x] Welcome credit 20 minutes
- [x] Packs CRUD + public pricing
- [x] Order creation server-priced
- [x] Razorpay provider + mock provider (guarded)
- [x] Checkout signature + webhook signature verification
- [x] Webhook idempotency
- [x] Token credit only on captured payment
- [x] Coupons: percentage/fixed, expiry, total/per-user limits
- [x] Atomic coupon redemption
- [x] Invoices (PDF), payment history, ledger UI
- [x] Token tests including repeated webhook and no client token creation

## Phase 8 — Gifts and referrals
- [x] Buy tokens as gift + message + recipient email
- [x] Gift code email, hashed storage, statuses sent/redeemed/expired/revoked
- [x] Atomic single redemption
- [x] Admin gift to one user or group with reason/expiry
- [x] Support admin gift cap
- [x] Referral codes/links, self-referral block
- [x] Both-side rewards after referee first paid order
- [x] Gift and referral tests
- [x] Referral panel in the billing page (own code, share link, rewards, apply a friend's code)

## Phase 9 — Admin panel
- [x] Admin shell + role-based navigation
- [x] Overview: users, revenue, jobs, failure rate, processing cost, Recharts
- [x] Users search/detail/suspend/restore/adjust tokens reason
- [x] Jobs queue/status/errors/retry/cancel/automatic refunds
- [x] Payments: orders/refunds/invoices
- [x] Manage packs/prices
- [x] Manage gifts/coupons/referrals/templates
- [x] Support tickets + replies
- [x] Announcements
- [x] Feature flags
- [x] Immutable audit log UI
- [x] Support-admin permission tests (can't change prices/roles)

## Phase 10 — Client review and notifications
- [x] Expiring/revocable review links
- [x] Public review page with video + captions (no other access)
- [x] Timestamped comments
- [x] Approve / request changes
- [x] Notifications in app (bell, unread badge, read receipts, mark-all-read)
- [x] Transactional email for important events
- [x] Review link rate limiting/tests

## Phase 11 — Tests, security, performance, accessibility, mobile
- [x] Vitest shared/server/client suites
- [x] Supertest authorization + isolation + token + gift tests
- [x] React Testing Library editor/auth/admin/billing/gifts/dashboard/export/review/clients/shell component tests
- [x] Playwright happy path: signup/upload/edit/export/review (verified); pay/gift/admin not yet covered by E2E
- [x] Security pass: headers + CSP, CSRF/origin checks, parameterised Mongoose queries, input validation with shared Zod schemas, signed expiring file URLs, private storage, rate limits and secret-free client code — each covered by a test where it is testable (see `server/test/`)
- [~] Performance: pagination, indexes and query budgets are in place; bundle splitting beyond the default Vite chunks is not tuned
- [x] Accessibility: accessible names on every icon-only control, labelled fields, keyboard shortcuts, focus management and reduced-motion handling
- [x] Mobile layout for public/app/editor/admin/review
- [x] All lint/tests/builds green

## Phase 12 — Deployment, backups, monitoring, docs
- [x] README with setup + demo accounts + honest feature matrix
- [x] .env.example complete
- [x] DEPLOYMENT.md (client/server/worker/R2/Redis/Mongo/Razorpay/Resend/Google)
- [x] Backups + restore procedure
- [x] MONITORING.md (health, logs, alerts, queue dashboards)
- [x] Production migration/index + seed scripts
- [x] Final requirement audit against the build prompt

## Remaining known gaps

These are tracked in BLOCKERS.md and are not hidden:

1. Source-specific caption adapters from the seven reference projects (BLOCKERS.md #13).
2. All-preset MP4 and transparent-overlay parity — only Slam (MP4, three languages) and Paint Brush (overlay) are verified (#17).
3. Live Razorpay, R2, Resend and Google paths are implemented but have never run against the real vendors (#18, #19).
4. No licence-verified sound effects and no person-segmentation model (#11, #12).
5. Real 3D/WebGL rendering and full canvas transform handles (#15, #16).
6. The E2E suite covers the happy path only; payment, gift and admin journeys are covered by API and component tests rather than browser tests.
