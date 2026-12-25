-- Phase 1 design only. Target an empty PostgreSQL database. No live migration.
BEGIN;
CREATE SCHEMA studio;
SET LOCAL search_path = studio, pg_catalog;

CREATE TABLE accounts (
  id uuid PRIMARY KEY, -- verified Supabase subject, not a client-supplied id
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  state text NOT NULL DEFAULT 'active' CHECK (state IN ('active','disabled','erased')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES accounts,
  title text NOT NULL CHECK (length(btrim(title)) BETWEEN 1 AND 200),
  language_hint text, -- null means auto
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz,
  UNIQUE (user_id,id)
);
CREATE INDEX project_history ON projects(user_id,updated_at DESC,id) WHERE deleted_at IS NULL;

-- A project has one immutable source. Replacement creates a new project.
CREATE TABLE assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  project_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('source','proxy','audio','thumbnail','mask','mp4','srt','vtt')),
  object_key text NOT NULL UNIQUE,
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','ready','rejected','purged')),
  bytes bigint CHECK (bytes > 0),
  sha256 text CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  duration_ms bigint CHECK (duration_ms > 0),
  metadata jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(metadata)='object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  FOREIGN KEY (user_id,project_id) REFERENCES projects(user_id,id),
  UNIQUE (user_id,project_id,id),
  CHECK (state <> 'ready' OR (bytes IS NOT NULL AND sha256 IS NOT NULL
    AND (kind NOT IN ('source','proxy','audio','mask','mp4') OR duration_ms IS NOT NULL)))
);
CREATE UNIQUE INDEX one_source ON assets(project_id) WHERE kind='source' AND state IN ('pending','ready');
CREATE INDEX asset_expiry ON assets(expires_at) WHERE state <> 'purged';

CREATE TABLE templates (
  slug text NOT NULL,
  version integer NOT NULL CHECK (version > 0),
  name text NOT NULL,
  category text NOT NULL,
  spec jsonb NOT NULL CHECK (jsonb_typeof(spec)='object'),
  published_at timestamptz NOT NULL DEFAULT now(),
  retired_at timestamptz,
  PRIMARY KEY (slug,version)
);

CREATE TABLE transcripts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  project_id uuid NOT NULL,
  provider text NOT NULL,
  model text NOT NULL,
  language text NOT NULL,
  words jsonb NOT NULL CHECK (jsonb_typeof(words)='array'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id,project_id,id),
  FOREIGN KEY (user_id,project_id) REFERENCES projects(user_id,id)
);

