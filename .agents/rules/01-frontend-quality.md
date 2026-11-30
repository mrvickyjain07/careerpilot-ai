# Frontend Quality Rules

- Build mobile-first with Next.js and strict TypeScript.
- Every critical flow must work on narrow phone screens and desktop.
- Provide accessible labels, focus states, keyboard support, readable contrast and semantic markup.
- Implement loading, empty, error, offline, pending, success and unknown states.
- Do not hardcode fake API success. Mark mock data visibly and isolate it from production builds.
- Use documented API contracts and a centralized typed API client.
- Never put LLM keys, service-role keys, bot tokens or storage credentials in browser code.
- “Prepared” does not mean “submitted”; unknown external outcomes must be visible as unknown.
