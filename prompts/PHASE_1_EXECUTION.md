# Phase 1 — SaaS Foundation Execution Prompt

Implement only Phase 1 from `docs/DEVELOPMENT_ROADMAP.md` as a tested vertical slice. Before coding, inspect current code and create a task plan.

Scope: local developer environment, typed configuration, database connectivity, migration baseline, authentication integration design, tenant context contract, API error envelope, structured logging/request IDs, and health/readiness checks. Do not claim Supabase Auth or RLS is functional unless it is actually configured and tested. Provide a local development auth strategy only if clearly isolated from production.

Use the `backend-engineer`, `security-reviewer`, `qa-engineer` and `devops-engineer` subagents for separate reviews where useful. Coordinate any UI task with Antigravity using a separate branch and the handoff template.

Acceptance: clean setup from README, lint/tests pass, readiness reports dependency state truthfully, no secrets committed, and implementation status is updated.
