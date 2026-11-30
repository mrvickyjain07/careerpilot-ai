# Integrations and Job-Source Policy

## 1. Connector contract

Every connector implements a capability declaration and explicit authorization metadata:

```python
class ConnectorCapabilities:
    can_search_jobs: bool
    can_fetch_job_details: bool
    can_receive_job_alerts: bool
    can_prepare_application: bool
    can_submit_application: bool
    can_verify_submission: bool
```

Each connector also declares `source_name`, `access_method`, `terms_review_url`, `terms_reviewed_at`, `authorization_basis`, `allowed_regions`, `rate_limit`, `data_retention`, `attribution_requirement` and `owner/contact`.

A boolean `can_submit_application` must not be enabled merely because an endpoint exists. It requires authorization for this product's use and the specific employer/provider account.

## 2. Source strategy

Prefer, in order:
1. Official public job APIs/feeds and documented partner APIs.
2. Employer-authorized ATS endpoints/credentials.
3. User-forwarded alerts or user-provided job descriptions/URLs.
4. Permitted public pages with terms/robots/rate limits reviewed.
5. Manual handoff to the official application page.

Do not build stealth browser automation or bypass access controls. Browser automation is only for workflows expressly permitted by the source/employer and should be isolated, rate-limited and audited.

## 3. Known integration notes

- Greenhouse public job-board listing data can be read through its documented board API; application submission endpoints may require employer board credentials. Do not assume a candidate-facing app can submit to every employer account.
- Lever posting data and application submission have different permission requirements; submit capability requires appropriate employer/API authorization.
- Ashby job-board data availability does not imply an unrestricted candidate application-submission API.
- LinkedIn and Indeed restrict unauthorized automation. Use user-provided content, permitted partner access or official handoff; do not automate login, scraping or application submission in violation of terms.
- Naukri access/automation terms and supported integration routes must be verified before enabling a connector. Do not assume a public website is permission to crawl or apply.
- Company career pages vary by ATS, employer policy and region. Detect the ATS and use the relevant permitted integration; otherwise hand off.

## 4. Connector lifecycle

1. Research current official docs and terms.
2. Record authorization basis and limitations.
3. Implement discovery separately from submission.
4. Add contract tests against mocked fixtures.
5. Add rate limit, timeout, circuit breaker and retry rules.
6. Store source attribution and retrieval time.
7. Add a kill switch per source and per capability.
8. Require compliance/security review before enabling in production.

## 5. Submission outcome rules

- `submitted`: confirmation evidence received and persisted.
- `submission_failed`: definitive failure returned.
- `submission_unknown`: timeout/connection lost and platform outcome cannot be determined.
- Do not retry `submission_unknown` until an authorized status check or user confirmation rules out a duplicate.
