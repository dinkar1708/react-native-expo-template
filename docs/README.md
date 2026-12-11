# RN Expo Template: Documentation

```
docs/
├── README.md                    This file
├── REFERENCES.md                Official docs for every tool used
├── api/API_LIST.md              Endpoints the app calls
├── features/README.md           Every screen and what it demonstrates
├── journeys/                    User journeys (source of truth for the E2E tests)
│   ├── 01-guest-onboarding.md
│   ├── 02-home-features-tour.md
│   ├── 03-bottom-tabs.md
│   ├── 04-explore-discovery.md
│   └── 05-profile-settings.md
├── technical/
│   ├── ARCHITECTURE.md          Layers, state, DI, Flutter mapping
│   ├── ENVIRONMENT_SETUP.md     Flavors, .env files, running the app
│   ├── SECURITY.md              Tokens, env values, what is and is not secret
│   ├── CODE_STYLE.md            Naming, file layout, rules of thumb
│   └── CI_CD_PIPELINE.md        GitHub Actions
└── testing/
    ├── UNIT_TESTING_GUIDE.md    Jest and React Native Testing Library
    └── E2E_TESTING_GUIDE.md     Native UI tests, Maestro and Appium
```

## Where to start

- New to the project: [Environment setup](technical/ENVIRONMENT_SETUP.md), then
  [Architecture](technical/ARCHITECTURE.md).
- Adding a feature: read [Code style](technical/CODE_STYLE.md) and copy the shape of
  `src/feature/counter` (simple) or `src/feature/repository_list` (API + pagination).
- Adding a training sample: add the component under `src/samples/<level>/` and one entry in
  `src/samples/sampleRegistry.ts`.
- Changing a user flow: update the journey doc, the Maestro flow and the Appium spec together.

## Screenshots

The Flutter template ships screenshots captured by Maestro. This template does not include
them yet. Capture them once the app runs on a device.
