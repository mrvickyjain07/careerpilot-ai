# System Architecture

## 1. Architecture decision

Use a **modular monolith** for the API/domain layer and separate background worker processes for long-running work. Keep provider adapters and job-source connectors behind interfaces. Split services only when deployment, scale, security or ownership boundaries justify it.

## 2. Logical architecture

```mermaid
flowchart TD
  U[User: mobile / desktop] --> PWA[Next.js PWA]
  U --> TG[Telegram Bot]
  PWA --> API[FastAPI API]
  TG --> WH[Telegram Webhook]
  WH --> API
  API --> AUTH[Auth / Workspace Context]
  AUTH --> DOM[Domain Services]
  DOM --> DB[(PostgreSQL + pgvector)]
  DOM --> OBJ[Private Object Storage]
  DOM --> Q[Redis Queue]
  Q --> W[Celery Workers]
  W --> AI[AI Orchestrator / LangGraph]
  AI --> LLM[LLM Provider Gateway]
  W --> JOB[Authorized Job Source Connectors]
  W --> DOC[Document Parser / Resume Renderer]
  W --> TGAPI[Telegram Send API]
  W --> MAIL[Email Provider]
  API --> OBS[Logs / Metrics / Traces]
  W --> OBS
```

## 3. Trust boundaries

1. Browser/Telegram are untrusted clients.
2. External job pages and user-uploaded documents are untrusted data.
3. LLMs are probabilistic processors, not authorization authorities.
4. API/service layer authenticates the user, derives workspace context, validates inputs and authorizes operations.
5. Worker messages are untrusted serialized input; workers re-load tenant-scoped records and validate state before actions.
6. Database RLS is a defense-in-depth boundary, not a replacement for service authorization.
7. Object storage is private; access is through short-lived signed URLs after ownership checks.

## 4. Main modules

- `identity`: accounts, memberships, auth claims and Telegram linking.
- `candidate`: profile, education, experience, projects, skills and evidence.
- `documents`: upload, scanning, parsing, resume versions, generated files.
- `jobs`: normalized jobs, sources, ingestion and deduplication.
- `matching`: requirement extraction, matching, scoring and evaluation reports.
- `applications`: applications, state machine, approvals, submission attempts and timeline.
- `integrations`: job providers, email, Telegram, model providers and object storage.
- `ai`: prompts, typed outputs, model routing, safety checks, token usage.
- `notifications`: Telegram, email and in-app delivery.
- `billing`: plans, quotas and usage ledger (after MVP).
- `admin_ops`: health, audits, support and aggregate metrics.

## 5. Telegram job intake sequence

```mermaid
sequenceDiagram
  participant User
  participant Telegram
  participant API as FastAPI Webhook
  participant Queue as Redis/Celery
  participant Worker
  participant DB as PostgreSQL
  participant AI as Agent/LLM
  participant Store as Private Storage
  User->>Telegram: Paste job description / send URL or file
  Telegram->>API: Webhook update + secret header
  API->>API: Verify secret, parse update_id, rate limit
  API->>DB: Store deduplicated update and tenant mapping
  API->>Queue: Enqueue intake workflow
  API-->>Telegram: Acknowledge webhook quickly
  Queue->>Worker: Process intake
  Worker->>DB: Reload user, profile, permissions and job state
  Worker->>AI: Extract job + match against verified profile
  AI-->>Worker: Typed parse, score, evidence and gaps
  Worker->>Store: Save tailored PDF/DOCX and package
  Worker->>DB: Persist job, evaluation, documents and state
  Worker->>Telegram: Send result and secure download links
  User->>Telegram: Review / approve / request changes
  Telegram->>API: Callback action
  API->>DB: Validate ownership, action and idempotency
  API-->>User: Confirm next step or official application handoff
```

## 6. Tenant context and RLS

- Every user-owned row contains `tenant_id` (workspace/account ID).
- The API validates the Supabase Auth token (or future auth provider) and membership, then derives tenant context server-side.
- Each database transaction sets the tenant context with a transaction-local setting such as `SET LOCAL app.tenant_id = '<validated-uuid>'`.
- RLS policies compare `tenant_id` to the transaction-local setting. Use a dedicated runtime database role that is not table owner and does not have `BYPASSRLS`; enable and force RLS where appropriate.
- Migration/administrative roles are separate and never used for ordinary API requests.
- If a hosted provider cannot support this exact role model, create and test a provider-specific equivalent before deployment. Never silently disable RLS.
- Shared normalized job catalogue rows are intentionally global and contain no candidate-private data. User-specific matches and applications remain tenant-owned.

## 7. Background jobs

Use a durable task envelope with: `task_id`, `tenant_id`, `actor_user_id`, `correlation_id`, `idempotency_key`, `task_type`, `schema_version`, `resource_id`, `created_at` and bounded payload. Do not embed entire resumes or secrets in queue payloads; store references and reload records after permission checks.

Tasks need bounded retries, exponential backoff with jitter, maximum runtime, timeout handling, dead-letter/review queue, cancellation, task deduplication and state transition validation.

## 8. Model gateway

Define `LLMProvider` and `EmbeddingProvider` interfaces. A model request includes provider/model, prompt version, tenant, user-consent scope, data classification, maximum output tokens and budget. Log token/cost metadata without logging personal prompt bodies. Provider selection is server-side and never derived from untrusted job text.

## 9. Object storage

Use private bucket/container paths partitioned by opaque tenant and document IDs. Enforce file-size/type/page limits; scan files; store checksums and metadata; encrypt at rest; use short-lived signed download URLs; audit downloads; support deletion. Local development can use MinIO. Hosted storage adapter may use an S3-compatible service.

## 10. Deployment topology

Beta topology:
- Static/PWA hosting for Next.js.
- One API container and one or more worker containers on a VM/container host.
- Managed PostgreSQL/Auth if selected; otherwise PostgreSQL on a separately backed-up managed host.
- Redis reachable only on private network.
- Private object storage.
- HTTPS reverse proxy, secrets injection, firewall and backups.

A single free VM is a single point of failure. It is acceptable only for internal testing or a controlled beta with documented recovery objectives. Do not label it highly available.
