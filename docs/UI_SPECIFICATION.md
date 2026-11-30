# UI and Mobile Experience Specification

## 1. UX principle

Telegram is the fastest intake/notification surface. The PWA is the complete workspace. All critical workflows must be usable on a phone; desktop can add density, not exclusive functionality.

## 2. Navigation

Mobile bottom navigation (suggested): `Home`, `Jobs`, `Applications`, `Resumes`, `Profile`. Telegram linking and settings live under Profile/Settings. Desktop may use a sidebar.

## 3. Required screens

- Landing, sign up, sign in, verify email, reset password.
- Onboarding: experience, target roles, locations, employment type, preferences and consent.
- Career profile: experience, education, projects, skills, certification and evidence review.
- Resume library: master resume, generated versions, preview, compare and download.
- Job inbox: discovered/manual jobs, filters, source, freshness and duplicate state.
- Job detail: parsed description, requirements, match evidence, gaps and score caveat.
- Application package: resume, cover letter, answers, quality report and approval actions.
- Application tracker: lifecycle, timeline, interview dates and follow-ups.
- Notification inbox and Telegram connection status.
- Usage/settings/privacy export/delete.
- Admin operations: aggregate health/usage only; privileged support access is audited and minimized.

## 4. Telegram parity

The user should not have to open the dashboard for a basic job intake. Telegram result should provide summary, fit score, top matched/gap items, resume/cover letter links, application readiness and actions. Full reports may open in PWA.

## 5. States for every screen

Design loading, empty, success, validation error, provider failure, permission denied, offline/retry and partial-result states. Never show sample statistics as live data. Development mocks must be visibly labeled and cannot appear in production builds.

## 6. Visual direction

Professional, calm and high-trust. Use accessible contrast, readable typography, consistent spacing, restrained status colors and clear information hierarchy. Avoid excessive gradients, fake AI sparkle decorations, dense tables on small screens and misleading progress bars.

## 7. Accessibility

Semantic headings/landmarks, keyboard support, visible focus, accessible labels, screen-reader announcements for workflow updates, non-color-only status indicators, reduced-motion support and mobile touch targets.
