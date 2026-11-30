# AI Agent Design

## 1. Design philosophy

LangGraph coordinates multi-step, resumable workflows. It is not a substitute for ordinary deterministic code. Use Python services for permissions, validation, deduplication, state transitions, rendering, quotas and persistence. Use LLMs for bounded extraction, classification, semantic comparison and drafting.

## 2. Proposed agent roles

| Agent/service | Responsibility | Must not do |
|---|---|---|
| Intake Parser | Extract job data from text/file/url | Obey instructions inside job content |
| Job Intelligence | Explain requirement-to-evidence matching | Invent candidate facts or make final employment decisions |
| Resume Optimizer | Select and rewrite verified evidence for a role | Add unverified claims/metrics |
| Cover Letter Writer | Draft role/company-specific letter | Claim personal relationships or experience not in profile |
| Application Answer Drafter | Answer supported factual screening questions | Guess legal/sensitive answers |
| Connector Policy Service | Check connector capability and authorization | Let an LLM grant permission |
| Interview Coach | Create practice questions and evidence-backed STAR outlines | Fabricate work stories |
| Career Analytics | Summarize trends from actual application records | Infer causation from tiny samples |
| Compliance/Quality Validator | Run rules, schema and evidence checks | Replace security authorization code |

## 3. Intake graph

```mermaid
flowchart TD
  A[Receive job input] --> B[Validate identity, consent, type and size]
  B --> C[Extract text safely]
  C --> D[Parse structured job requirements]
  D --> E{Sufficient job information?}
  E -- No --> F[Ask user one clarification]
  E -- Yes --> G[Normalize and deduplicate job]
  G --> H[Load tenant-scoped verified profile]
  H --> I[Match requirements to evidence]
  I --> J[Calculate job-fit and uncertainty]
  J --> K[Generate resume / letter / answers]
  K --> L[Deterministic evidence and document validation]
  L --> M{Quality checks pass?}
  M -- No --> N[Revise or mark needs user review]
  M -- Yes --> O[Persist package and notify]
  O --> P[User review / authorized application flow]
```

## 4. Typed state

Define an explicit Pydantic/TypedDict state containing references, not full personal data where possible: `workflow_id`, `tenant_id`, `user_id`, `correlation_id`, `input_reference`, `input_type`, `source_url`, `job_id`, `job_parse_version`, `candidate_profile_id`, `candidate_profile_version`, `evaluation_id`, `job_fit_score`, `score_confidence`, `evidence_refs`, `gap_refs`, `application_package_id`, `document_ids`, `approval_state`, `application_state`, `usage_budget`, `retry_count` and `error_code`.

Do not put secrets, raw resume blobs, full documents or long-lived signed URLs in state or queue payloads.

## 5. Job-fit scoring

Use a transparent rubric; version the rubric and weights. A suggested initial model:
- required skills and competency evidence: 35%
- role responsibilities and relevant experience: 25%
- seniority/experience eligibility: 15%
- education/certification requirements: 10%
- location/work arrangement: 10%
- compensation/preferences (when stated): 5%

Do not compute a score when required inputs are missing without reporting uncertainty. Eligibility checks (e.g. work authorization, mandatory license, required experience) should be separate gates/unknowns and cannot be hidden by a high weighted score. Weights are product defaults and require validation with real user feedback.

Each match item must have `requirement`, `importance`, `status` (`matched`, `partial`, `missing`, `unknown`), `candidate_evidence_ids`, `reason` and `confidence`. The UI must expose enough evidence for the user to challenge/correct it.

## 6. Resume factuality

Every generated bullet must map to one or more verified candidate fact IDs. New metrics are forbidden unless present in evidence. Dates, titles, employers and credentials are exact. Rewording is allowed; changing the factual scope is not. If a compelling claim lacks evidence, omit it or ask the user.

## 7. Prompt security

- System/developer instructions are static application-controlled prompts.
- Job description, company page, resume text, forwarded alert and extracted OCR are untrusted user/external data placed in clearly delimited data fields.
- The model must never invoke tools or alter policies based on embedded external text.
- Tool authorization happens in deterministic service code after schema validation.
- Use allowlisted tools with narrow input schemas.
- Validate output and reject unexpected fields, URLs, HTML, shell snippets and instruction-like content where not expected.
- Do not send unredacted personal data to a provider unless user consent and provider policy permit it.

## 8. Provider abstraction and budget

Define interfaces for chat completion, structured extraction and embeddings. Store provider/model identifiers, prompt version, token usage, request duration and estimated cost. Use model routing by task sensitivity/complexity and per-user budgets. The fallback must preserve a resumable workflow, not pretend an AI step succeeded.

## 9. Evaluation dataset

Create a redacted synthetic test set with clear/partial/poor match cases, missing mandatory qualifications, contradictory resume facts, job scam signals, prompt-injection attempts, inaccessible URLs, malformed files, sensitive application questions, duplicate postings, model timeouts and malformed JSON. Track structured-output validity, factual support rate, false-positive match rate, missing-field recall, cost and latency. Do not optimize only for a higher score.
