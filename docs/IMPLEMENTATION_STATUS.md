# Implementation Status

Status values: **Implemented and tested**, **Implemented but not tested**, **Partial**, **Planned**, **Blocked**.

Updated at starter-pack creation. This table is an honest snapshot of the files in this repository; update it with each verified implementation.

| Area | Status | Current evidence / notes |
|---|---|---|
| Shared engineering instructions | Implemented | `AGENTS.md`, `CLAUDE.md`, `.agents/rules/` |
| Claude specialist subagents | Implemented | `.claude/agents/` contains 12 specialist role prompts; actual delegation depends on Claude Code runtime |
| Claude reusable skills | Implemented | `.claude/skills/` contains 9 workflows |
| Antigravity skills | Implemented | `.agents/skills/` contains 4 skills |
| Product/architecture documentation | Implemented | `docs/` specifications and ADRs |
| FastAPI app shell | Partial | Liveness/readiness placeholder routes only |
| FastAPI automated tests | Implemented and tested | `python -m pytest -q` passed: 1 test (local packaging environment) |
| Next.js PWA shell | Partial | Welcome page, API status page and manifest; package JSON/TS config validated; npm install/lint/build not run in packaging environment |
| Local PostgreSQL/Redis Compose services | Partial | Compose configuration parsed; containers not run because Docker is unavailable in packaging environment; no migrations/models yet |
| Celery worker bootstrap | Partial | Celery app and ping task scaffolded and added to Compose; optional Celery package was not installed in packaging environment, so worker runtime not tested |
| Telegram bot integration | Planned | Contract and workflow specification only |
| Candidate profile/auth/tenant isolation | Planned | Requirements and schema design only; not implemented |
| Resume parser and generator | Planned | Specification only; no generation pipeline yet |
| LLM/LangGraph agents | Planned | Agent design specification and Claude agent prompts only |
| Job connectors | Planned | Policy and connector interface requirements only |
| Application submission | Planned | Authorized integrations only; no real submission code |
| CI workflow | Implemented but not tested in CI | `.github/workflows/ci.yml`; YAML parsed locally; first GitHub Actions run will validate it |
| Production deployment | Planned | Free-tier notes are guidance, not provisioned infrastructure |

Do not change a status to implemented until the feature exists and the relevant tests have been run successfully. Record test command, environment and date for material milestones.
