# Technology Baseline (checked 2026-11-30)

This is a conservative starting baseline, not a permanent lock. Re-resolve and scan dependencies before deployment; commit package lockfiles once the team confirms a working dependency set.

| Layer | Starter baseline | Notes |
|---|---|---|
| Python | 3.12 | Mature ecosystem target; current Python support table shows 3.12 in security-support phase through October 2028. |
| FastAPI | `>=0.115,<1.0` | The range allows compatible 0.x updates; run tests against the resolved version and lock it in CI. |
| Next.js | `^16.4.6` | Current stable release identified on the official Next.js GitHub releases page when this starter was prepared. |
| React / React DOM | `^19.3.1` | Stable release line; do not use canary/experimental for the production app without an ADR. |
| TypeScript | `^5.9.2` | Conservative 5.9 line for initial compatibility. |
| Node.js | 22 | Exceeds Next.js' documented Node.js 20.9 minimum and is used by the frontend Docker image. |
| LangGraph | `>=1.0,<2.0` (optional extra) | Install only when AI workflow development begins; keep provider SDKs behind an adapter. |

## Dependency management

- Frontend uses npm. Run `npm install` then commit `package-lock.json` before the first team CI release; switch CI to `npm ci` after the lockfile exists.
- Backend uses `pyproject.toml` optional extras. For local development: `pip install -e ".[dev,database,workers,documents,ai]"`.
- Prefer stable releases and supported Python versions. Avoid floating `latest` tags in production Docker images.
- Run dependency and container vulnerability scans on every release branch.

## Official references checked

- Python supported versions: https://devguide.python.org/versions/
- Python release list: https://www.python.org/downloads/
- FastAPI release notes: https://fastapi.tiangolo.com/release-notes/
- Next.js stable releases: https://github.com/vercel/next.js/releases
- Next.js installation requirements: https://nextjs.org/docs/app/getting-started/installation
- React versions: https://react.dev/versions
- ESLint flat config in Next.js: https://nextjs.org/docs/app/api-reference/config/eslint
