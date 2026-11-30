# Product Requirements Document (PRD)

**Product:** CareerPilot AI (working title)  
**Type:** Multi-tenant, mobile-first AI career-management SaaS  
**Primary interface:** Telegram bot + responsive web/PWA  
**Primary user action:** Paste a job description into Telegram and receive a tailored, reviewable application package.

## 1. Problem and product promise

Job seekers repeatedly search across fragmented sources, interpret job requirements, tailor resumes, prepare application answers, track submissions and prepare for interviews. A user creates a career profile once. When they paste a job description, share an allowed URL or send a supported document to their linked Telegram bot, CareerPilot analyzes the job against verified career evidence, creates a job-specific resume and application package, stores the activity and returns the result to Telegram. The web app provides a full career workspace.

The product assists and automates only actions supported by authorized integrations and user consent. It does not guarantee hiring, ATS passage or application success.

## 2. Personas

- **Fresher / graduate:** role matching, project emphasis, entry-level filters and application preparation.
- **Experienced professional:** role/seniority alignment, tailored accomplishments and application tracking.
- **Career switcher:** transferable-skill analysis and honest gap reporting.
- **Intern / apprentice applicant:** internships, apprenticeships and graduate roles.
- **Career coach / administrator (future):** may manage consented workflows; must not access private candidate data without explicit authorization.

## 3. Product principles

1. Mobile-first and Telegram-first, but never Telegram-only.
2. One verified candidate profile is the source of truth for career claims.
3. Job fit and resume alignment are distinct, explainable measures.
4. User data is private and tenant-isolated by default.
5. No deceptive resume content or unauthorized platform automation.
6. Every long-running task is observable, resumable and idempotent.
7. Provider-independent model access; no single LLM vendor lock-in.
8. A user can export and delete their data.
9. Free/open-source components are preferred where sensible; reliability and privacy take priority over an artificial zero-cost target.

## 4. Core user journeys

### 4.1 Registration and onboarding

1. User registers and verifies email (or an approved OAuth provider).
2. User accepts privacy notice and selects data-processing preferences.
3. User creates a personal workspace and configures role, location, work-type, experience and salary preferences.
4. User uploads a master resume (PDF/DOCX) and optionally adds profile facts manually.
5. Resume parser extracts draft facts and provenance. User reviews/approves corrections.
6. User links Telegram using a one-time, expiring token generated in the authenticated web app.
7. User sees a test message and notification preferences.

**Acceptance:** a user cannot access another account's profile, resume, job assessment or files; unverified extracted facts are not treated as confirmed facts.

### 4.2 Telegram job-description intake (signature flow)

1. Linked user pastes plain-text job description, sends a URL, or uploads supported PDF/DOCX/image.
2. Webhook verifies Telegram's configured secret header, stores a deduplicated update and acknowledges quickly.
3. Background workflow validates sender-to-user link and file constraints.
4. Job parser extracts company, title, location, employment type, seniority, experience, responsibilities, required/preferred skills, compensation (if stated), deadline and URL.
5. System detects duplicates and asks one concise follow-up only when an essential field is missing.
6. Matching service compares normalized requirements with verified candidate facts.
7. Job-intelligence workflow produces score, evidence, gaps, eligibility unknowns and risk flags.
8. Resume engine creates a job-specific PDF/DOCX and cover letter from verified facts.
9. Screening answers are prepared only when evidence exists; unanswered legal/sensitive questions are marked for user input.
10. Job, evaluation, document versions, workflow state and usage are persisted.
11. Telegram receives concise result, score explanation and secure document links.
12. User can review, edit, save, skip or proceed to the official application route.
13. A submission is executed only through an authorized connector and the user's configured consent. Otherwise the user completes the official application page.

**Acceptance:** job intake is idempotent; users cannot use another Telegram user's profile; model failure does not lose job text; no unverified submission is marked successful.

### 4.3 Automatic job discovery

Users configure desired roles, locations, work types, experience and sources. A scheduler retrieves jobs only through permitted/authorized source mechanisms. Jobs are normalized, deduplicated, freshness-checked, scored and delivered in a digest or notification. The source, retrieval timestamp and source URL are stored.

### 4.4 Application tracking

Each application has a lifecycle, timeline and attached resume version. Users can manually update status or receive verified updates from an authorized integration/email parser. Every transition records actor, timestamp and evidence.

### 4.5 Interview and follow-up

For a saved job or interview, generate role-specific technical/behavioral questions, STAR story suggestions based on evidence, company research with sources, and reminders. Do not invent interview feedback or recruiter replies.

