# ADR 0001: Start with a Modular Monolith

- **Status:** Proposed; confirm during Phase 0.
- **Context:** Product requires API, Telegram webhook, AI workflows, job connectors, documents and async processing. A microservice fleet increases free-tier complexity, operational cost and debugging overhead before workloads are understood.
- **Decision:** Use one FastAPI codebase organized by domain modules, deployed as API and worker processes. PostgreSQL is the source of truth; Redis/Celery handles async tasks. Keep provider/connector boundaries explicit.
- **Consequences:** Easier local development and transactional consistency. Module boundaries must be respected to avoid a monolith becoming tightly coupled. Separate a module only when there is a measurable operational or organizational reason.
- **Revisit when:** queue throughput, security isolation, scaling, independent release cadence or team ownership justifies separation.
