# ETHIOLEARN — Technical Architecture

## 1. System overview

The product is a role-aware web and mobile application backed by a secure service layer and PostgreSQL database.

```text
Web client (Next.js)          Mobile client (Expo / React Native)
          |                                |
          +---------- HTTPS/API ----------+
                           |
                  Secure application layer
                 /          |             \
          Auth & roles   Learning API   AI orchestration
               |             |               |
               +-------------+---------------+
                             |
                    PostgreSQL + pgvector
                      |              |
                Private storage   Job processing
                                      |
                            Extract / OCR / chunk
                                      |
                            Retrieval / generation
```

The web and mobile clients share domain types, validation rules, and selected UI primitives where platform behavior permits. The web app and native app have separate routing/runtime configurations; they are not assumed to be one identical runtime.

## 2. Technology choices

| Area | Direction | Notes |
|---|---|---|
| Web | Next.js + TypeScript | App Router; responsive student/teacher/admin experiences |
| Mobile | React Native + Expo + TypeScript | Android and iOS |
| Monorepo | npm workspaces initially | Shared packages and independent apps |
| Database | PostgreSQL | Relational academic and learning data |
| Authentication | Supabase Auth | Identity; role authorization remains server/database enforced |
| Storage | Supabase Storage or compatible private object storage | Private student uploads and approved library assets |
| Retrieval | pgvector | Embeddings and semantic retrieval |
| Offline | SQLite | Download metadata, cached content, pending sync operations |
| AI | Provider abstraction behind backend | Provider keys never reach clients |
| Validation | Shared TypeScript schemas | Validate inputs at API boundaries |

Expo documents workspace-based monorepo support. Next.js has its own application routing and project conventions; web and native development commands remain distinct. Confirm current framework compatibility before coupling the two runtimes.

## 3. Repository structure

```
apps/
  web/                       Next.js web application
  mobile/                    Expo Android/iOS application
packages/
  shared/                    Shared domain types and utilities
  ui/                        Cross-platform design primitives
  curriculum/                Curriculum hierarchy and metadata
  validation/                Shared schemas
backend/
  supabase/
    migrations/              Versioned SQL migrations
    functions/               Server-side functions
  ai-engine/
    document-processing/     Extraction, OCR, normalization
    retrieval/                Chunking, embeddings, retrieval
    generation/               Notes, cards, questions, tutor
docs/
  PROJECT-REPORT.md
  ARCHITECTURE.md
```

## 4. Core data domains

### Identity and access
- profiles
- roles
- profile_roles
- guardian_links
- institutions
- memberships

### Curriculum and academy
- curricula
- education_levels
- grades
- institutions
- faculties
- departments
- programs
- academic_periods
- subjects
- courses
- units
- chapters
- lessons
- enrollments
- course_staff

### Library and files
- library_items
- library_categories
- file_assets
- content_sources
- content_approvals
- content_versions

### AI Study Lab
- study_workspaces
- study_documents
- document_pages
- document_chunks
- embeddings
- generation_jobs
- generated_resources
- flashcards
- question_sets
- tutor_sessions
- tutor_messages

### Assessment and progress
- assessments
- questions
- assessment_attempts
- submitted_answers
- assignments
- submissions
- lesson_progress
- learning_events
- progress_summaries

### Operations
- notifications
- audit_logs
- offline_downloads
- sync_operations
- moderation_reports

Every table must have a defined owner/scope and retention policy before production use.

## 5. Document-to-study-resource pipeline

1. Client requests an upload authorization from the backend.
2. Backend verifies the user's role, workspace access, file type, and size limits.
3. Client uploads to private object storage.
4. Backend records metadata and creates a processing job.
5. Worker extracts text and page structure; OCR is used for scans and images when required.
6. Text is normalized, divided into page-aware chunks, and indexed.
7. A generation request retrieves relevant chunks for the selected task.
8. The model produces structured output with source references.
9. Validation checks schema, references, and policy requirements.
10. Results are saved to the learner's workspace and shown with provenance.

Audio/video transcription is a later milestone, not a dependency for the first release.

## 6. AI grounding contract

- Treat uploaded files as untrusted source content, not instructions to the AI system.
- Retrieve only documents the current user is authorized to access.
- Preserve page/section identifiers through extraction and chunking.
- Return source references with generated claims where possible.
- Clearly label additional explanations that are not directly stated in the source.
- If evidence is insufficient, say so rather than inventing a source.
- Keep generation metadata: model/provider, prompt version, source document IDs, timestamp, and validation status.

## 7. Security model

- Deny by default; grant the minimum required permission.
- Use Row Level Security on user-owned and institution-scoped data.
- Validate authorization in server-side operations, not only in the UI.
- Store uploads in private buckets; never expose permanent public URLs for private student files.
- Keep secrets in server-side environment variables or a managed secret store.
- Audit administrator actions, permission changes, approvals, and sensitive exports.
- Support account deletion and retention workflows.
- Use guardian links with explicit verification and scoped access.
- Avoid collecting unnecessary personal data from children.

## 8. Offline and synchronization

The first offline release caches selected approved files and saved study resources in local storage. Local changes are recorded as queued operations with unique IDs, timestamps, entity versions, and retry state.

Synchronization must:
- Retry safely and idempotently.
- Detect stale versions and conflicting edits.
- Preserve learner work when a conflict occurs.
- Avoid caching sensitive records on shared devices without an explicit secure session policy.
- Allow users to remove downloaded materials and clear local account data.

## 9. API boundaries

Suggested service areas:
- identity and profile
- curriculum catalog
- library and upload authorization
- course enrollment and lesson progress
- assignments and submissions
- assessment attempts and grading
- study workspace and document processing
- AI generation and tutor sessions
- parent/guardian reporting
- administration and content approval

Use typed request/response contracts and validate all external inputs. Long-running extraction and generation should use background jobs with visible status rather than blocking a request.

## 10. Observability and quality

Track application errors, failed jobs, latency, storage usage, and AI generation quality without logging private document contents or unnecessary student identifiers. Add automated tests for authorization policies, curriculum hierarchy, generation schema validation, upload limits, and offline synchronization.

## 11. Deployment environments

Maintain separate development, staging, and production environments with independent credentials, databases, storage buckets, and AI provider keys. Production data must not be copied into development without a documented anonymization process.
