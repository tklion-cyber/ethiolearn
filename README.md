# ETHIOLEARN

**An AI-powered Ethiopian learning and homeschooling ecosystem.**

ETHIOLEARN brings structured curriculum learning and AI-assisted studying into one platform for students, teachers, parents/guardians, and administrators.

## Product areas

- **Homeschool Academy:** curriculum-aligned courses, lessons, digital library, assignments, assessments, and progress tracking.
- **AI Study Lab:** source-grounded study notes, summaries, flashcards, practice questions, mock exams, writing support, and an interactive tutor.
- **Insights:** learning progress, performance trends, and recommendations shared through role-appropriate dashboards.
- **Offline learning:** downloadable approved materials and saved study resources with synchronization when connectivity returns.

## Initial scope

The first usable release will support student registration, a curriculum/library foundation, PDF upload, AI-generated study resources, quizzes, and progress tracking. AI generation will run through a secure backend; provider secrets must never be embedded in web or mobile clients.

## Technology direction

- TypeScript across the application
- Web: Next.js
- Mobile: React Native + Expo
- Data and identity: PostgreSQL, Supabase Auth and Storage, with Row Level Security
- Retrieval: PostgreSQL + pgvector
- Offline storage: SQLite with an explicit sync queue
- AI: provider-agnostic server-side orchestration

Exact dependency versions and deployment choices will be pinned during implementation after compatibility checks.

## Repository map

```
apps/
  web/                 Web application
  mobile/              Android and iOS application
packages/
  shared/              Shared types and utilities
  ui/                  Shared design-system components
  curriculum/          Curriculum structures and metadata
  validation/          Shared input validation
backend/
  supabase/            Database migrations and backend functions
  ai-engine/           Document processing, retrieval, generation
docs/
  PROJECT-REPORT.md
  ARCHITECTURE.md
```

## Product principles

1. **Curriculum integrity:** distinguish official/approved curriculum content, teacher-provided material, and AI-generated supplementary explanations.
2. **Source-grounded AI:** show source references where available and clearly disclose uncertainty or missing evidence.
3. **Safety and privacy:** role-scoped access, private files, auditability, age-appropriate experiences, and guardian controls where applicable.
4. **Offline-first essentials:** allow learners to access previously downloaded materials and saved study resources without a connection.
5. **Inclusive access:** design for mobile-first use, constrained connectivity, and future localization into Ethiopian languages.

## Project status

The repository is being initialized. See [Project Report](docs/PROJECT-REPORT.md) and [Architecture](docs/ARCHITECTURE.md) for the product and technical plan.

## Important

This repository is the source of truth for code and technical decisions. Never commit API keys, passwords, access tokens, private student records, or production data.