CREATE TABLE revisions (
  user_id uuid NOT NULL,
  project_id uuid NOT NULL,
  revision integer NOT NULL CHECK (revision > 0),
  transcript_id uuid NOT NULL,
  template_slug text NOT NULL,
  template_version integer NOT NULL,
  document jsonb NOT NULL CHECK (jsonb_typeof(document)='object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (project_id,revision),
  UNIQUE (user_id,project_id,revision),
  FOREIGN KEY (user_id,project_id,transcript_id) REFERENCES transcripts(user_id,project_id,id),
  FOREIGN KEY (template_slug,template_version) REFERENCES templates(slug,version)
);

-- One cache slot per owner and deterministic input fingerprint, across projects.
CREATE TABLE masks (
  user_id uuid NOT NULL REFERENCES accounts,
  cache_key text NOT NULL,
  origin_project_id uuid NOT NULL,
  asset_id uuid NOT NULL,
  generation integer NOT NULL DEFAULT 1 CHECK (generation > 0),
  state text NOT NULL CHECK (state IN ('building','ready','failed','expired')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id,cache_key),
  FOREIGN KEY (user_id,origin_project_id,asset_id) REFERENCES assets(user_id,project_id,id),
  UNIQUE (asset_id)
);

CREATE TABLE jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  project_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('inspect','transcribe','segment','mp4','srt','vtt')),
  request_key text NOT NULL,
  input_hash text NOT NULL,
  revision integer,
  mask_key text,
  mask_generation integer CHECK (mask_generation > 0),
  options jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(options)='object'),
  pricing jsonb NOT NULL CHECK (jsonb_typeof(pricing)='object'),
  cost integer NOT NULL CHECK (cost >= 0),
  state text NOT NULL DEFAULT 'queued' CHECK (state IN
    ('queued','running','retrying','succeeded','failed','cancelled','blocked')),
  progress smallint NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  lease_until timestamptz,
  error_code text,
  output_asset_id uuid,
  transcript_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz,
  UNIQUE (user_id,request_key),
  UNIQUE (user_id,id),
  FOREIGN KEY (user_id,project_id) REFERENCES projects(user_id,id),
  FOREIGN KEY (user_id,project_id,revision) REFERENCES revisions(user_id,project_id,revision),
  FOREIGN KEY (user_id,mask_key) REFERENCES masks(user_id,cache_key),
  FOREIGN KEY (user_id,project_id,output_asset_id) REFERENCES assets(user_id,project_id,id),
  FOREIGN KEY (user_id,project_id,transcript_id) REFERENCES transcripts(user_id,project_id,id),
  CHECK ((kind IN ('mp4','srt','vtt')) = (revision IS NOT NULL)),
  CHECK ((mask_key IS NULL) = (mask_generation IS NULL)),
  CHECK (kind <> 'segment' OR mask_key IS NOT NULL),
  CHECK (kind IN ('segment','mp4') OR mask_key IS NULL),
  CHECK (kind IN ('transcribe','segment') OR cost=0),
  CHECK (state <> 'succeeded' OR (progress=100 AND
    CASE WHEN kind='transcribe' THEN transcript_id IS NOT NULL
         ELSE output_asset_id IS NOT NULL END))
);
CREATE UNIQUE INDEX mask_build ON jobs(user_id,mask_key,mask_generation) WHERE kind='segment';
CREATE INDEX job_history ON jobs(user_id,project_id,created_at DESC);
CREATE INDEX job_recovery ON jobs(state,lease_until);
CREATE INDEX job_admin ON jobs(created_at DESC);

-- Commit a dispatch record with each new job. Delivery may repeat.
CREATE TABLE outbox (
  job_id uuid PRIMARY KEY REFERENCES jobs,
  available_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz,
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0)
);
CREATE INDEX dispatch_due ON outbox(available_at) WHERE sent_at IS NULL;

CREATE TABLE coin_ledger (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES accounts,
  delta integer NOT NULL CHECK (delta <> 0),
  reason text NOT NULL CHECK (reason IN ('signup','admin_grant','charge','refund','purchase')),
  job_id uuid,
  actor_id uuid REFERENCES accounts,
  event_key text NOT NULL UNIQUE,
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (user_id,job_id) REFERENCES jobs(user_id,id),
  UNIQUE (job_id,reason),
  CHECK ((reason IN ('charge','refund')) = (job_id IS NOT NULL)),
  CHECK ((reason='charge') = (delta < 0)),
  CHECK ((reason='admin_grant') = (actor_id IS NOT NULL)),
  CHECK (reason <> 'admin_grant' OR nullif(btrim(note),'') IS NOT NULL),
  -- A refund must match a prior debit on this very job.
  reversed_delta bigint GENERATED ALWAYS AS
    (CASE WHEN reason='refund' THEN -delta::bigint END) STORED,
  UNIQUE (job_id,delta),
  FOREIGN KEY (job_id,reversed_delta) REFERENCES coin_ledger(job_id,delta)
);
CREATE UNIQUE INDEX signup_once ON coin_ledger(user_id) WHERE reason='signup';
CREATE INDEX wallet_history ON coin_ledger(user_id,created_at DESC,id);
CREATE VIEW balances AS
  SELECT a.id AS user_id, coalesce(sum(l.delta),0) AS coins
  FROM accounts a LEFT JOIN coin_ledger l ON l.user_id=a.id GROUP BY a.id;

-- Private server schema. Runtime grants and service transaction boundaries
-- are deployment concerns described in architecture.md.
REVOKE ALL ON SCHEMA studio FROM PUBLIC;
COMMIT;
