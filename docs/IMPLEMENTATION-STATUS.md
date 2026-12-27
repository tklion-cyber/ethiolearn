# ETHIOLEARN implementation status

## Live deployment
- Web preview: https://ethiolearn-tklion-cyber.vercel.app
- Vercel project: `ethiolearn`
- Current deployment is a public product preview built from `feat/2027-design-and-foundation`.
- Routes currently built: `/` and `/demo`.
- The preview uses sample data and local component state. It is not yet connected to production authentication, database, document storage, AI processing, or verified curriculum content.

## Implemented in the repository
- Responsive Next.js web preview with role switching for student, teacher, parent, and administrator.
- Expo mobile application shell with role-aware navigation and a student onboarding sequence.
- Student onboarding UI covering email/password entry, verification step preview, pathway selection, field of study, academic year/semester or Grade 11/12, and course selection.
- Teacher workspace preview supporting both intended AI workflows: use teacher uploads as source material for grounded student answers, and generate draft learning resources for teacher review.
- Initial Supabase schema for profiles, roles, curriculum subjects, learning resources, private study workspaces, documents, and generated resources.
- Additional migration for student academic profiles, course selection, teacher approval requests, course assignments, and private teaching uploads.

## Not yet live / requires connected services
1. Supabase project URL and anon key in Vercel and local development.
2. Apply and test migrations in a development Supabase project; confirm RLS behavior with student, teacher, parent, and administrator test accounts.
3. Configure email verification templates and production redirect URLs in Supabase Auth.
4. Implement server-side upload processing, OCR/extraction, chunking, embeddings, retrieval, and source citation.
5. Connect an AI provider through server-side secrets only; add quotas, abuse controls, audit events, and cost limits.
6. Populate curriculum/course catalog from verified, licensed/approved Ethiopian curriculum sources.
7. Complete teacher review/publish flow, parent-child linking, assignment submission, assessment scoring, and reporting.
8. Add real offline downloads and conflict-safe synchronization.
9. Build and distribute Android/iOS test builds; complete the four-device test plan.

## Release gates
- No secrets in source control or client bundles.
- RLS tests prove cross-student and cross-teacher data isolation.
- Teacher publishing requires administrator approval.
- AI outputs show source references and distinguish source content from generated explanation.
- Official curriculum materials have provenance and approval metadata.
- Core student journey passes on two iPhones and two Android devices.
- Production domain, backups, monitoring, privacy notice, and support process are configured.
