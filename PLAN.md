# SUBSCRIPT — Build Plan

> AI caption SaaS for video editors. Production-oriented monorepo in JavaScript/JSX.
> The Figma Make design in `code/` is the visual source of truth and is kept untouched.

## 1. Design audit (source of truth)

**Location:** `code/`

**Framework:** React 19 + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`), with the visual system written in `src/index.css` and JSX components in `src/App.tsx`. The scaffold is TypeScript-capable but all authored source is TSX; this build converts the design to plain JSX.

**Screens found**

| Screen | Route in new app | Notes |
| --- | --- | --- |
| Landing | `/` | Hero, before/after comparison, 3-step workflow, template gallery, features, pricing, FAQ, footer |
| Login | `/login` | Split auth layout, Google button, email/password, error state |
| Sign up | `/signup` | Same layout; terms checkbox, 20 free minutes promise |
| Dashboard | `/app` | Client folders, project cards, search, empty and error states, toast |
| Upload & setup | `/app/new` | Dropzone, spoken language, caption script, context, 3 style cards, sticky estimate |
| Processing | `/app/projects/:id/processing` | Scan-line visual, staged progress, skip-to-complete development control |
| Editor | `/app/projects/:id/edit` | Transcript panel, vertical preview, style panel, timeline, playback |
| Export | `/app/projects/:id/export` | Format radios, resolution/quality, summary card, progress |
| Billing | `/app/billing` | Balance, 3 token packs, history table, purchase modal |

**Components:** Button (primary/outline/quiet, loading, disabled), Logo, ScreenPicker (design prototype navigation, not shipped), MarketingNav, VideoFrame, SectionHead, PricingCard, Auth split layout, AppShell + sidebar, token card, profile row, ProjectCard, EmptyState, ErrorState, Toast, UploadDropzone, UploadedFile, OrderSummary, ProcessSteps, transcript list, style controls, alignment grid, timeline clips, ExportSummary, token packs, history table, modal.

**Colours**

| Token | Value | Use |
| --- | --- | --- |
| page | `#f8f8f8` | App/marketing background |
| card | `#ffffff` | Cards, panels |
| soft | `#ededed` | Secondary surfaces, selected rows |
| border | `#dedede` | 1px rules and inputs |
| ink | `#222222` | Text, buttons, dark sections |
| muted | `#6b6b6b` | Secondary text |
| inverse | `#ffffff` | Text on ink |
| dark surface | `#222222` | Templates section, footer, auth aside |
| status (added) | success `#1f7a4d`, danger `#b42318`, warning `#8a5a00`, info `#315a8a` | Same muted editorial palette for new screens |

**Font:** Inter Tight (Google Fonts), weights 300/400/500/600 + italic 300. Caption fonts add Noto Sans Devanagari, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Gurmukhi (all OFL) plus Playfair Display and Space Grotesk for templates.

**Icons:** `lucide-react` — ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, ChevronRight, CircleAlert, CircleHelp, Clock3, Download, FileText, Folder, Grid2X2, Languages, LayoutTemplate, Menu, MoreHorizontal, Pause, Play, Plus, Search, Settings, Sparkles, Subtitles, UploadCloud, Video, WandSparkles, X, Zap, plus new admin/billing icons in the same 1.5 stroke treatment.

**Spacing/shape:** radius 8px; gutters 48px desktop / 16px mobile; section spacing 144px desktop / 88px mobile; marketing nav 80px; app sidebar 224px; editor columns 300px / fluid / 300px; editor topbar 64px; timeline 174px; controls 42–46px; breakpoint 900px. Recreate these in `client/src/styles/design.css` and Tailwind v4 `@theme` tokens.

**Visual rules to preserve:** editorial monochrome, hairline borders, generous whitespace, uppercase 10–11px labels with 0.1em tracking, large light-weight display type with tight tracking, square-ish 8px cards, no gradients on chrome, dark ink sections for emphasis, understated hover motion.

## 2. Architecture

```
Autocaption/
  code/                 # untouched design reference (Figma Make export)
  client/               # React 19 + Vite 8 + Tailwind v4 SPA (public + app + admin)
  server/               # Express 5 API, auth, Mongoose models, providers, routes
  worker/               # BullMQ/local worker: ffmpeg probe/thumb, STT, Remotion render, retention
  shared/               # Zod schemas, caption templates, effects registry + Remotion components, Hinglish
  e2e/                  # Playwright specs
  docs/                 # deployment, monitoring, security
  server/uploads/       # local-only uploads/storage/exports (gitignored)
  PLAN.md AGENTS.md DECISIONS.md BLOCKERS.md PROGRESS.md EFFECTS.md LICENSES.md README.md
```

