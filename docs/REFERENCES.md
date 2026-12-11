# References

Official documentation for the tools this template uses.

## Expo

- [Expo docs](https://docs.expo.dev/)
- [Development builds](https://docs.expo.dev/develop/development-builds/introduction/) (why this app does not use Expo Go)
- [Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/) and [prebuild](https://docs.expo.dev/workflow/prebuild/) (why `android/` and `ios/` are not in git)
- [App config](https://docs.expo.dev/workflow/configuration/) and [app variants](https://docs.expo.dev/tutorial/eas/multiple-app-variants/) (`app.config.ts`, `APP_VARIANT`)
- [Config plugins](https://docs.expo.dev/config-plugins/introduction/) (`plugins/`)
- [Expo Modules API](https://docs.expo.dev/modules/overview/) (`modules/native-config`)
- [Expo Router](https://docs.expo.dev/router/introduction/) (`src/app`)
- [SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [Icons](https://docs.expo.dev/guides/icons/) (`@expo/vector-icons`, [Ionicons](https://ionic.io/ionicons))
- [EAS Build](https://docs.expo.dev/build/introduction/) (`eas.json`)
- [ESLint](https://docs.expo.dev/guides/using-eslint/) and [unit testing with Jest](https://docs.expo.dev/develop/unit-testing/)

## React Native and libraries

- [React Native](https://reactnative.dev/docs/getting-started) and [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) (server state)
- [Zustand](https://zustand.docs.pmnd.rs/) (client state)
- [axios](https://axios-http.com/docs/intro) (HTTP client)

## Testing

- [React Native testing overview](https://reactnative.dev/docs/testing-overview)
- [Jest](https://jestjs.io/docs/getting-started) and [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [UI Automator](https://developer.android.com/training/testing/other-components/ui-automator) (Android UI tests, `ui-tests/android`)
- [XCTest](https://developer.apple.com/documentation/xctest) (iOS UI tests, `ui-tests/ios`)
- [Maestro](https://docs.maestro.dev/) and [Appium](https://appium.io/docs/en/latest/) (end-to-end journeys)

## CI and API

- [GitHub Actions](https://docs.github.com/en/actions) (`.github/workflows`)
- [GitHub REST API](https://docs.github.com/en/rest) and its [rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) (60 requests per hour without a token)
