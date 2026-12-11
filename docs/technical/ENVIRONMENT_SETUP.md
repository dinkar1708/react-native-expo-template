# Environment setup

## Requirements

- Node 22.13 or newer (`nvm use 22`)
- Xcode (iOS) and/or Android Studio with JDK 17 (Android)
- CocoaPods for iOS (`brew install cocoapods`)
- Optional: [Maestro](https://maestro.mobile.dev) and Python 3 for end-to-end tests

## Install

```bash
npm install
cp .env.example .env.dev
cp .env.example .env.prod
```

`.env.dev` and `.env.prod` are git-ignored. If `.env.dev` is missing, `app.config.ts` falls back
to `.env.example` and prints a warning, so a fresh clone still builds. The prod flavor never
falls back: it stops with an error if `.env.prod` is missing, so a release cannot be built
with placeholder values.

## Env file keys

| Key                   | Meaning                                                      |
| --------------------- | ------------------------------------------------------------ |
| `API_BASE_URL`        | Base URL of the API (must end with `/`)                      |
| `API_KEY`             | Sent as the `api-key` header (if not empty)                  |
| `ENVIRONMENT`         | Free text label, for example `dev` or `prod`                 |
| `GOOGLE_MAPS_API_KEY` | Passed to the native layer at startup through `NativeBridge` |

`app.config.ts` fails with a clear message if one of the keys is missing.

## How the values reach the app

1. `app.config.ts` reads `.env.dev` or `.env.prod`, depending on `APP_VARIANT`.
2. It obfuscates the values with a random key (new for every build) and puts them in the Expo
   config `extra`.
3. At runtime `src/core/config/env.ts` reads `Constants.expoConfig.extra`, decodes the values
   and caches them.

This keeps the values out of the app config and bundle as plain strings. It is **obfuscation,
not encryption**. See [Security](SECURITY.md).

## Flavors

`APP_VARIANT` selects the flavor. The npm scripts set it for you.

| Script                                                           | Flavor               |
| ---------------------------------------------------------------- | -------------------- |
| `npm run ios`, `npm run android`, `npm run start:dev`            | dev                  |
| `npm run ios:mock`, `npm run android:mock`, `npm run start:mock` | mock                 |
| `npm run ios:prod`, `npm run android:prod`, `npm run start:prod` | prod (release build) |

dev and mock install side by side with prod, because their app id ends with `.dev` and the app
name has a suffix.

### Switching flavor

The native app embeds the config at prebuild time. After changing the flavor, rebuild with the
matching script (for example `npm run ios:mock`). If native settings look wrong, regenerate:

```bash
npm run prebuild      # expo prebuild --clean
```

## Running

```bash
npm run ios                # build + run the dev flavor on a simulator
npm start                  # JS only, once a dev build is installed
```

## Troubleshooting

| Problem                                           | Fix                                                                                |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `Environment values are missing` at startup       | The app was started without `app.config.ts` values. Use the npm scripts.           |
| `.env.dev not found` warning                      | `cp .env.example .env.dev`                                                         |
| Native module not found (`NativeConfig`)          | Rebuild the native app. The module is optional at runtime, the app logs a warning. |
| Odd native build errors after changing `app.json` | `npm run prebuild`                                                                 |
| Jest prints a Watchman warning                    | Harmless. Run `npx jest --watchman=false`.                                         |