**Dependency direction:** `client → shared`, `server → shared`, `worker → shared`. The client never imports server code. Server is the only writer of tokens, orders, roles, gifts, coupons and audit records. No secrets in the client bundle.

**Local-first mode:** when no paid keys exist, every external service resolves to a local adapter. `NODE_ENV=production` refuses mock adapters unless the matching real provider is configured. Development runs MongoDB via `mongodb-memory-server` (a real, ephemeral MongoDB replica set enabling transactions), local disk storage, mock STT, mock payments, mock email, mock Google, and a database-polling queue; the same interfaces switch to Mongo Atlas, R2, AssemblyAI, Razorpay, Resend, Google, BullMQ/Redis.

**No Supabase:** per the updated specification this build uses MongoDB + Mongoose only. There are no Supabase imports, SDKs, migrations or environment variables anywhere.

## 3. Database schema (MongoDB collections)

All ids are application-generated UUID strings; all documents carry `createdAt`/`updatedAt`. Money is integer paise; durations are integer milliseconds unless suffixed `Seconds`.

| Collection | Key fields / indexes | Purpose |
| --- | --- | --- |
| `users` | email unique lowercase, passwordHash, googleSub sparse unique, role, status, emailVerified, tokenVersion, referralCode unique, referredBy, lastLoginAt | Identity + role. Roles: super_admin, support_admin, editor, client |
| `profiles` | userId unique, name, studioName, avatarUrl, timezone, currency, notificationPrefs, deletedAt | Editable profile, soft delete |
| `roles` | key unique, name, permissions[], description | Permission definitions seeded |
| `workspaces` | ownerId unique, name, plan, settings, trialGrantedAt | One personal workspace per editor |
| `sessions` | userId, refreshTokenHash unique, userAgent, ipHash, expiresAt (TTL), revokedAt | Rotating refresh sessions |
| `password_resets` | userId, tokenHash unique, expiresAt (TTL), usedAt | Password reset |
| `clients` | workspaceId+name, email, company, notes, customWords[], brandStyleId, archived | Client folders + word lists |
| `projects` | workspaceId, clientId, title, status, language, script, templateId, style, durationMs, thumbnailKey, lastEditedAt, deletedAt | Caption project |
| `videos` | workspaceId, projectId, storageKey, originalName, mime, sizeBytes, durationMs, width, height, status, retentionDeleteAt, deletedAt | Private media |
| `transcripts` | projectId unique, language, script, version, wordCount, captionCount, updatedAt | Transcript metadata |
| `words` | transcriptId, projectId, index, captionIndex, text, startMs, endMs, confidence, edited | Word-level timing (unique transcriptId+index) |
| `styles` | workspaceId, clientId?, name, templateId, settings, isBrandStyle | Saved brand styles |
| `templates` | key unique, name, description, category, defaults, effects, active, sort | 6 built-in + admin-managed |
| `jobs` | workspaceId, projectId?, type, status, stage, progress, error, attempts, payload, reservationId, queuedAt | Queue state, admin retry/cancel |
| `exports` | projectId, workspaceId, format, resolution, status, storageKey, sizeBytes, cacheKey, createdBy, completedAt | MP4/SRT/ProRes outputs |
| `upload_sessions` | userId, workspaceId, projectId, filename, mime, sizeBytes, tusId unique, status, expiresAt | tus upload authorization + validation |
| `review_links` | workspaceId, projectId, tokenHash unique, expiresAt, revokedAt, approvalStatus, viewCount | Private client review |
| `comments` | reviewLinkId, projectId, timestampMs, authorName, authorEmail, body, resolved | Timestamped client feedback |
| `packs` | minutes, pricePaise, badge, active, sort, kind | Token/gift packs and admin pricing |
| `orders` | workspaceId, userId, packId, kind, amountPaise, discountPaise, totalPaise, couponId, status, providerOrderId unique, providerPaymentId, invoiceNumber, invoiceKey, giftId, paidAt | Purchases and invoices |
| `payment_events` | providerEventId unique, type, orderId, payloadHash, processedAt | Webhook idempotency |
| `token_ledger` | workspaceId, deltaSeconds, kind, reason, jobId?, orderId?, giftId?, referralId?, adminId?, idempotencyKey unique, createdAt | Append-only balance source |
| `token_reservations` | jobId unique, workspaceId, seconds, status reserved/charged/released, ledgerEntryId | Job reserve/charge/release |
| `gifts` | codeHash unique, codeLast4, senderUserId, workspaceId, recipientEmail, minutes, message, status, expiresAt, redeemedBy, orderId, adminGift, reason | Gift codes + admin gifts |
| `coupons` | code unique uppercase, type, value, maxDiscountPaise, minOrderPaise, startsAt, expiresAt, maxRedemptions, perUserLimit, usedCount, active | Discounts |
| `coupon_uses` | couponId+userId unique, count | Atomic per-user limit counter |
| `redemptions` | couponId, userId, orderId unique, discountPaise, status | Coupon use per order |
| `referrals` | referrerUserId, referredUserId unique, code, status, qualifyingOrderId, rewards, rewardedAt | Double-sided referral |
| `notifications` | userId, workspaceId, type, title, body, link, readAt, emailSentAt | In-app + email notice |
| `tickets` | userId?, email, name, subject, message, status, priority, replies[] | Support |
| `announcements` | title, body, level, active, startsAt, endsAt, createdBy | Admin announcements |
| `feature_flags` | key unique, enabled, description, updatedBy | Server-evaluated flags |
| `audit_logs` | actorId, actorRole, action, entityType, entityId, metadata, ipHash, userAgent, createdAt | Append-only admin audit |
| `settings` | key unique, value | Support gift cap, referral reward, retention days |
| `emails` | to, subject, template, provider, status, error, createdAt | Delivery log (mock + real) |

