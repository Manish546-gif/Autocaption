# MongoDB model · Phase 2

This is the active data model. The earlier [PostgreSQL proposal](schema.sql) is archival. The [driver module](../packages/db/index.ts) defines document types and creates indexes on startup. MongoDB must support transactions. Use a replica set, including for tests.

| Collection | Identity and fields | Invariants |
|---|---|---|
| accounts | UUID, normalized email, optional Google subject or salted password digest, role, coins, creation time | Unique email and sparse unique Google subject. Admin grants require the current database role. No automatic account linking by email. |
| sessions | SHA-256 digest of random opaque cookie, user UUID, expiry | TTL index removes expired rows. Reads also check expiry, and logout deletes the session. |
| projects | UUID, owner, request key, original name, MIME, declared bytes, state, creation time, verified duration, content hash and private object references | Unique owner and request key, descending creation history per owner. Object references never appear in list results. |
| jobs | ID, project, owner, kind, cost, state, attempt, lease, error, created and finished dates | Inspection uses project ID as its unique job ID. Index state and lease for recovery and created for recent admin activity. |
| ledger | Deterministic event ID, user, signed integer delta, reason, optional job, actor, grant note and creation date | Unique job and reason when job is present. Index user and creation time. Use append-only database permissions for this collection. |

## Money and state transitions

- User provisioning and signup credit commit together. Signup is unique by account. If configured to zero, no credit event is needed.
- Grants require a positive integer, an admin and a note. The event ID combines the admin and the submitted request key. The same key and details are safe to repeat.
- Enqueue inspection and change the project from pending to checking atomically. The persisted job is the dispatch record. Inspection is free. No public paid job endpoint exists yet.
- A job claim checks queued or expired running state and advances the attempt. On the first paid claim, update only an account whose coins cover the debit. Insert the ledger event with the job update. On a conflict the MongoDB driver retries the transaction.
- Completion requires the current running attempt. Terminal failures refund the exact original debit in the same transaction. Retryable failures expire the lease after a delay. Old workers cannot publish over a newer attempt.
- Reconciliation compares each cached account balance with the sum of that user's ledger deltas, using zero for accounts with no entries. Investigate discrepancies before making any correction. Do not edit ledger history.

## Later extensions

Mask cache generations are deferred. Preserve owner scope on every new query. The agreed mask rule is one coin per new computation, zero for reuse. Caption pricing remains undecided.

## Phase 3 · Speech

The transcripts collection uses the speech job UUID as its primary key. It stores project, owner, provider, model, detected or selected language, creation time and an immutable array of words with UUID, text, startMs, endMs, nullable confidence and optional estimated flag. An owner, project and creation time index supports history. No raw provider responses or audio paths are stored here.

The project tracks speechJob separately from transcript. The first points to the most recent attempt, the second to the last successful output. The job records language, pricing snapshot, attempt and submission state. Project update and job creation share a transaction. Completion writes the transcript and advances the result pointer with the ledger service's attempt check. A repeated request key reuses the existing job. A stale previous-job reference is rejected.


## Phase 4 · Revisions

Each document in revisions contains an independent UUID, owner, project, transcript, incrementing version, created timestamp and an immutable snapshot of the validated template and editable words. The unique compound key is project, transcript and version. Saving checks ownership, the current transcript, prior version, ordered original word IDs and media duration inside a transaction. The project editVersion and new snapshot commit together. No provider transcript is modified. New speech results reset the active pointer to version zero.

AssemblyAI jobs record externalId after acceptance. Recovery polls that ID. A submitted request without a known provider ID is handled as uncertain and is not automatically submitted again.
