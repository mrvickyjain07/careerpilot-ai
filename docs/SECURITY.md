# Security Requirements and Threat Model

Security is a release gate. This document is an engineering baseline, not a certification or legal opinion.

## 1. High-value assets

Candidate resumes and employment histories, contact details, account credentials, Telegram identity, generated application answers, connected integration tokens, model-provider keys, application history, private documents, audit logs and tenant records.

## 2. Threats and mitigations

| Threat | Required control |
|---|---|
| Cross-tenant data access | Tenant context derived server-side; RLS; negative tests with runtime role |
| Account takeover | Verified email, secure OAuth/session handling, MFA option, rate-limited recovery |
| Telegram account-link hijack | One-time cryptographic code, hash at rest, short expiry, single use, private-chat confirmation |
| Forged Telegram webhook | Secret-token header, constant-time comparison, strict validation and deduplication |
| Prompt injection in job text/files | Delimit untrusted content; no authority/tool access from model text; deterministic policy checks |
| Malicious file | Allowlist MIME/signatures, size/page limits, malware scan, safe parser sandbox, no active-content rendering |
| SSRF via job URL | Allowlist schemes; block private/loopback/link-local/metadata IPs; DNS rebinding defense; redirect revalidation; bounded fetch |
| Secret leakage | Secret manager/environment injection; redacted logs; no frontend secrets; scanning in CI |
| LLM data exposure | Consent and data classification; provider review; minimize/redact payload; support opt-out/BYOK where appropriate |
| Duplicate/unauthorized apply | Connector capability policy; explicit consent; approval; idempotency; audit trail |
| Object link sharing | Private bucket; authorization before signed link; short expiry; revoke/re-issue |
| Queue tampering/replay | Private broker; validated envelope; task idempotency; re-check tenant/resource ownership |
| Dependency compromise | Lockfiles, dependency scanning, minimal dependencies and upgrade cadence |
| Admin misuse | Least privilege, MFA, audited break-glass support, no routine resume visibility |

## 3. Authentication and sessions

Use a maintained auth provider initially. Validate token signature, issuer, audience, expiry and subject. Apply secure cookies where applicable; use CSRF protection for cookie-authenticated state-changing requests. Rotate/revoke sessions on account security events. Never invent home-grown password cryptography.

## 4. Database

- Runtime DB role is not owner and has no RLS bypass.
- Use transaction-local tenant context.
- Force RLS on tenant tables where supported.
- Parameterized queries only.
- Migrations run with a separate restricted deployment identity.
- TLS in hosted deployments; encrypted backups; restore drills.
- Database logs must not contain full resume/application bodies.

## 5. File security

- Allow only required file types; verify actual bytes/signature, not extension alone.
- Configure per-file byte, page, image-pixel and archive-depth limits.
- Reject password-protected, encrypted, malformed or unsupported files unless a controlled flow is designed.
- Antivirus/malware scanning before parsers.
- Use parser worker isolation, time/memory limits and no network by default.
- Store object keys, hashes and scan status; do not expose storage credentials.

## 6. External URL fetching

Prevent SSRF: allow `https` (and `http` only if a reviewed source requires it), resolve and block private/reserved/loopback/link-local/metadata addresses, recheck each redirect, enforce host allowlists where possible, limit redirects/bytes/time, reject embedded credentials and prevent DNS rebinding. Do not send arbitrary URLs to a privileged browser with internal network access.

## 7. LLM and agent safety

- Separate instructions from untrusted data.
- Models cannot decide auth, tenant, billing, consent or connector permissions.
- Tool calls use allowlists and strict schemas.
- No arbitrary shell, SQL or browser access from job content.
- Validate every structured output; treat citations/evidence references as untrusted until server-verified.
- Prompt/model changes must pass the safety/evaluation test set.

## 8. Application safety

- Default review-before-submit.
- Submission connectors are disabled by default.
- Enable only after legal/terms review, provider authorization, user consent and integration tests.
- Sensitive/unknown form questions always require user input.
- Log who approved which application package, connector and destination.
- Confirmation must be captured before setting `submitted`.

## 9. Release checklist

- [ ] No secret in Git, build output, frontend bundle or logs.
- [ ] Cross-tenant tests cover read/write/list/download/webhook/callback routes.
- [ ] RLS tested with real runtime DB role.
- [ ] Auth recovery and Telegram linking abuse tests pass.
- [ ] Upload and URL-fetch threat tests pass.
- [ ] Dependency and container scans run.
- [ ] Rate limits and quotas are active.
- [ ] Backups and restore procedure are tested.
- [ ] Privacy notice, data export/deletion and consent flows reviewed.
- [ ] Incident contact and revocation runbook documented.
