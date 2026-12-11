# CI/CD pipeline

`.github/workflows/build.yml` runs on every push and pull request to `main`:

1. Set up Node 22 (with the npm cache)
2. Create dummy `.env.dev` and `.env.prod` files
3. `npm ci`
4. `npm run typecheck`
5. `npm run lint`
6. `npx expo config` for the `dev`, `mock` and `prod` variants (catches broken config and
   missing env keys)
7. `npm test -- --ci`

The dummy env values are placeholders. When you build real releases, store the values as GitHub
Secrets (for example `DEV_API_KEY`, `PROD_API_KEY`, `MAPS_API_KEY`) and write them into the env
files in that step.

## Native UI tests

`.github/workflows/ui-tests.yml` runs on every push and pull request to `main`, and by hand
(`workflow_dispatch`). Both jobs use the `mock` variant, so they need no network or real API.

- **Android** (Ubuntu): `expo prebuild`, a Gradle debug build of the app and the tests, then
  `npm run test:ui:android` on an API 34 emulator.
- **iOS** (macOS): `expo prebuild`, `pod install`, boots an iPhone simulator, then
  `scripts/run-ios-ui-tests.sh`.

Screenshots and logs are uploaded as the `ui-test-output` artifact (kept 14 days).

## Not in the pipeline yet

- Release builds. Add EAS Build (`eas.json` already has `dev`, `mock` and `prod` profiles with
  `APP_VARIANT`).
- The Maestro and Appium journeys.