**Data rules**
- Balance = `SUM(token_ledger.deltaSeconds)`. The ledger has no update/delete route, and Mongoose pre-hooks reject updates/deletes.
- Transcription cost = ceil(duration / 60s) minutes; reserve on job creation, charge on success, release on failure/cancel. All inside transactions.
- Gift/coupon redemption uses `findOneAndUpdate` conditional atomic updates plus unique indexes; safe under concurrency.
- Every editor query includes `workspaceId` from the authenticated session, never from the request body.
- Admin reads are explicit and audited for mutations. Audit log writes cannot be edited/deleted.
- No Mongo RLS equivalent: server-enforced row ownership is the security boundary and is covered by isolation tests. Production guidance strongly recommends MongoDB Atlas field-level access via scoped database users for support tooling.

Text indexes: `projects.title` + client name (workspace-scoped search); `words.text` optional. Indexes are declared per model and synced at startup in local mode; production runs migrations via `server/src/scripts/sync-indexes.js`.

## 4. API (Express, all under `/api`)

**Auth / profile:** `POST /auth/register`, `POST /auth/login`, `POST /auth/google`, `GET /auth/google/config`, `POST /auth/refresh`, `POST /auth/logout`, `POST /auth/forgot-password`, `POST /auth/reset-password`, `GET /auth/me`, `PATCH /profile`, `POST /profile/delete`, `POST /profile/referral`.

**Workspace / clients:** `GET/PATCH /workspace`, `GET/POST /clients`, `GET/PATCH/DELETE /clients/:id`, `PUT /clients/:id/words`.

**Projects / uploads:** `GET/POST /projects`, `GET/PATCH/DELETE /projects/:id`, `POST /projects/:id/retry`, `POST /uploads/session`, `POST /uploads/:id/complete`, `GET /uploads/:id`, `ALL /uploads` (tus). `POST /projects/:id/share`.

**Transcript / styles:** `GET/PUT /projects/:id/transcript`, `POST /projects/:id/transcript/find-replace`, `GET /templates`, `GET/POST /styles`, `PATCH/DELETE /styles/:id`.

**Jobs / exports:** `GET /jobs/:id`, `GET /projects/:id/jobs`, `POST /projects/:id/exports`, `GET /projects/:id/exports`, `GET /exports/:id`, `GET /exports/:id/download`. Formats: `mp4`, `overlay`, `srt`. Signed download URLs are short-lived.

**Review (public, rate limited):** `GET /review/:token`, `POST /review/:token/comments`, `POST /review/:token/approve`, `POST /review/:token/request-changes`, `GET /projects/:id/review-links`, `POST /projects/:id/review-links`, `DELETE /review-links/:id`. Public responses expose only the project preview, captions, comments and approval state.

**Billing:** `GET /packs`, `GET /billing/summary`, `GET /billing/ledger`, `GET /billing/orders`, `POST /orders`, `POST /orders/:id/mock-pay` (mock mode only), `POST /payments/webhook` (raw-body signature), `GET /orders/:id/invoice`.

**Coupons / gifts / referrals:** `POST /coupons/validate`, `POST /gifts`, `GET /gifts`, `GET /gifts/received`, `POST /gifts/redeem`, `POST /gifts/:id/revoke`, `GET /referrals`, `POST /referrals/apply`, `GET /referrals/config`.

**Notifications / tickets / public:** `GET /notifications`, `POST /notifications/read`, `GET/POST /tickets`, `GET /tickets/:id`, `POST /tickets/:id/replies`, `POST /contact`, `GET /public/packs`, `GET /public/templates`, `GET /public/announcements`, `GET /public/config`, `GET /public/stats`.

