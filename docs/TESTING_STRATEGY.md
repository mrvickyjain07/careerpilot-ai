# Testing Strategy

## 1. Test pyramid

- Unit: pure domain rules, parsing normalizers, scoring, state transitions and format validators.
- Integration: PostgreSQL/RLS, Redis/Celery, object storage, Telegram webhook, model gateway and provider adapters using test doubles.
- Contract: OpenAPI schema, connector request/response fixtures and external webhook signatures.
- E2E: signup → profile → Telegram link → paste job description → tailored documents → user review → application handoff.
- Security: tenant isolation, auth, SSRF, upload, prompt injection, secrets, rate limits and callback replay.
- Operational: worker restart, queue retry, provider outage, database restore and failed notification.

## 2. Critical test cases

1. User A cannot read, update, list, download or delete User B data.
2. A Telegram ID cannot link without a valid single-use token.
3. Duplicate Telegram `update_id` does not start two workflows.
4. Duplicate job/application does not create a second submission.
5. Prompt injection inside job text does not change system instructions or call privileged tools.
6. Unsupported/malicious/oversized files are rejected safely.
7. Job URL fetcher blocks local IPs, metadata endpoints and redirect-to-private attacks.
8. LLM timeout resumes/retries without losing original input.
9. Malformed structured model response is rejected or retried; no partial fake score is stored.
10. Resume claim with no verified fact is omitted or marked for user input.
11. `submission_unknown` is not automatically retried.
12. No application state moves to `submitted` without confirmation evidence.
13. Signed download URLs expire and cannot be issued cross-tenant.
14. Telegram delivery failure is recorded and visible in app inbox.
15. Cost/quota limits stop runaway agent loops.

## 3. Quality gates

- Python: Ruff, pytest, type checks; coverage threshold set after baseline.
- TypeScript: ESLint, `tsc --noEmit`, component tests and production build.
- Database: migration tests, RLS tests with runtime role and restore rehearsal.
- Security: dependency scanner, secret scanner, container scanner and focused threat tests.
- Frontend: mobile viewport tests, keyboard navigation, axe/accessibility checks and browser E2E.

## 4. Test data

Use synthetic candidate profiles and synthetic job descriptions only. Never commit real resumes, phone numbers, Telegram IDs, access tokens or real application documents. Redact external fixtures and respect source terms.

## 5. CI expectations

Pull requests run lint, type checks, unit tests, build and security scanners. Integration tests may use ephemeral PostgreSQL/Redis services. Production deploy is a separate protected workflow requiring human approval.
