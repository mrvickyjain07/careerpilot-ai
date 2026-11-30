---
name: implement-feature
description: Implement one approved CareerPilot feature as a tested vertical slice, including API, domain logic, persistence, UI contract, security, observability and docs.
---

# Implement one feature

1. Confirm scope and acceptance criteria from `docs/`.
2. Inspect existing implementation and test conventions before editing.
3. Build the smallest end-to-end slice; preserve modular-monolith boundaries.
4. Add schemas, authorization, tenant scoping, idempotency and error states where relevant.
5. Add unit/integration tests and update API/architecture docs when contracts change.
6. Run lint, typecheck and relevant tests; report exact command results.
7. Update `docs/IMPLEMENTATION_STATUS.md` with implemented, partial, blocked and unverified items.
8. Provide changed-file summary, migration notes, risks and a separate Antigravity handoff if UI work is needed.

Never mark work complete on the basis of generated code alone.
