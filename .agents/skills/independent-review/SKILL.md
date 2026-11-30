---
name: independent-review
description: Independently review frontend changes and end-to-end user experience for correctness, accessibility, responsiveness and misleading states.
---

1. Read the applicable requirements and inspect the diff.
2. Verify the implementation matches requirements and does not alter unrelated features.
3. Review responsive layout, accessibility, form validation, loading/error behavior and API contract use.
4. Check sensitive data is not exposed in URLs, logs, browser storage or public UI.
5. Check all application states are truthful: draft, prepared, awaiting approval, submitted, rejected, failed and unknown are distinct.
6. Run the relevant tests and report actual output.
7. Return prioritized findings with file/line references and reproduction steps.
