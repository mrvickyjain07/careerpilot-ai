---
name: add-job-source
description: Add a job-board, ATS or company-career source through a documented, authorized connector contract.
---

# Add a job source

1. Research current official API documentation and applicable terms; record links and date checked.
2. Distinguish discovery, detail retrieval, application preparation, submission and status verification capabilities.
3. Do not assume a public listing API authorizes application submission.
4. Do not implement login scraping, CAPTCHA/anti-bot evasion, cookie reuse, proxy rotation or rate-limit bypass.
5. Define connector capabilities, auth, quotas, freshness, pagination, deduplication keys, data retention and failure modes.
6. Implement normalized job schemas and source provenance.
7. Apply timeouts, bounded retries, circuit breaking, per-source throttling and structured logs.
8. Provide a user handoff for unsupported or unauthorized application submission.
9. Add contract tests, fixtures and connector health telemetry.
10. Update `docs/INTEGRATIONS_AND_JOB_SOURCES.md` and `docs/IMPLEMENTATION_STATUS.md`.
