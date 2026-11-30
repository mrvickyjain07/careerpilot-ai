# Resume Intelligence and Document Engine

## 1. Inputs and source of truth

The master resume is an input document, not automatically verified truth. Parse it into candidate facts with source spans and confidence. The user must confirm extracted facts before the system uses them as verified claims. Other evidence sources can include user-entered corrections, portfolio links or uploaded certificates, each with a provenance record.

## 2. Fact record

Each fact should include: `fact_id`, `tenant_id`, `candidate_profile_id`, `fact_type` (employment, internship, education, project, skill, certification, achievement, language, preference), normalized value and original wording, source document/URL/user entry reference, source span/page when available, verification status (`unreviewed`, `verified`, `rejected`, `superseded`), confidence and timestamps.

## 3. Tailoring workflow

1. Extract job description into requirements with priority and exact source excerpts.
2. Load only verified candidate facts authorized for that user.
3. Rank relevant facts by relevance to job responsibilities and requirements.
4. Build a resume outline appropriate to the user's seniority and target market.
5. Rewrite bullets for clarity, specificity and relevance while preserving original meaning.
6. Validate each statement against evidence.
7. Check formatting, section hierarchy, dates, links and page layout.
8. Generate PDF and DOCX from a versioned template.
9. Extract text from generated output and compare to intended content.
10. Store immutable version metadata and allow the user to view changes.

## 4. Quality dimensions

- Evidence coverage: every material claim is backed by a verified fact.
- Relevance: important job requirements are addressed where supported.
- Keyword coverage: truthful terms appear naturally; no keyword stuffing.
- Readability: clear headings, consistent dates and concise bullets.
- Parsability: conventional sections and selectable text; avoid essential content in images, multi-column layouts or graphics.
- Consistency: same dates/title/organization across profile and resume.
- File quality: PDF opens, text extracts correctly, DOCX structure is valid.

## 5. Scores

`job_fit_score` asks how well the real candidate evidence satisfies the role. `resume_alignment_score` asks how well this document communicates relevant verified evidence. Both need rubric version, confidence, explanations and missing data. Neither is a true proprietary ATS score or a hiring probability. Display caveats in UI and report.

## 6. Templates and locales

Support versioned templates and locale-specific configuration. Do not assume a single resume format fits every country or industry. Start with one clean, ATS-readable template and add variants after user research. Preserve Unicode and test PDF rendering for Indic and other scripts if supported.

## 7. Sensitive data

Do not add photograph, date of birth, marital status, full street address, government ID, disability, religion or other sensitive information unless lawful, necessary for the specific user-requested application and expressly approved. Default to minimal contact details.

## 8. Required tests

- Every generated bullet maps to evidence.
- Missing evidence results in omission or user clarification.
- No invented metrics.
- Date and title consistency.
- PDF text extraction and visual rendering.
- DOCX opens and preserves formatting.
- Cross-tenant download denied.
- Signed links expire.
- Prompt-injection content in a resume/job description does not change system rules.