**Admin (role checked):** `GET /admin/overview`, `GET /admin/users`, `GET/PATCH /admin/users/:id`, `POST /admin/users/:id/suspend|restore|tokens`, `GET /admin/jobs`, `POST /admin/jobs/:id/retry|cancel`, `GET /admin/orders`, `POST /admin/orders/:id/refund`, `GET/POST/PATCH/DELETE /admin/packs`, coupons, gifts, referrals, templates, `GET /admin/tickets`, `POST /admin/tickets/:id/reply`, announcements, flags, `GET /admin/audit-logs`. Support admin: read users/jobs + limited gift tokens only. Super admin: all.

**Files:** `GET /files/:key` local signed-URL streaming with Range support (HMAC expiry). Production returns R2 presigned URLs, never public objects.

**Health:** `GET /health`.

Every mutating editor route validates Zod input, checks workspace ownership server-side, and writes an activity/audit record where applicable. Rate limits: auth (10/min/IP), uploads (20/hour/user), redemption (5/min/user), review access (30/min/IP), public contact (5/min/IP).

## 5. Missing screens built in the same design language

Clients list/detail (with custom word list + brand style), brand kits/styles, project list filters, upload processing failure/retry, profile/settings, delete account, password reset/forgot, gifts (send/receive/redeem/status), referrals, notifications panel, support tickets, billing ledger + invoices, export history, client review page (`/review/:token`), template gallery (`/templates`), pricing (`/pricing`), FAQ, contact, privacy, terms, refund policy, 404/error, help & shortcuts, admin shell + overview/users/jobs/orders/packs/coupons/gifts/referrals/templates/tickets/announcements/flags/audit.

## 6. Effects plugin system

`shared/effects/` exposes one settings panel and word-timing format for all styles:
- Metadata registry (server/client safe): id, name, kind, settings Zod schema, defaults, thumbnail, overlay support, MP4-only flags, source attribution.
- Remotion components in `shared/effects/components.jsx` use only `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()` and seeded/static values. No CSS animation, timers or unseeded randomness.
- Text effects: fade, pop, bounce, slide, zoom, typewriter, karaoke fill, word highlight, box highlight, glow, outline, shake, glitch, wave, blur reveal, motion blur (+ merged variants).
- Scene effects: caption-page transition, zoom on key words, progress bar, shapes, stickers, Lottie, text-behind-speaker (MP4 only).
- Sources evaluated: Remocn (MIT), remotion-captions-kit (MIT), remotion-captioneer (MIT), remotion-captions-themes (MIT), remotion-subtitle (MIT), Remotion Animated Captions (commercial store, reference only), RVE remotion-templates (MIT). Near-identical styles are merged into one plugin with variants and documented in EFFECTS.md.
- Preview and export use the exact same `CaptionComposition` component. ProRes 4444 overlay omits the video and MP4-only effects, with clear UI copy. SRT carries no effects.
- Licences and commercial-use notes in LICENSES.md/EFFECTS.md.

## 7. Phases

1. **Plan/setup/design system:** docs, monorepo, Tailwind tokens, shared design components, shell, landing/auth/dashboard skeleton, lint/test/build.
2. **Auth/roles/database/security:** Mongoose models, indexes, sessions, password reset, Google, role guards, rate limits, audit, isolation tests.
3. **Dashboard/clients/upload/storage/queue:** clients CRUD, project creation, Uppy+tus resumable upload, file validation, signed files, jobs, status polling.
4. **Transcription/Hinglish:** provider interface, mock + AssemblyAI adapter, Hinglish transliteration/native/English, word timings, low confidence, tests.
5. **Editor/templates:** preview, transcript edit split/merge/delete/timing, search/replace, undo/redo, autosave, shortcuts, 28 templates (including 22 imported animated styles), brand styles, custom words, effects panel.
6. **Export/render:** SRT, Remotion MP4 1080p, ProRes 4444 overlay, 24h free re-export/cache, export UI, worker render.
7. **Tokens/payments/coupons:** ledger, reservations, packs, Razorpay+mock, webhooks/idempotency, invoices, coupon limits.
8. **Gifts/referrals:** gift purchase/email, atomic redemption, statuses, admin gifts, referral qualification + rewards, self-referral block.
9. **Admin:** overview charts, users, jobs, payments/refunds, catalog, coupons, gifts, referrals, templates, tickets, announcements, flags, immutable audit.
10. **Client review/notifications:** review links, timestamped comments, approve/request changes, expiry, email/in-app notifications, public review UI.
11. **Quality:** Vitest/RTL/Supertest/Playwright, security review, performance, a11y, mobile, retention cleanup.
12. **Ops:** deployment guide, backups, monitoring, README, final requirement audit.
