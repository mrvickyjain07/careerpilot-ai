# Claude Code and Antigravity Tooling Guide

This repository is prepared for both tools to work from one shared product specification while keeping their native configuration files separate.

## 1. Shared instructions

- `AGENTS.md` is the common engineering policy and project context.
- Claude Code can read the root `AGENTS.md` in place of a `CLAUDE.md`; this project also includes `CLAUDE.md` as a concise Claude entry point.
- Antigravity reads the workspace-level `AGENTS.md` plus `.agents/rules/` and `.agents/skills/`.
- Product requirements and technical contracts live under `docs/`; neither tool should invent API behavior that is not specified or implemented.

## 2. Claude Code native configuration

| Path | Purpose |
|---|---|
| `CLAUDE.md` | Instructions loaded at the start of Claude Code sessions |
| `AGENTS.md` | Shared project instructions |
| `.claude/agents/*.md` | Specialist subagent definitions |
| `.claude/skills/<skill>/SKILL.md` | Reusable project skills, available as `/skill-name` |

### Specialist subagents

- `implementation-orchestrator`: coordinate a bounded feature and delegate tasks.
- `product-architect`: requirements, user journeys and architecture decisions.
- `backend-engineer`: FastAPI, persistence, authorization and workers.
- `ai-workflow-engineer`: LangGraph, matching, model gateway and evaluation.
- `telegram-bot-engineer`: Telegram identity, webhooks, messages and callbacks.
- `resume-document-engineer`: secure document parsing and PDF/DOCX rendering.
- `frontend-engineer`: Next.js PWA and frontend contracts.
- `integration-researcher`: current official APIs, terms, limits and authorization research.
- `application-integrations-engineer`: authorized application submission and verification.
- `qa-engineer`: unit, integration, E2E and release tests.
- `security-reviewer`: threat modeling and security review.
- `devops-engineer`: Docker, CI/CD, deployment, reliability and cost controls.

### Project skills

Skills are deliberately narrow and repeatable:

- `/plan-phase`
- `/implement-feature`
- `/telegram-job-intake`
- `/resume-engineering`
- `/add-job-source`
- `/database-change`
- `/security-review`
- `/verify-release`
- `/handoff-antigravity`

Example first instruction after starting `claude` from the repository root:

> Read `CLAUDE.md`, `AGENTS.md` and `docs/AGENT_TOOLING.md`. Use the `implementation-orchestrator` subagent to inspect the current repository and create a Phase 1 plan. Do not implement the whole product in one pass.

## 3. Antigravity native configuration

| Path | Purpose |
|---|---|
| `AGENTS.md` | Shared project instructions |
| `.agents/rules/*.md` | Workspace-specific rules |
| `.agents/skills/<skill>/SKILL.md` | Reusable Antigravity skills |

Antigravity skills in this repository:

- `frontend-feature`
- `mobile-journey-qa`
- `api-integration-handoff`
- `independent-review`

Open the repository root in Antigravity. Begin with `prompts/ANTIGRAVITY_FIRST_RUN.md`. Ask it to propose the design system and first screen map before implementing the full frontend. Use its skills for bounded frontend and QA tasks.

## 4. Collaboration protocol

Recommended ownership by default:

- Claude Code: backend, data model, agents, AI workflows, connector research, security and deployment.
- Antigravity: frontend UI, responsive behavior, accessibility, browser journeys and independent UI review.
- Shared: product requirements, API contracts, acceptance criteria, data model changes and final release review.

Use separate Git branches or worktrees. Never let both tools edit the same file set concurrently. Before handing work over, fill in `prompts/ANTIGRAVITY_HANDOFF_TEMPLATE.md` with the user outcome, exact files, API contract, error states and acceptance tests.

## 5. Avoid outdated configuration

Do not add Antigravity's legacy workflow files for new work. This starter uses the current `.agents/rules/` and `.agents/skills/` structure. Recheck the official tool documentation if configuration conventions change.

## Official references

- Claude Code project directory: https://code.claude.com/docs/en/claude-directory
- Claude Code subagents: https://code.claude.com/docs/en/sub-agents
- Claude Code skills: https://code.claude.com/docs/en/skills
- Antigravity rules: https://antigravity.google/docs/rules/
- Antigravity skills: https://antigravity.google/docs/skills/
