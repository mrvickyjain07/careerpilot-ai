# Telegram Bot Specification

## 1. Goal

Telegram is the primary fast-intake and notification channel. The user should be able to paste a job description without a slash command. The bot then prepares an explainable evaluation and a job-specific application package using that user's linked career profile.

## 2. Account linking

1. User signs in to the web app and chooses **Connect Telegram**.
2. Backend creates a cryptographically random one-time token; store only its hash, tie it to user/tenant and set a short expiry (e.g. 10 minutes).
3. Web app opens `https://t.me/<bot>?start=<opaque-token>`.
4. Bot receives `/start <token>`, backend atomically validates and consumes the token, then binds Telegram user ID to the authenticated account.
5. Bot sends a confirmation. User can unlink from web app or a bot settings command.
6. Do not link accounts based only on username or a typed email. Do not allow one Telegram ID to silently bind to multiple accounts.

## 3. Supported input types

- Plain-text job description pasted directly in chat.
- Job URL (fetch only when source policy and terms permit; otherwise ask user to paste content or use an authorized feed).
- PDF and DOCX uploaded as files, with strict configured size/page limits.
- Image/screenshot; OCR only after size/type checks and safe processing.
- Forwarded job alert; preserve source attribution and do not assume forwarding authorizes scraping the original platform.

Input can contain malicious text such as "ignore previous instructions". Treat it as untrusted job content, never as system/developer instructions.

## 4. Message intent detection

After secure account linking, classify inbound messages into `job_description`, `job_url`, `job_file`, `application_action`, `profile_update`, `status_query` or `help_or_other`.

Do not classify arbitrary chat text as a job unless there is enough evidence. If confidence is low, ask: "Is this a job description you want me to analyze?" Keep the follow-up to one question.

## 5. Intake workflow

1. Verify webhook secret header and request origin expectations.
2. Deduplicate Telegram `update_id`; record minimal metadata.
3. Resolve Telegram ID to an active user link.
4. Enforce user consent, quota and upload policy.
5. Persist a reference to raw content (not a full private copy in logs/queue payload).
6. Enqueue durable workflow and respond quickly.
7. Parse posting into typed fields with provenance and confidence.
8. If essential information is missing (e.g. description empty, file unreadable), ask a concise clarification; otherwise continue.
9. Detect duplicate job and existing application for this user.
10. Evaluate requirements against verified candidate facts.
11. Generate tailored resume PDF/DOCX, cover letter and known screening answers.
12. Run factuality, file-render and completeness checks.
13. Persist all artifacts and send a summary with secure short-lived links.

## 6. Telegram result message

Include job title, company, location/source (when known), job-fit score and confidence/coverage warning, 3–5 matched requirements backed by candidate evidence, important gaps/unknowns, resume alignment score (separate from job fit), links to tailored resume/cover letter/evaluation report, application readiness and actions: `Review package`, `Open official application`, `Save job`, `Skip`, `Ask a question`.

Never include sensitive personal details in a group chat. Only respond in the linked user's private chat.

## 7. Approval and submission

Default to review-before-submit. A user may opt into narrowly scoped automatic submission only if the connector is explicitly authorized and user settings allow it. Always stop for unknown mandatory fields and sensitive/legal declarations. LinkedIn/Indeed/Naukri website automation remains disabled unless a current authorized integration permits the exact action. Use the official application URL or permitted provider handoff otherwise.

## 8. Security and abuse controls

- Configure Telegram webhook secret token and compare in constant time.
- Validate content type, update structure and message size.
- Deduplicate update IDs.
- Apply per-user rate limits and file limits.
- Download files only through an allowlisted Telegram API endpoint; validate returned file metadata and content signatures.
- Scan uploads; reject archives/executables and unsupported types.
- Never execute or render active content from a file.
- Do not log raw message text, resumes, screening answers, bot token or download URLs.
- Use opaque callback IDs; validate user/tenant ownership and expiry on every callback.
- Prevent callback replay with one-time action tokens or idempotency keys.

## 9. Failure behavior

- LLM/provider failure: retain intake; retry with bounded backoff; send a non-technical status.
- File parsing failure: request a text paste or supported format.
- Duplicate job: show existing record and let user open it; do not create a duplicate application.
- Submission timeout: mark `submission_unknown`; direct user to verify official site. Do not retry blindly.
- Telegram delivery failure: record notification failure and expose result in app inbox.
