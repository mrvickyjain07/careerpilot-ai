# ADR 0002: Telegram-First Job Intake

- **Status:** Proposed; confirm during Phase 0.
- **Context:** The core user wants to paste a job description from a phone without navigating a full dashboard.
- **Decision:** Support secure Telegram linking and treat plain-text JD intake as a first-class workflow. Keep a web form as fallback and the PWA as the full workspace.
- **Consequences:** Requires webhook security, account linking, idempotency, file safety, async processing, notification fallback and mobile-aware result cards. Telegram is not the source of truth; persisted application records are.
- **Revisit when:** user research shows another channel is more suitable for target markets or Telegram availability changes.
