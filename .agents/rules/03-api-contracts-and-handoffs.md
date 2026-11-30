# API Contracts and Cross-Agent Handoffs

- `docs/API_SPECIFICATION.md` is the contract source. Do not invent endpoints or fields.
- If a contract is missing, create a proposal and ask the backend owner to approve it before integrating.
- Keep a handoff in `prompts/ANTIGRAVITY_HANDOFF_TEMPLATE.md` or a feature-specific copy.
- Keep frontend changes in the frontend directory unless an explicitly approved shared change is needed.
- Record backend dependencies, expected error states, tests and known blockers.
- Do not modify schema or API contracts unilaterally.
