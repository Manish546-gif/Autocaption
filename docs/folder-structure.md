# MERN repository layout · Phase 2

The frontend, API and worker share one pnpm lockfile. The API serves the built React app from the same origin. MongoDB replaces the earlier relational design.

| Location | Owner and responsibilities |
|---|---|
| apps/web | React UI, Vite configuration, Tailwind and responsive styling |
| apps/api/auth.ts | Password signup, Google OAuth, session cookie and logout |
| apps/api/server.ts | Express routes, access checks, limits, project history, private media and admin |
| apps/workers/src/main.ts | Redis and BullMQ dispatcher and consumer |
| apps/workers/src/worker.ts | Staging, scanner, FFmpeg inspection, thumbnail and lease recovery |
| packages/db | MongoDB driver, document types, indexes, transactions and configuration guards |
| packages/services/billing.ts | Signup grant, admin grants, job claims, refunds and inactive payment port |
| packages/infrastructure/storage.ts | Private disk and S3-compatible upload and download operations |
| infra | Standalone local server, MongoDB development launcher and admin promotion CLI |
| tests | Replica-set integration tests and browser smoke test |
| Dockerfile and compose.yaml | Integration topology and worker limits |
| .local | Ignored state for local development, never served by the static web handler |

## Dependency boundaries

Only apps/web is bundled for the browser. API and worker import server packages directly. Queue messages carry job IDs. Workers reload the database record and apply the same ledger transaction functions as local mode. No browser module may import the database, signing credentials or provider adapters.

## Planned extensions

Phase 3 adds speech provider contracts and a worker. Phase 4 adds shared composition, validated template documents, fonts, revisions and editor controls. Phase 5 adds exports, Phase 6 adds the mask cache and Phase 7 expands the gallery and completes release checks.

Refer to the [MongoDB model](mongodb.md) and [architecture](architecture.md).

## Phase 3 additions

- packages/speech defines the provider contract, price policy, timeline normalization, local Whisper and Deepgram adapters.
- apps/api/speech.ts serves the scoped project speech endpoint.
- apps/workers/src/speech.ts extracts PCM, dispatches recognition, handles leases and publishes immutable results.
- apps/web/src/Transcript.tsx provides read-only timing, language and transcript controls. Signal.tsx renders the decorative waveform.
- tests/speech.test.ts covers provider responses, time normalization, permissions, retries and refunds.

## Phase 4 additions

- packages/templates holds the JSON catalogue, validation and editable document types.
- packages/composition holds frame calculations and the reusable video and caption layers.
- apps/api/editor.ts handles authorized media ranges and revision reads and writes.
- apps/web/src/Editor.tsx and editor.css provide the responsive editing surface.
- packages/speech/assemblyai.ts handles the hosted provider integration.
- tests/templates.test.ts and tests/editor.ts cover timing, validation and browser interaction.
