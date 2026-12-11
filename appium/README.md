# Appium E2E tests

Python + pytest implementation of the five journeys in [`docs/journeys/`](../docs/journeys/).
Expected values live in `journey_specs.py`; the Maestro flows in `../maestro` cover the same
journeys.

```
appium/
├── conftest.py            driver + `app_session` fixture (fresh start, guest login)
├── journey_specs.py       journey metadata and verification targets
├── pages/
│   ├── base_page.py       locators (testID), waits, back navigation
│   └── app_pages.py       Login, Home, Explore, Profile page objects + AppSession
└── tests/test_user_journeys.py
```

## Run

```bash
cd appium
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

npm install -g appium
appium driver install uiautomator2      # Android
appium driver install xcuitest          # iOS

appium &
pytest                                   # Android
APPIUM_PLATFORM=ios pytest               # iOS
```

Install the dev flavor first (`npm run android` / `npm run ios`). Configuration variables are
listed in the [E2E guide](../docs/testing/E2E_TESTING_GUIDE.md).

React Native `testID` maps to the Android `resource-id` and to the iOS accessibility identifier.
`BasePage.test_id()` picks the right locator for the platform.

These tests have not been run on a device yet.
