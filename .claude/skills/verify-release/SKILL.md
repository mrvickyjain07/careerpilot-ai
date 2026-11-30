---
name: verify-release
description: Run the pre-release verification checklist and report a truthful go/no-go status with evidence.
---

# Verify a release

1. Read current implementation status, release notes, test strategy and operations runbook.
2. Inspect the Git diff and uncommitted changes; identify secrets or generated artifacts.
3. Run backend lint, type checking, unit/integration tests and migration checks.
4. Run frontend lint, typecheck, build and critical E2E tests.
5. Run tenant-isolation, Telegram webhook replay, resume factuality, duplicate job and submission-state tests.
6. Check dependency vulnerabilities, image build, health/readiness, backup/restore evidence and observability.
7. Confirm docs and environment examples are current and no secrets are committed.
8. Return GO, CONDITIONAL GO or NO-GO with passed, failed, skipped and blocked evidence.
9. Never imply that skipped tests passed or that deployment occurred unless it did.
