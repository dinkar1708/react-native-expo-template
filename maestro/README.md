# Maestro E2E tests

Flows for the user journeys in [`docs/journeys/`](../docs/journeys/).
**Keep the docs, these flows and `appium/journey_specs.py` in sync** when a journey changes.

```
docs/journeys/*.md           steps (source of truth)
maestro/journeys/*.yaml      one flow per journey
maestro/subflows/            shared precondition (guest login) and return helpers
appium/journey_specs.py      the same expectations for Appium
```

## Prerequisites

1. Maestro CLI: `curl -Ls "https://get.maestro.mobile.dev" | bash`
2. The **dev** flavor installed on an emulator or simulator (app id
   `com.example.rnexpotemplate.dev`): `npm run android` or `npm run ios`.

## Run

```bash
npm run e2e                                          # every journey
maestro test maestro/journeys/01-guest-onboarding.yaml
maestro test maestro/run_all_journeys.yaml           # chained suite
```

Run journeys one after another, not in parallel on the same device.

## Notes

- Elements are found by React Native `testID` (`id:` in Maestro). The bottom tabs are
  `tab_home`, `tab_explore` and `tab_profile`; the header settings button is `header_settings`.
- `back` works on Android only. On iOS, tap the navigation bar back button instead.
- The snackbar that says "Welcome ..." is waited out in the login subflow, so it does not cover
  the tab bar.
- These flows have not been run on a device yet. See the
  [E2E guide](../docs/testing/E2E_TESTING_GUIDE.md).
