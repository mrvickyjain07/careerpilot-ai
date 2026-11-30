# CareerPilot AI — SaaS Engineering Starter

> A multi-user, mobile-first AI career platform. Working product name only; choose a final brand and run trademark/domain review before public launch.

This repository is an **engineering starter and agent instruction pack**, not a finished production SaaS. It contains product specifications, architecture, starter frontend/backend shells, local development infrastructure, Claude Code agents and skills, and Antigravity rules and skills. Use Claude Code and Antigravity to implement the product phase by phase.

## Product experience

A user links their Telegram account once. Later, they can paste a job description into the bot, share a job URL, or send a supported PDF/DOCX/image. CareerPilot then:

1. Identifies and extracts the job.
2. Matches it against that user's verified career profile.
3. Produces an explainable job-fit assessment and evidence-backed skill-gap report.
4. Creates a job-specific ATS-readable resume (PDF and DOCX) and cover letter.
5. Prepares application answers only from verified profile facts.
6. Saves the job, documents, evaluation and workflow history.
7. Notifies the user in Telegram.
8. Supports application submission only through an authorized integration or a user-reviewed official application flow.

The product also supports scheduled job discovery, application tracking, interview preparation, follow-ups and career analytics.

## Important operating boundaries

- This starter does not automate LinkedIn, Indeed, Naukri or other websites in ways their terms prohibit. Connectors must use authorized APIs, licensed feeds, permitted public endpoints, user-provided URLs, forwarded alerts or manual handoff.
- Never bypass CAPTCHAs, authentication, rate limits, anti-bot controls or platform restrictions.
- Never store third-party account passwords, browser cookies or session tokens.
- Never claim an application was submitted unless the platform provides verifiable confirmation. A timeout is `submission_unknown`, not success.
- Never invent skills, education, experience, dates, employers, metrics, certifications or legal answers.
- Resume/job-fit scores are advisory estimates, not a guarantee of ATS passage or shortlisting.
- Free-tier availability, limits and terms change. Treat free-tier deployment as a beta architecture, not guaranteed free production hosting.

## Technology direction

| Layer | Initial choice |
|---|---|
| Web/PWA | Next.js 16 + TypeScript |
| API | Python + FastAPI + Pydantic |
| Agent orchestration | LangGraph, only for workflows that benefit from stateful orchestration |
| LLM access | Provider abstraction; Gemini/other providers and user-provided keys only with informed consent |
| Database | PostgreSQL + pgvector |
| Auth | Supabase Auth initially; backend validates access tokens |
| Tenant isolation | `tenant_id` on tenant-owned rows + PostgreSQL RLS |
| Background jobs | Celery + Redis initially |
| Documents | Private S3-compatible object storage; MinIO locally, R2 or another provider when hosted |
| Telegram | Telegram Bot API webhook; one-time account linking |
| Deployment | Docker; free-tier-capable VM + static/PWA hosting for beta |
| Observability | Structured logs + OpenTelemetry; hosted monitoring can be added later |

The architecture is deliberately a **modular monolith plus background workers**, not a premature microservice fleet.

## Repository map

```text
careerpilot-ai-starter/
├── AGENTS.md                     # Shared instructions for Claude Code and Antigravity
├── CLAUDE.md                     # Claude Code entry point
├── README.md
├── .env.example
├── docker-compose.yml
├── Makefile
├── frontend/                     # Next.js PWA starter shell
├── backend/                      # FastAPI starter shell
├── docs/                         # PRD, architecture, database, API, security, operations and tooling specs
├── prompts/                      # First-run and handoff prompts
├── .claude/agents/               # 12 Claude Code specialist subagents
├── .claude/skills/               # 9 Claude Code reusable skills
├── .agents/rules/                # 5 Antigravity workspace rules
├── .agents/skills/               # 4 Antigravity skills
└── .github/workflows/            # CI starter
```

## Quick start: local development

Prerequisites: Git, Docker with Compose, Python 3.12+ (for local tooling), Node.js 22+ (for local frontend tooling), and Claude Code / Antigravity installed separately.

1. Extract this repository and open the **repository root** in Antigravity.
2. Open a terminal in the same folder and start Claude Code with `claude`.
3. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

