# ETHIOLEARN — Real-device test plan

## Goal

Validate the same ETHIOLEARN product on two iPhones and two Android phones before any investor presentation or public launch.

## Test devices

Record the exact model, OS version, screen size, available storage, and network conditions for each device.

| Device slot | Platform | Device | OS version | Tester |
|---|---|---|---|---|
| iPhone A | iOS | To be recorded | To be recorded | To be assigned |
| iPhone B | iOS | To be recorded | To be recorded | To be assigned |
| Android A | Android | To be recorded | To be recorded | To be assigned |
| Android B | Android | To be recorded | To be recorded | To be assigned |

## Test passes

### Pass 1 — Interface and navigation
- Sign in and sign out.
- Switch between Home, Homeschool Academy, AI Study Lab, Library, and Progress.
- Confirm all areas remain part of one app and one learner account.
- Check role-appropriate views for student, teacher, parent/guardian, and administrator.
- Check portrait layouts, keyboard behavior, safe areas, scrolling, and touch targets.

### Pass 2 — Academy workflow
- Browse education level, grade/program, subject, unit, chapter, and lesson.
- Open a lesson and its attached resources.
- Save a lesson for offline access.
- Complete a lesson and confirm progress is recorded.
- Submit an assignment and review feedback.

### Pass 3 — AI Study Lab workflow
- Upload a PDF and a scanned note.
- Confirm processing status and error recovery.
- Generate notes, flashcards, multiple-choice questions, true/false questions, short answers, and a mock test.
- Ask the tutor a question about the selected source.
- Verify citations point to the correct page or section.
- Confirm the system distinguishes source content from supplementary explanation and admits when evidence is missing.

### Pass 4 — Shared learning and reporting
- Open a lesson from Academy in Study Lab without re-uploading it.
- Complete a generated quiz and check that the result updates learning progress.
- Confirm teacher views are limited to assigned classes.
- Confirm parent views are limited to linked learners.
- Confirm administrator actions are audited.

### Pass 5 — Offline and recovery
- Download approved resources while online.
- Enable airplane mode and open saved resources.
- Complete an eligible offline activity.
- Reconnect and verify synchronization without duplicate submissions or lost work.
- Test interrupted uploads and interrupted generation jobs.

### Pass 6 — Privacy, security, and accessibility
- Verify one learner cannot access another learner's files or progress.
- Verify private uploads are not publicly accessible.
- Verify role restrictions on direct API requests, not just hidden UI controls.
- Test account logout, session expiry, and shared-device behavior.
- Check readable text, contrast, focus behavior, and screen-reader labels.

## Defect log

For every issue, record: device, OS version, app build, screen, steps to reproduce, expected result, actual result, screenshot/screen recording, severity, and retest status.

## Release gate

Do not call the product beta-ready until all critical and high-severity issues are fixed, the first learner workflow succeeds end-to-end, privacy rules are tested, and the four-device matrix has been completed. Investor materials should describe only verified capabilities.
