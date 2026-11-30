---
name: security-review
description: Perform a focused security review of a feature, branch or release using CareerPilot's threat model and data sensitivity.
---

# Security review

1. Read `docs/SECURITY.md` and `docs/PRIVACY_DATA_GOVERNANCE.md`.
2. Map assets, trust boundaries, data flows, actors and external processors.
3. Review authentication, object-level authorization, tenant boundaries, RLS, webhooks, upload parsers, SSRF, secrets and logging.
4. Review prompt injection and model/tool permissions where AI is involved.
5. Check consent, retention, deletion, export and provider data-use disclosures.
6. Report each finding with severity, evidence, exploit preconditions, impact, fix and regression test.
7. Distinguish verified findings from questions requiring legal/platform review.
8. Do not declare the product secure merely because controls are documented.
