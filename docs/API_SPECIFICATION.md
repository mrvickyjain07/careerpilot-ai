# API Specification (v1)

All endpoints are versioned under `/api/v1`. JSON uses snake_case on the wire unless the frontend contract intentionally standardizes camelCase. Return a request/correlation ID in response headers and error bodies. OpenAPI is generated from FastAPI and is the machine-readable contract; this document defines required behavior.

## 1. Conventions

- Authentication: `Authorization: Bearer <access-token>` for user routes.
- Tenant: derived from authenticated membership on the server. Never accept an authoritative `tenant_id` from the client.
- Pagination: cursor-based for growing collections; bounded page size.
- Idempotency: `Idempotency-Key` for job intake and external submission attempts.
- Errors: `{ "error": { "code": "...", "message": "...", "request_id": "...", "details": {} } }` with no secrets or stack traces.
- Dates: ISO-8601 UTC.
- Uploads: signed upload flow or authenticated multipart endpoint with type/size scanning.

## 2. Initial endpoint inventory

### Identity and profile

| Method | Path | Purpose |
|---|---|---|
| GET | `/me` | Current user, tenant and permissions |
| GET/PUT | `/candidate-profile` | Get/update candidate profile |
| POST | `/candidate-profile/facts` | Add a fact with evidence/source |
| POST | `/candidate-profile/facts/{fact_id}/verify` | Confirm/correct extracted fact |
| POST | `/telegram/link-code` | Create one-time Telegram link code |
| DELETE | `/telegram/link` | Revoke current Telegram link |

### Documents

| Method | Path | Purpose |
|---|---|---|
| POST | `/documents/upload-intent` | Create safe upload intent |
| POST | `/documents/{document_id}/complete` | Confirm upload and enqueue scan/parse |
| GET | `/documents/{document_id}` | Document status/metadata |
| GET | `/documents/{document_id}/download` | Issue short-lived authorized download URL |
| DELETE | `/documents/{document_id}` | Request deletion |

### Job intake and evaluation

| Method | Path | Purpose |
|---|---|---|
| POST | `/jobs/intake` | Submit pasted text or allowed URL for async parsing |
| GET | `/jobs/intake/{workflow_id}` | Intake/workflow progress |
| POST | `/jobs/{job_id}/evaluate` | Request/re-run evaluation |
| GET | `/jobs/{job_id}` | Get normalized posting |
| GET | `/jobs/{job_id}/evaluation` | Get user's evaluation |
| GET | `/jobs` | List/search user's saved/matched jobs |
| POST | `/jobs/{job_id}/save` | Save job to workspace |

Example intake request:

```json
{
  "input_type": "text",
  "text": "AI Engineer ... full job description ...",
  "source_url": null,
  "request_source": "web"
}
```

Example accepted response (202):

```json
{
  "workflow_id": "uuid",
  "status": "queued",
  "message": "Job description received and queued for analysis.",
  "request_id": "uuid"
}
```

### Application package

| Method | Path | Purpose |
|---|---|---|
| POST | `/jobs/{job_id}/application-package` | Generate tailored resume/cover letter/answers |
| GET | `/application-packages/{package_id}` | Package state and metadata |
| POST | `/application-packages/{package_id}/regenerate` | Regenerate selected component with reason |
| GET | `/application-packages/{package_id}/files/{file_id}` | Authorized download link |

### Applications and approval

| Method | Path | Purpose |
|---|---|---|
| POST | `/applications` | Create draft application |
| GET | `/applications` | List/filter applications |
| GET | `/applications/{application_id}` | Detail and timeline |
| PATCH | `/applications/{application_id}` | Update permitted fields/status |
| POST | `/applications/{application_id}/approval` | Request action approval |
| POST | `/approvals/{approval_id}/decision` | Approve/reject/expire action |
| POST | `/applications/{application_id}/submit` | Execute only authorized connector after policy checks |

Submission endpoint must reject if connector does not declare an authorized submit capability, required consent is absent, application is duplicated, mandatory user answers are unresolved or approval has expired.

### Telegram webhook

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/webhooks/telegram` | Telegram secret-token header | Receive Telegram updates |

Webhook requirements: constant-time secret comparison; strict request size; deduplicate `update_id`; persist/enqueue; return quickly; never process LLM calls synchronously. Reject invalid secret. Do not log full message bodies.

### Notifications and usage

| Method | Path | Purpose |
|---|---|---|
| GET | `/notifications` | User's notification inbox |
| PATCH | `/notifications/preferences` | Channel, digest, quiet hours |
| GET | `/usage` | User/tenant usage and quota |

## 3. Workflow and application states

Job intake/workflow states: `received`, `queued`, `parsing`, `parsed`, `evaluating`, `generating_package`, `ready_for_review`, `needs_user_input`, `completed`, `failed`, `cancelled`.

Application states: `draft`, `ready_for_review`, `approval_required`, `approved`, `submission_pending`, `submitted`, `submission_unknown`, `submission_failed`, `interview`, `offer`, `rejected`, `withdrawn`, `archived`.

Only explicit transition functions may change lifecycle state. Every transition writes an event. State changes must be concurrency-safe.

## 4. Rate limiting and abuse controls

- Per-user and per-tenant intake quotas.
- Per-IP auth and unauthenticated webhook controls.
- Telegram webhook secret plus update deduplication.
- Upload size/page limits and malware scanning.
- LLM token/cost budgets and concurrency limits.
- Connector-specific request rate limits and circuit breakers.
- Idempotency for duplicate Telegram delivery, browser retries and submission attempts.

## 5. Contract testing

For each endpoint add success, unauthenticated, cross-tenant authorization, validation, rate-limit where applicable, idempotency and dependency-failure tests. Frontend must consume generated OpenAPI types or a validated client, not hand-maintained untyped payloads.
