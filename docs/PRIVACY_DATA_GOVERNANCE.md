# Privacy and Data Governance

This document describes product controls to implement. It is not legal advice and does not establish compliance by itself. Obtain qualified legal review for each launch jurisdiction (including India, if marketed there) and each model/storage provider.

## 1. Data categories

- Account/contact data.
- Career profile and education/employment history.
- Resume and generated application documents.
- Job descriptions and application records.
- Telegram identifiers and messages necessary to provide the service.
- Integration credentials/tokens.
- Usage, billing and security/audit metadata.

## 2. Purpose limitation

Explain separately why data is processed: account operation, profile generation, resume matching, document generation, job notifications, application tracking, security, billing and product improvement. Do not repurpose resumes or job data for model training, advertising or unrelated analytics without a valid, clear opt-in and provider-level controls.

## 3. Consent and provider disclosure

Before an LLM request containing personal data, identify the provider/model and applicable data-use/retention posture. Provide consent controls and a non-LLM/manual option where feasible. Do not assume a provider's free tier offers the same privacy terms as a paid or enterprise tier. Keep model-provider policy URLs/review dates in the integration registry.

## 4. Data minimization

- Parse only required fields.
- Prefer references to documents over duplicate payload copies.
- Remove unnecessary contact details from prompts.
- Avoid collecting government identifiers, health, religion, family status or other sensitive data unless specifically required by a user-selected legitimate application and legally reviewed.
- Do not add sensitive resume details by default.

## 5. User controls

- View/update candidate profile and evidence.
- See connected providers and disconnect them.
- Export profile, jobs, evaluations, resumes and application history.
- Request deletion, with clear disclosure of backup and legally required retention windows.
- Revoke Telegram link and notifications.
- Manage model provider consent and API keys.
- Manage notification/quiet-hour preferences.

## 6. Retention schedule

Define specific retention periods before public launch for raw Telegram updates, uploaded source files, extracted text, generated resumes, logs, audit events, backups and failed jobs. Retain the minimum needed. Expire temporary signed URLs and temporary parser files quickly. Do not let debug logs become a shadow resume database.

## 7. Data-subject requests and incidents

Create workflows for access/export/correction/deletion and for security incident triage, containment, provider notification and legally required reporting. Test the operational process. Record approvals and completion evidence without copying full personal documents into tickets.
