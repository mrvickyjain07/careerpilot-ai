# Free-Tier and Deployment Strategy

## 1. Goal and caveat

Keep development and controlled-beta bills as close to zero as practical by preferring open-source software and eligible free tiers. **No provider's free tier is a permanent capacity/SLA guarantee.** Quotas, availability, eligibility, terms and pricing can change. Verify current official pricing/terms immediately before deploying. Do not promise unlimited free usage to customers.

## 2. Local development

- Docker Compose: PostgreSQL with pgvector, Redis, FastAPI and Next.js.
- MinIO profile for local S3-compatible document storage.
- Local synthetic data and test Telegram webhook fixtures.
- No external provider keys required for basic liveness checks and UI shell.

## 3. Possible hosted beta mapping

| Need | Candidate option | Important caveat |
|---|---|---|
| Next.js static/PWA | Cloudflare Pages or equivalent | Dynamic Next features may need a compatible runtime; check build adapter/limits |
| PostgreSQL/Auth | Supabase Free or self-managed PostgreSQL | Free project pause/quotas/backup limits; not an SLA |
| API/worker compute | Eligible Oracle Cloud Always Free VM or another free VM offer | Capacity/region and resource availability not guaranteed; single VM is a SPOF |
| Object storage | Cloudflare R2 or other S3-compatible free allowance | Verify current storage/operation quotas, egress and data location |
| Queue | Redis on the VM or a free managed Redis plan | Protect network; quota/eviction/availability limits |
| AI | BYOK or provider free quota with explicit consent | Free quotas can change; privacy/data-use policies may differ from paid tiers |
| Notifications | Telegram Bot API; email provider free allowance | Rate limits and sender/domain restrictions apply |
| Monitoring | OpenTelemetry + Prometheus/Grafana or a limited hosted tier | Self-hosting consumes VM memory/CPU; monitor storage growth |

## 4. Recommended deployment progression

1. Local Docker development.
2. Private staging with synthetic data.
3. Controlled beta with a small invited cohort and documented service limitations.
4. Before public launch: paid/guaranteed database backups, redundant compute, monitoring/alerts, incident response, security review and support processes.

## 5. Free-tier cost controls

- User-level daily/monthly job-intake and token quotas.
- Document upload byte/page limits.
- Per-provider request budget and model fallback.
- Cache deterministic job parsing/evaluation components where privacy allows.
- Avoid reprocessing identical job descriptions.
- Cap concurrent jobs and worker memory.
- Set queue/task expiration and dead-letter retention.
- Track object-storage growth and delete expired temporary artifacts.
- Provide usage transparency and hard limits before unexpected charges.

## 6. Secrets and encryption

For hosted deployment use the platform's secure secret injection or a proper secret manager. Local `.env` is development only. Use a separate encryption key per environment, rotate it with a documented procedure and keep key material outside the database. Never claim environment variables alone are a full secrets-management solution.
