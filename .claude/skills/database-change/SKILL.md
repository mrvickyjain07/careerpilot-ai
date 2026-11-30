---
name: database-change
description: Design and implement safe PostgreSQL schema changes, tenant-aware queries, RLS policies and Alembic migrations.
---

# Database change

1. Read `docs/DATABASE_SCHEMA.md` and existing migrations/models.
2. Identify tenant-owned versus global catalogue tables.
3. Add tenant ownership, indexes, constraints, foreign keys and deletion behavior explicitly.
4. Ensure RLS is enabled and policies use server-established tenant context; never accept arbitrary tenant IDs from user input.
5. Consider service-role bypass behavior and keep privileged credentials server-side only.
6. Write reversible or safely forward-only migrations with documented backfill and lock considerations.
7. Test both allowed access and cross-tenant denied access using separate identities.
8. Verify transaction boundaries and unique/idempotency constraints.
9. Update ERD/schema docs and migration runbook.
10. Do not run migrations against shared/production databases without explicit approval.