## 5. Functional requirements

### Accounts and profiles
- FR-001: registration, authentication, email verification and account recovery.
- FR-002: one or more workspaces per user, with personal workspace created by default.
- FR-003: candidate profile with roles, locations, compensation, experience and work preferences.
- FR-004: verified profile facts and source evidence; support corrections and history.
- FR-005: secure Telegram linking/unlinking and notification settings.

### Job intake and discovery
- FR-010: accept Telegram text, URL, PDF, DOCX and supported image files.
- FR-011: support manual web form paste as a fallback.
- FR-012: parse structured job details and preserve original description.
- FR-013: identify source, canonical URL, posting date and extraction time.
- FR-014: deduplicate by canonical URL and normalized company/title/location fingerprint.
- FR-015: support authorized connectors with capability declarations and source policy metadata.

### Matching and evaluation
- FR-020: score requirements against candidate evidence.
- FR-021: explain matched, partial, missing and unknown requirements.
- FR-022: evaluate eligibility, seniority, location, compensation and risk separately.
- FR-023: provide score confidence and missing-data warnings.
- FR-024: make evaluation rubric and prompt versions auditable.

### Resume and application package
- FR-030: parse PDF/DOCX with size/page limits and safe file processing.
- FR-031: create tailored PDF and DOCX resume versions.
- FR-032: create cover letter and evidence-backed screening answers.
- FR-033: maintain source-to-output evidence/provenance for every material claim.
- FR-034: allow review, regenerate, compare and download.
- FR-035: never invent facts or guarantee an ATS/shortlisting result.

### Applications
- FR-040: maintain application lifecycle and event history.
- FR-041: check duplicates before submission.
- FR-042: support review/approval before any external submission by default.
- FR-043: allow opt-in automation only for expressly authorized integrations and narrowly defined user-approved conditions.
- FR-044: distinguish submitted, rejected, failed and unknown outcomes.
- FR-045: preserve confirmation evidence and idempotency keys.

### Notifications and administration
- FR-050: Telegram notifications for intake progress, package ready, approval needed, submission result and follow-up.
- FR-051: email fallback and in-app notification inbox.
- FR-052: user-configurable quiet hours and digest frequency.
- FR-053: administrators can see aggregate operational metrics, not unrestricted resume contents.
- FR-054: usage limits, subscription plan and AI cost accounting.

### Privacy and portability
- FR-060: export profile, resumes, jobs, applications and related personal data.
- FR-061: delete account/data with documented retention exceptions.
- FR-062: disconnect Telegram and other integrations.
- FR-063: disclose model/provider data processing and obtain consent.

## 6. Non-functional requirements

- NFR-001 Security: tenant isolation enforced by database RLS and service authorization.
- NFR-002 Reliability: durable background jobs, retries with backoff, dead-letter handling and idempotency.
- NFR-003 Performance: webhook acknowledges quickly; heavy parsing/LLM/document tasks run asynchronously.
- NFR-004 Observability: structured logs, correlation IDs, metrics, traces and actionable alerts.
- NFR-005 Accessibility: semantic UI, keyboard navigation, clear contrast and screen-reader labels.
- NFR-006 Responsiveness: primary actions usable on small mobile screens.
- NFR-007 Portability: no required proprietary LLM or object-storage provider.
- NFR-008 Cost control: quotas per user, cached deterministic work, model routing and token accounting.
- NFR-009 Recoverability: backups, restore drills and documented incident runbooks before public launch.
- NFR-010 Maintainability: typed contracts, migrations, CI and modular domain boundaries.

## 7. Out of scope for MVP

- Unauthorized scraping or browser automation of restricted job boards.
- CAPTCHA/anti-bot bypass, session-cookie harvesting or password storage.
- Automatic answers to legal declarations or unknown sensitive questions.
- Guaranteed job placement, ATS score or shortlisting claims.
- Social network messaging at scale or spam outreach.
- Multi-company recruiter CRM or career-coach marketplace.
- Native iOS/Android apps (PWA first).

## 8. MVP release gates

- Account and Telegram linking securely connect one person to one account.
- A pasted job description produces a persisted parse and explainable evaluation.
- Resume package uses only verified candidate facts and is reviewed before external use.
- Cross-tenant API and storage tests pass.
- Webhook/update and background workflow retries are idempotent.
- No platform submission feature is enabled without documented authorization and explicit user consent.
- Mobile Telegram and PWA workflows pass end-to-end tests.
- Security, privacy, backup/restore and operations reviews are signed off before public registration.
