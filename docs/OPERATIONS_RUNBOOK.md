# Operations Runbook

## 1. Health and service checks

Track API liveness/readiness, worker heartbeat, queue backlog/oldest age, PostgreSQL connectivity/connection pool, Redis availability, object-storage errors, Telegram webhook delivery, LLM latency/error/quota and email delivery. Health endpoints must not expose secrets or infrastructure details.

## 2. Common incidents

### Queue backlog
- Check worker health, queue age, DB connection pool and provider throttling.
- Scale/restart workers only after reviewing in-flight tasks.
- Do not purge queues as a first response.
- Preserve idempotency keys; allow retry from a known safe state.

### LLM/provider outage
- Stop retry storms with circuit breaker and exponential backoff.
- Preserve workflow state and original input references.
- Notify user that analysis is delayed; do not send an invented result.

### Telegram webhook failure
- Check secret token configuration, endpoint TLS, webhook status and 4xx/5xx rates.
- Deduplicate replayed update IDs.
- Reconcile pending webhook records before manually replaying.

### Suspected cross-tenant exposure
- Disable affected endpoint/feature immediately.
- Preserve security logs and correlation IDs, not unnecessary PII copies.
- Revoke exposed URLs/tokens and investigate access boundaries.
- Follow legal notification and incident response requirements.

### Submission outcome unknown
- Do not retry blindly.
- Keep status `submission_unknown`.
- Ask user to verify the official portal or use an authorized status query.

## 3. Backup and restore

Document database backup schedule, object-store versioning/replication where available, retention, encryption, access roles and recovery objectives. Conduct restore drills into an isolated environment. A backup that has never been restored is unverified.

## 4. Deployment/rollback

- Deploy immutable versioned images.
- Apply backward-compatible migrations first.
- Run smoke and tenant-isolation checks.
- Roll back application image if smoke checks fail; do not blindly roll back destructive DB migrations.
- Keep feature flags for new connectors and submission capabilities.

## 5. Operational communications

All status messages must distinguish detected, queued, processing, completed, failed and unknown. Never use "submitted successfully" unless confirmation evidence was persisted.
