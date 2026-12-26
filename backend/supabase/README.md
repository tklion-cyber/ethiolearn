# Supabase backend

This directory will contain versioned SQL migrations, local Supabase configuration, and Edge Functions.

Planned first migrations:
1. Profiles and role assignments.
2. Curriculum catalog tables.
3. Private study workspaces and document metadata.
4. Library metadata and content provenance.
5. Row Level Security policies and authorization tests.

Do not put service-role keys or other secrets in this repository. Create separate development, staging, and production Supabase projects. Apply schema changes through reviewed migrations, not manual production edits.
