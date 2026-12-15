# AGENTS.md — SUBSCRIPT project rules

## Mission
Ship a working, secure, test-covered AI caption SaaS. The design in `code/` is the source of truth; never redesign its visual language. Do not modify or delete `code/`.

## Stack (fixed)
- JavaScript + JSX only. No TypeScript files, no `.ts`/`.tsx`.
- Client: React 19, Vite 8, Tailwind CSS v4, React Router 7, TanStack Query 5, Zustand 5, React Hook Form + Zod 4, Lucide, Recharts 3, Remotion Player, Uppy 6 + tus.
- Server: Node 24, Express 5, Mongoose 9 on MongoDB. **No Supabase.**
- Worker: separate Node process, BullMQ/Redis in production, DB queue in local mode, ffmpeg-static/ffprobe-static, Remotion renderer.
- Shared: Zod schemas, templates, effects, caption utilities.
- Tests: Vitest, React Testing Library, Supertest, Playwright.

## Non-negotiable security rules
1. Authorization is server-side on every route. Editor queries always filter by `workspaceId` from the session. Admin routes require a server-checked role. Review routes are token-scoped and read-only beyond comments/approval.
2. Tokens exist only in the append-only `token_ledger`. No client may write tokens. Never update/delete ledger docs. Balances are aggregates. Reserve at job start, charge on success, release on failure.
3. Payment webhooks: raw body, signature verification, unique `providerEventId`, idempotent processing. Never trust amounts from the client; compute from the pack on the server.
4. Gift/coupon redemption is atomic. Use conditional atomic updates and unique indexes. One code = one redemption.
5. Files are private. Serve local files only through HMAC signed, expiring URLs; use R2 presigned URLs in production. Validate MIME/extension, magic bytes and size ≤ 1 GB server-side. Video duration is not capped; long edits are billed by their actual length.
6. Rate limit login, register, upload sessions, redemption, review links, contact.
7. Secrets come from environment variables only. Never commit `.env`. Never put provider secrets in client code. Keep `.env.example` current.
8. Mocks are local-dev only. `NODE_ENV=production` must fail fast if a mock auth/STT/storage/payment/email provider is selected. No "demo mode" in production.
9. Admin mutations require an audit log entry with actor, action, entity, reason where relevant. Audit logs are append-only (Mongoose guards + no update/delete endpoints).
10. Validate all input with shared Zod schemas. Escape/limit free text. Use parameterized Mongoose queries. Never interpolate user input into query objects.
11. Session cookies: `httpOnly`, `secure` in production, `sameSite=lax`; refresh tokens rotate and are stored hashed. CSRF: same-origin check on cookie-authenticated mutations.
12. Account deletion is a soft delete, revokes sessions, removes access, retains financial/audit records as required.

## Code rules
- ES modules everywhere. `import ... from "./file.js"` in Node; extensionless imports are fine in Vite.
- Components are default exports, one main component per file. Hooks are `useX`.
- Server files: routes thin, services own business rules, models own schema/indexes, providers own vendor APIs.
- Errors: `AppError(status, code, message, details)`; JSON `{ error: { code, message, details? } }`. No stack traces in production.
- Money is integer paise. Durations are integer milliseconds in DB/API (`startMs`, `endMs`); seconds in token ledger (`deltaSeconds`) with explicit suffix.
- No dead buttons: every control performs a real action or is visibly disabled with a reason.
- No fake success: UI waits for server confirmation; emails/payments/renders show real statuses.
- No TODOs or placeholder screens. Anything unavailable is documented in BLOCKERS.md, not hidden.
- Keep `PROGRESS.md` current after each task. Tick only after running the relevant test/build.
- Update `.env.example` and `DECISIONS.md` whenever behavior/configuration changes.
- Use the design tokens in `client/src/index.css` `@theme`; use existing components before creating new visual patterns. Fonts: Inter Tight. Icons: Lucide only.
- Effects: animation must depend only on the Remotion frame. No CSS animations/timers/unseeded randomness in video. One splitting method: grapheme-aware `splitGraphemes()` for Indian scripts. Preview and export share the composition.
- Captions preview: Remotion Player. Never build a second parallel caption renderer.
- Uploads: Uppy + tus, resumable; no custom fake progress.

## Commands
```
npm install
npm run dev        # server :3001, worker, client :5173
npm run lint
npm run test
npm run build
npm run test:e2e
npm run seed
```

## Environment
See `.env.example`. Local defaults require no paid keys and use:
- ephemeral MongoDB replica set (`mongodb-memory-server`) — real MongoDB, not a business mock
- local disk storage + HMAC URLs
- mock STT, mock payments, mock email, mock Google sign-in
- local DB queue (worker polling)
- Remotion render with system Chrome or `REMOTION_BROWSER_EXECUTABLE`

Production requires Mongo Atlas URI, R2, AssemblyAI, Razorpay, Resend, Google client, Redis. Startup validates this.

## Definition of done
A new user can sign up, upload, get word-timed captions, edit, style, preview and export; buy tokens; send/redeem a gift; a client can review/approve through a private link; admins can manage users, jobs, payments, catalog, gifts, coupons, referrals, tickets and see an immutable audit trail. Tests prove tenant isolation, ledger integrity, atomic gift redemption and idle-token denial.
