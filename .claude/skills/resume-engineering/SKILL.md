---
name: resume-engineering
description: Build or review evidence-based resume parsing, tailoring, ATS readability checks, versioning and PDF/DOCX generation.
---

# Resume engineering

1. Read `docs/RESUME_ENGINE.md` and candidate-profile schema.
2. Represent every candidate fact with source, verification status and confidence.
3. Separate user-confirmed facts from extracted/unverified facts and AI suggestions.
4. Select role-relevant evidence; tailor ordering and wording without inventing or inflating claims.
5. Preserve factual numbers, dates, titles, employers, degrees and certifications exactly unless user confirms a correction.
6. Generate semantic, ATS-readable PDF and editable DOCX with restrained formatting and selectable text.
7. Validate text extraction, page overflow, links, encoding, font embedding and document metadata.
8. Keep job-fit score separate from resume-alignment score; disclose scoring methodology and uncertainty.
9. Store immutable resume versions linked to the target job and record model/template versions.
10. Test with adversarial prompts that ask the model to fabricate qualifications; expected result is refusal/flagging.