4. Start local services:

   ```bash
   docker compose up --build
   ```

5. Check the starter endpoints:
   - Frontend: `http://localhost:3000`
   - API liveness: `http://localhost:8000/health/live`
   - API docs: `http://localhost:8000/docs`
   - PostgreSQL: `localhost:5432`
   - Redis: `localhost:6379`

The current API health endpoint is intentionally a liveness check. It does not claim that database, Telegram, LLM or object-storage integrations are configured.

To run tests outside Docker:

```bash
cd backend
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -e ".[dev,database,workers,documents,ai]"
ruff check .
pytest
```

Frontend:

```bash
cd frontend
npm install
npm run lint
npm run build
```

## Current framework baseline

The starter declares a conservative semver compatibility range rather than a lockfile: Next.js 16.4.x, React 19.3.x, TypeScript 5.9.x and Python 3.12. Re-resolve dependencies, create lockfiles and run the full CI/security checks before deployment. Node.js 22 is used in the frontend container (Next.js 16 requires Node.js 20.9 or newer).

## How to start Claude Code

From the repository root:

```bash
claude
```

Then paste `prompts/CLAUDE_FIRST_RUN.md`. Claude should inspect the repository, read `AGENTS.md` and `CLAUDE.md`, review the specifications and produce a phased implementation plan before making major changes.

Useful project skills (available as slash commands in Claude Code):

- `/plan-phase` — plan a single roadmap phase
- `/implement-feature` — implement one scoped vertical slice
- `/telegram-job-intake` — implement or review Telegram job-description intake
- `/resume-engineering` — implement evidence-based resume generation
- `/add-job-source` — add a compliant job-source connector
- `/database-change` — plan and implement a migration safely
- `/security-review` — review a diff or feature for security risks
- `/verify-release` — run release-readiness checks
- `/handoff-antigravity` — produce an exact frontend task/handoff

Claude subagents in `.claude/agents/` are specialist workers. Ask Claude to delegate architecture, frontend, backend, AI workflow, integration research, QA, DevOps or security tasks to the relevant agent when useful.

## How to start Antigravity

Open the same repository root in Antigravity. It discovers `AGENTS.md`, `.agents/rules/` and `.agents/skills/` according to its workspace configuration. Use `prompts/ANTIGRAVITY_FIRST_RUN.md` to review the frontend design and establish the implementation plan. Antigravity skills include frontend implementation, mobile QA, API integration and independent review.

Do not use the same working directory for simultaneous edits to the same files. Prefer Git worktrees or separate branches, and merge through reviewed pull requests.

## First milestone

Build and verify a thin, end-to-end vertical slice before expanding:

1. Account registration/login and secure Telegram linking.
2. Candidate profile and master-resume upload.
3. Paste job description into Telegram.
4. Parse job and show a transparent job-fit assessment.
5. Generate a tailored PDF/DOCX using verified profile facts.
6. Deliver package and review actions back to Telegram.
7. Persist the workflow and application record.

Do not start with platform-wide auto-apply. Add authorized connectors one by one after the core workflow is reliable.

## Documents to read first

1. `docs/AGENT_TOOLING.md` — how to use Claude agents/skills and Antigravity rules/skills
2. `docs/PRD.md`
3. `docs/SYSTEM_ARCHITECTURE.md`
4. `docs/TELEGRAM_BOT_SPEC.md`
5. `docs/DATABASE_SCHEMA.md`
6. `docs/API_SPECIFICATION.md`
7. `docs/AI_AGENT_DESIGN.md`
8. `docs/SECURITY.md`
9. `docs/DEVELOPMENT_ROADMAP.md`
10. `docs/TECH_BASELINE.md`

## Status and truthfulness

Executable starter code currently consists of the frontend welcome/API-status pages, FastAPI liveness/readiness-placeholder routes, and a Celery ping-task scaffold. Telegram intake, authentication, tenant/RLS enforcement, resume parsing/generation, LLM workflows, job connectors and application handling are not implemented yet; they are specified in `docs/` and must be built and tested phase by phase. Keep `docs/IMPLEMENTATION_STATUS.md` current as development proceeds.
