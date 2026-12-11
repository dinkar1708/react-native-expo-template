# End-to-end testing

Two tools run the same five user journeys from `docs/journeys/`:

- **Maestro** (`maestro/`): short YAML flows, fastest to write and run.
- **Appium** (`appium/`): Python + pytest, for teams that already use Appium.

The native UI tests (`ui-tests/`, UI Automator on Android and XCUITest on iOS) cover three flows: guest login to the
dashboard, sign in and repository search, and the native module call. They run in CI, see
[CI/CD pipeline](../technical/CI_CD_PIPELINE.md#native-ui-tests). Each screen has one class in
`Screens.kt` / `Screens.swift`, with shared helpers in `BaseScreen`.

```
docs/journeys/*.md          human readable steps (source of truth)
maestro/journeys/*.yaml     one flow per journey
appium/journey_specs.py     expected values for the Appium tests
appium/tests/               one test class per journey
```

**Keep the three in sync** when you change a journey.

## Test ids

Every element the journeys use has a React Native `testID`:

- Maestro: `id: "home_welcome_card"` (matches `testID` on both platforms).
- Appium: Android `resource-id`, iOS accessibility identifier. The page objects handle this in
  `appium/pages/base_page.py`.

The bottom tabs have ids `tab_home`, `tab_explore`, `tab_profile`, and the header settings
button is `header_settings`.

## Build an app to test

Build the **dev** flavor (app id `com.example.rnexpotemplate.dev`) and install it on an emulator
or simulator:

```bash
npm run android     # or: npm run ios
```

The journeys sign in as a guest, so they need no backend, and they only check screen titles and
test ids, not API data. For fully offline runs, build the mock flavor (`npm run android:mock`,
same app id): the repository screens then use hard-coded data.

## Maestro

```bash
curl -Ls "https://get.maestro.mobile.dev" | bash

npm run e2e                                          # all journeys
maestro test maestro/journeys/03-bottom-tabs.yaml    # one journey
maestro test maestro/run_all_journeys.yaml           # chained suite
```

The flows use `back` to leave a screen, which Maestro supports on Android only. On iOS, tap the
back button in the navigation bar instead.

## Appium

```bash
cd appium
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
npm install -g appium && appium driver install uiautomator2   # xcuitest for iOS

appium &                                    # start the server
pytest                                      # Android (default)
APPIUM_PLATFORM=ios pytest                  # iOS
pytest -k BottomTabs                        # one journey
```

Environment variables:

| Variable                                        | Default                          |
| ----------------------------------------------- | -------------------------------- |
| `APPIUM_PLATFORM`                               | `android`                        |
| `APPIUM_SERVER_URL`                             | `http://127.0.0.1:4723`          |
| `APPIUM_APP_PACKAGE` / `APPIUM_BUNDLE_ID`       | `com.example.rnexpotemplate.dev` |
| `APPIUM_APP_ACTIVITY`                           | `.MainActivity`                  |
| `APPIUM_APP_PATH`                               | not set (use the installed app)  |
| `APPIUM_DEVICE_NAME`, `APPIUM_PLATFORM_VERSION` | emulator / iPhone 16, 18.0       |

## Status

The journeys were written against the screens' test ids and titles, but they have **not been run
on a device yet**. Expect to adjust waits and iOS back navigation on the first run.
