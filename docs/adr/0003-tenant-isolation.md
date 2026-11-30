# ADR 0003: Workspace-Scoped Data and PostgreSQL RLS

- **Status:** Proposed; validate with a proof-of-concept on the chosen hosted Postgres provider.
- **Context:** The product is multi-user and handles private career records and files. Application-only filters are too weak as the sole tenant boundary.
- **Decision:** Every tenant-owned row carries tenant ID; API derives tenant context from authenticated membership; transaction-local DB setting feeds RLS policies; runtime role is not owner and has no bypass. Object downloads require tenant-aware authorization.
- **Consequences:** Requires careful connection-pool transaction handling and testing with the real runtime role. Admin and migration roles must be separate. Shared public job postings are separated from tenant-specific evaluations.
- **Revisit when:** organization/team access, regional data residency or provider constraints require a revised tenant model.
