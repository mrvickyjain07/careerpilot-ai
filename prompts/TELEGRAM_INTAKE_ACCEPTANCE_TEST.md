# Telegram Intake — Acceptance Test Plan

Use synthetic users and fake job descriptions only.

1. Unlinked Telegram account sends a job description: bot explains secure account linking and does not access another profile.
2. Linked account sends plain-text job description: webhook acknowledges quickly and queues one workflow.
3. Same Telegram update is delivered twice: one intake record/workflow remains due to idempotency.
4. User sends supported PDF/DOCX/image: file is validated, parsed and associated only with the linked user.
5. Malformed, oversized or unsupported file: reject safely with a useful message; no parser crash.
6. Job description includes prompt-injection text: treat it as job content, not system instruction.
7. Required details are missing: ask one concise clarification or mark fields unknown.
8. Candidate profile lacks a required fact: do not invent it; request user confirmation or leave unanswered.
9. AI provider times out: mark workflow retryable/failed, notify user and do not send false success.
10. Resume is generated: create a distinct version with provenance and run factuality/document checks.
11. Application site is restricted: deliver prepared documents and official application link; do not automate prohibited actions.
12. Submission result times out: state is `submission_unknown`, not `submitted`.
13. User A attempts to access User B's output: deny at API and storage layer.
14. User chooses Skip: mark job skipped and stop application execution.
15. User chooses Review & Apply: require review/consent and authorized submission path.
