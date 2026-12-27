# ETHIOLEARN onboarding and teacher resource workflow

## Student registration
1. Register with email and password.
2. Verify the email address before continuing.
3. Select an education pathway: High School Preparatory, University, or Master's.
4. Select a field of study or academic program.
5. For preparatory learners, choose Grade 11 or Grade 12. For university and master's learners, choose academic year and semester.
6. Select one or more courses.
7. Open the student dashboard with the selected courses. Course changes must not erase prior learning progress.

## Teacher registration and access
1. Register with email and password and verify the email address.
2. Submit a teacher profile and relevant institution/course assignment details.
3. Keep the account in a pending-review state until an administrator approves it.
4. After approval, open the teacher workspace in the same ETHIOLEARN app. Teacher permissions must be scoped to assigned courses/classes.

## Teacher workspace: both AI workflows
### Grounded student Q&A
- Teachers upload approved source materials to the relevant course/class.
- Student AI questions retrieve relevant passages from those materials.
- Answers cite the source document and page/section where available.
- The tutor distinguishes source-grounded content from supplementary explanation and admits when the uploaded sources do not contain an answer.

### AI-generated teaching resources
- Teachers can request lesson notes, explanations, summaries, flashcards, MCQs, true/false, short-answer and essay questions, fill-in-the-blanks, quizzes and mock exams.
- Generated resources begin as drafts.
- Teachers can review, edit, approve, reject and publish drafts to the intended course/class.
- Students see only resources that have been approved and published for their course/class.

## Content governance and privacy
- Teacher uploads are course-scoped source material. They are not silently used to train or fine-tune a global model.
- Preserve provenance: official curriculum, teacher-provided, or AI-generated supplementary.
- Use private object storage, authenticated access, role-based permissions, row-level security and audit logs.
- Apply file validation, malware scanning, upload limits and retention policies.
- Never expose one teacher's private resources to unrelated classes or students.

## Prototype status
The current mobile screens demonstrate the intended onboarding and teacher workflow only. Email delivery, account verification, teacher approval, secure uploads, document extraction/OCR, retrieval, AI generation, citations, publishing controls and persistent database records require backend implementation. Do not treat prototype interactions or sample data as live services.
