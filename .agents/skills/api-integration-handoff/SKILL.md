---
name: api-integration-handoff
description: Integrate an existing frontend flow with implemented FastAPI endpoints and produce a precise backend handoff for missing contracts.
---

1. Read `docs/API_SPECIFICATION.md` and inspect current backend routes/models.
2. Confirm endpoint, schema, auth, tenant assumptions and errors exist before integration.
3. Build/use typed client methods with cancellation, timeout and consistent error handling.
4. Do not expose secrets or trust client-supplied tenant IDs.
5. For missing endpoints, write a handoff using `prompts/ANTIGRAVITY_HANDOFF_TEMPLATE.md`; do not fake them.
6. Test success, validation failure, unauthorized, forbidden, rate-limited and server-error states where applicable.
7. Document files changed and API assumptions.
