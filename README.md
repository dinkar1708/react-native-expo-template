# RN Expo Template

A React Native + Expo starter app. It follows the structure of the
[flutter_riverpod_template](https://github.com/dinkar1708/flutter_riverpod_template): same folders,
screens, flavors and test journeys.

- Expo SDK 58, React Native 0.88, React 19, TypeScript (strict)
- Expo Router, development builds, a local Expo module (Swift + Kotlin)
- Zustand (client state), TanStack Query (server state), axios with auth and error interceptors
- Three flavors: `dev`, `mock` (offline data) and `prod`
- Jest tests, native UI tests (UI Automator, XCUITest) in CI, Maestro and Appium journeys
## Demo

The native UI tests running on the `mock` flavor (3/3 passed on both platforms).

### iOS (XCUITest)

https://github.com/user-attachments/assets/27772845-e975-4e60-bfdf-14e44433a88c

<img width="250" alt="guestCanOpenTheDashboard-after-guest-tap" src="https://github.com/user-attachments/assets/1d3e2fd3-4710-4665-8f46-74d20c4a6ed5" />
<img width="250" alt="guestCanOpenTheDashboard" src="https://github.com/user-attachments/assets/fdc0f24f-cc4c-4a55-add3-e32ed8bc5a35" />
<img width="250" alt="signedInUserCanSearchRepositories" src="https://github.com/user-attachments/assets/a484cb40-a15a-4ed2-8f66-ac7ac060356f" />
<img width="250" alt="nativeModuleSampleReturnsAResult-after-guest-tap" src="https://github.com/user-attachments/assets/3881e154-2f14-4425-b660-fa430d3117e9" />
<img width="250" alt="nativeModuleSampleReturnsAResult" src="https://github.com/user-attachments/assets/9dab3ee5-f753-4bbc-b21f-9b3cc4747148" />

### Android (UI Automator)

https://github.com/user-attachments/assets/7836b8f9-e825-47c9-b3fe-e99e7076db08

<img width="250" alt="guestCanOpenTheDashboard" src="https://github.com/user-attachments/assets/c217933f-2e1c-487e-bba9-af2088338c3f" />
<img width="250" alt="signedInUserCanSearchRepositories" src="https://github.com/user-attachments/assets/9aa294e7-01c9-4529-9472-b8cc100f22ec" />
<img width="250" alt="nativeModuleSampleReturnsAResult" src="https://github.com/user-attachments/assets/fa9f7e31-d477-48e8-8b31-24761a750a95" />

## Quick start

```bash
nvm use 22
npm install
cp .env.example .env.dev        # and .env.prod for release builds

npm run ios:mock                # or android:mock: offline data, no setup needed
npm run ios                     # or android: real GitHub API
```

The first run builds the native app (a development build, not Expo Go). After that, `npm start`
is enough for JS changes. `android/` and `ios/` are generated and not in git: change native
settings in `app.config.ts` or a config plugin.

## Flavors

| Command                             | Flavor | Data              | App id                           |
| ----------------------------------- | ------ | ----------------- | -------------------------------- |
| `npm run ios` / `android`           | dev    | real API          | `com.example.rnexpotemplate.dev` |
| `npm run ios:mock` / `android:mock` | mock   | hard-coded        | `com.example.rnexpotemplate.dev` |
| `npm run ios:prod` / `android:prod` | prod   | real API, release | `com.example.rnexpotemplate`     |

## Scripts

| Script                        | What it does                                              |
| ----------------------------- | --------------------------------------------------------- |
| `npm run typecheck`           | TypeScript check                                          |
| `npm run lint`                | ESLint                                                    |
| `npm test`                    | Jest unit and screen tests                                |
| `npm run test:ui:android`     | Android UI tests on the connected emulator or device      |
| `scripts/run-ios-ui-tests.sh` | iOS UI tests on the booted simulator (`IOS_SIMULATOR_ID`) |
| `npm run e2e`                 | Maestro journeys                                          |
| `npm run format`              | Prettier                                                  |

## Project structure

```
src/
├── app/        Expo Router routes
├── core/       config, DI, native bridge, utils
├── data/       API client, repositories (real + mock), secure storage
├── feature/    one folder per screen
├── main/       flavor entry points
└── samples/    training examples
modules/        local Expo module
ui-tests/       native UI tests (Android, iOS)
maestro/  appium/  test/  docs/
```

## Docs

- [Documentation index](docs/README.md): setup, architecture, testing, journeys
- [References](docs/REFERENCES.md): official docs for every tool used

## License

[MIT](LICENSE)
