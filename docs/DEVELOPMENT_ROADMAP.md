# Development Roadmap

Build by vertical slices. Each phase must have acceptance criteria, implementation status, tests and a reviewed handoff.

## Phase 0 — Architecture and repo validation

- Inspect the starter and current versions.
- Finalize PRD, data model, API schema and threat model.
- Confirm auth/tenant/RLS approach with a working proof-of-concept.
- Decide document storage and LLM data-processing policy.
- Create ADRs for material decisions.

**Exit:** architecture review complete; no unresolved cross-tenant or authentication design ambiguity.

## Phase 1 — SaaS foundation

- FastAPI app configuration, structured errors/logging and health checks.
- Next.js shell, responsive design system and API client.
- Supabase Auth or chosen authentication adapter.
- Tenant/workspace/membership schema and RLS.
- CI, local Docker, migrations and test environments.

**Exit:** signup/login, authenticated `/me`, tenant isolation tests and mobile layout work end-to-end.

## Phase 2 — Candidate profile and documents

- Master resume upload and private object storage.
- File validation/scanning and parser worker.
- Candidate facts with evidence/provenance and user verification UI.
- Resume library and export/deletion flows.

**Exit:** synthetic PDF/DOCX can be parsed; user approves facts; no cross-tenant access; unsafe files rejected.

## Phase 3 — Telegram identity and job intake

- One-time Telegram linking.
- Secure webhook, update deduplication and async queue.
- Text, URL and file inputs; parser and normalized job storage.
- Telegram progress/failure messages.

**Exit:** a linked test user pastes a synthetic job description and sees persisted parsed job details.

## Phase 4 — Job intelligence

- Verified profile retrieval.
- Typed requirement extraction.
- Explainable scoring and gap analysis.
- Prompt-injection and score evaluation tests.

**Exit:** evidence-backed report with uncertainty; no hallucinated candidate facts in test set.

## Phase 5 — Resume and application package

- Resume template and PDF/DOCX generation.
- Factuality/evidence validator.
- Cover letter and screening answer drafts.
- Telegram delivery with expiring private links.

**Exit:** one job creates a separate, validated package; unsupported claims are blocked.

## Phase 6 — Application tracking and human handoff

- Application lifecycle and event timeline.
- Duplicate checks, approval requests and state machine.
- Official application link and document handoff.
- Submission result verification model.

**Exit:** user can review package, open official destination and manually record outcome; no false submitted state.

## Phase 7 — Authorized connectors and discovery

- Research each source's current terms and documented APIs.
- Add source-specific capability registry and feature flags.
- Start with public/authorized ATS job discovery.
- Add submission only when employer/provider authorization exists.
- Add scheduled search and digest.

**Exit:** each connector has reviewed policy metadata, tests, rate limiting and kill switch.

## Phase 8 — Career intelligence

- Interview preparation and STAR evidence.
- Company research with sources.
- Recruiter communication drafts and inbox classification (with email consent).
- Follow-up reminders and career analytics.

## Phase 9 — Commercial and production readiness

- Subscription/usage metering, admin and support.
- Backup/restore, alerting, SLOs and incident runbooks.
- Privacy/data export/deletion, legal review and accessibility.
- Penetration test and independent security review.
- Staged rollout and rollback plan.

## Ownership suggestion

- Claude Code: backend, domain, database, AI workflow, integrations, CI/infra and security fixes.
- Antigravity: Next.js UI, mobile UX, browser tests, accessibility review and independent verification.
- Shared: API contracts, acceptance criteria, test plans and final PR review.
