# ETHIOLEARN mobile testing builds

## Current mobile target

The same Expo application is built for Android and iOS. The Android preview profile produces an installable APK. The iOS preview profile produces an iOS Simulator build; it is useful for simulator validation but cannot be installed on a physical iPhone.

## Build profiles

From the repository root, after signing in to an Expo account and linking the project:

- Android APK: `npx eas-cli build --platform android --profile preview`
- iOS Simulator: `npx eas-cli build --platform ios --profile preview`
- Production Android: `npx eas-cli build --platform android --profile production`
- Production iOS: `npx eas-cli build --platform ios --profile production`

The first EAS build may ask to create/link an Expo project and generate an EAS project ID. Commit the generated `extra.eas.projectId` in the Expo app config only after confirming it belongs to the ETHIOLEARN Expo project.

## Physical iPhone testing without an Apple Developer membership

Use Expo Go for the current managed Expo-compatible preview:

1. Install **Expo Go** from the iPhone App Store.
2. On a development computer, run `npx expo start --tunnel` from the repository root (or the mobile workspace).
3. Scan the QR code using the iPhone camera and open it in Expo Go.

This is a live development preview, not a standalone installable IPA. A physical-device EAS development/internal-distribution build and TestFlight/App Store distribution require Apple Developer signing access. The iOS Simulator build does not require a paid Apple Developer membership.

## Android device preparation

1. Open Settings → About phone and locate Android version. If available, also note the device model.
2. Enable installing apps from the browser/files app only when Android prompts during APK installation.
3. Install the APK from the EAS build page and test the same account flows and navigation as iOS.

## Important current limitations

- Authentication, email verification, Supabase database/storage, curriculum delivery, and AI generation are not connected yet.
- The current mobile app is a functional UI prototype with sample/local state. Do not use real student records or confidential teaching documents.
- The Supabase project connection and migration validation remain required before backend integration.
- Do not distribute publicly until security, privacy, accessibility, and real-device release gates in `docs/DEVICE-TEST-PLAN.md` pass.

## Device test record

Record the iPhone model/iOS version and two Android models/OS versions when available. The first iPhone can be tested through Expo Go while Android APK packaging is prepared.
