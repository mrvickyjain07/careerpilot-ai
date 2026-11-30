---
name: telegram-job-intake
description: Design, implement or test Telegram account linking and the job-description intake-to-application-package workflow.
---

# Telegram job intake

1. Read `docs/TELEGRAM_BOT_SPEC.md`, `docs/API_SPECIFICATION.md`, `docs/AI_AGENT_DESIGN.md` and `docs/SECURITY.md`.
2. Resolve Telegram identity only after a secure one-time, expiring, single-use account-link flow.
3. Accept plain text, user-provided URL, PDF, DOCX and supported image inputs; validate MIME, signature, file size and parsing outcome.
4. Detect job-description intent without requiring a slash command. Ask a concise clarification only if extraction is materially incomplete.
5. Normalize job title, company, location, responsibilities, requirements, employment type, compensation and source URL with provenance/confidence.
6. Enqueue an idempotent workflow and acknowledge receipt quickly; never run long LLM/document tasks in the webhook request.
7. Match against the authenticated user's verified profile, generate separate job-fit and resume-alignment evaluations, and produce evidence-backed documents.
8. Send progress and results with secure short-lived document access; never include sensitive data in public chats or logs.
9. Offer review, download, save, skip and application handoff actions. Submission requires the authorized connector path and explicit user consent.
10. Test duplicate Telegram updates, retries, malformed files, unknown identity, cross-tenant isolation, provider outage and ambiguous submission state.
