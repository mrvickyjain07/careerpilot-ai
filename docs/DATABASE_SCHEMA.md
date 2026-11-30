# Database Schema and Data Ownership

This is the logical target model. Claude Code must turn it into reviewed SQLAlchemy models and Alembic migrations incrementally. Do not create every table in one unreviewed migration.

## 1. Tenant model

- `tenants`: personal or organization workspace; default one personal tenant per user.
- `tenant_memberships`: user-to-tenant role and status.
- Authentication identities remain in the selected auth provider (Supabase Auth initially); do not duplicate password hashes in application tables.
- All tenant-owned records include `tenant_id`.

Roles: `owner`, `admin`, `member`, `viewer`. MVP can begin with owner/member, but enforce permissions server-side.

## 2. Main entities

| Table | Ownership | Purpose / key fields |
|---|---|---|
| `tenants` | tenant root | `id`, `name`, `kind`, `created_at`, `status` |
| `tenant_memberships` | tenant | `tenant_id`, `user_id`, `role`, `status` |
| `candidate_profiles` | tenant | `id`, `tenant_id`, `user_id`, `headline`, `summary`, `experience_level`, `preferences_json`, `timezone` |
| `candidate_facts` | tenant | verified fact: `fact_type`, `value_json`, `source_document_id`, `verification_status`, `confidence`, `valid_from`, `valid_to` |
| `candidate_skills` | tenant | `skill_name`, `proficiency`, `evidence_fact_ids`, `verification_status` |
| `resume_documents` | tenant | uploaded master resume metadata, object key, checksum, MIME type, scan status |
| `resume_versions` | tenant | generated version, job/application link, template, object key, facts used, prompt/model versions |
| `job_sources` | global/config | connector name, allowed capabilities, authorization basis, terms review date, rate limits, status |
| `jobs` | global catalogue | normalized public posting fields, canonical URL, source, source ID, freshness and content hash; no PII |
| `job_raw_documents` | tenant or retention-controlled | original pasted/uploaded content and object reference; retention policy required |
| `job_matches` | tenant | `tenant_id`, `job_id`, `candidate_profile_id`, fit score, status, reasons |
| `job_evaluations` | tenant | structured rubric blocks, evidence references, gaps, confidence, model/prompt versions |
| `application_packages` | tenant | job-specific resume, cover letter, answers, package state |
| `applications` | tenant | candidate/job, status, destination, submission policy, latest resume version |
| `application_events` | tenant | append-only timeline, actor, old/new state, evidence reference, timestamp |
| `submission_attempts` | tenant | connector, idempotency key, status, external reference, confirmation evidence, error classification |
| `approval_requests` | tenant | action, required approver, expiry, decision, decision reason |
| `telegram_links` | tenant | user, Telegram ID, linked timestamp, status; never store bot token here |
| `telegram_updates` | tenant-resolved or quarantine | Telegram `update_id`, payload hash, received status, processed timestamp; avoid long-term raw PII payloads |
| `notifications` | tenant | channel, template, destination reference, delivery state, retry metadata |
| `workflow_runs` | tenant | workflow type, state, correlation ID, idempotency key, timestamps, error code |
| `connected_integrations` | tenant | provider, scopes, encrypted token reference, status, granted permissions |
| `subscriptions` | tenant | plan, billing provider, status, period; do not store card data |
| `usage_ledger` | tenant | usage type, quantity, model/provider, cost estimate, idempotency key |
| `audit_events` | tenant/system | actor, action, resource, outcome, request/correlation ID; redact sensitive values |

## 3. Indexes and constraints

- UUID primary keys for tenant-owned resources.
- `tenant_memberships`: unique `(tenant_id, user_id)`.
- `candidate_profiles`: unique `(tenant_id, user_id)` for personal profile.
- `jobs`: unique source identity `(source_id, external_job_id)` when available; unique normalized canonical URL when reliable.
- `job_matches`: unique `(tenant_id, job_id, candidate_profile_id)`.
- `applications`: prevent duplicate active application for `(tenant_id, candidate_profile_id, job_id)` unless explicitly reopened with an audited reason.
- `telegram_updates`: unique Telegram `update_id` within bot identity.
- `submission_attempts`: unique `(tenant_id, idempotency_key)`.
- `workflow_runs`: unique `(tenant_id, idempotency_key)` for idempotent workflow start.
- Add indexes for tenant IDs, state/status, created timestamps, canonical URL, job title/company and foreign-key joins.
- Use check constraints/enums for lifecycle states; never rely on arbitrary free-text state strings.

## 4. RLS policy model

All tenant-owned tables must enable RLS and have policies scoped to a validated transaction-local tenant ID. Example policy concept (adapt, test and document before use):

```sql
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_applications
ON applications
USING (tenant_id = current_setting('app.tenant_id', true)::uuid)
WITH CHECK (tenant_id = current_setting('app.tenant_id', true)::uuid);
```

The application runtime role must not own the table and must not have `BYPASSRLS`. If tenant context is absent, the expression must fail closed (no rows / write rejected). Set context inside each transaction using a validated tenant ID; never set it from request JSON. Test cross-tenant SELECT, INSERT, UPDATE and DELETE using the real runtime role.

Global `jobs` and non-sensitive `job_sources` may have a separate read policy. Do not place candidate profile data, evaluation rationale or private application data in global tables.

## 5. Deletion and retention

- Store object keys and checksums so files can be deleted reliably.
- Soft-delete only where a documented legal/security retention need exists; otherwise complete deletion from active stores and expire backups according to published retention policy.
- Keep audit metadata while avoiding resume contents, full Telegram messages and access tokens.
- Document provider backup retention and limitations.

## 6. Migration strategy

1. Create identity/tenant/membership foundations.
2. Create candidate profile and evidence tables.
3. Create document metadata and private storage adapter.
4. Create job catalogue, source registry and tenant match/evaluation tables.
5. Create application package, application state and approval tables.
6. Create Telegram link/update and notification tables.
7. Create workflow, usage and audit tables.
8. Add subscriptions only when billing is implemented.

Each migration requires upgrade/downgrade review, tests, RLS policy tests and a backup/restore consideration.
