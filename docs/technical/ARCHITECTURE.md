# Architecture

## Layers

```
UI (src/feature/*/views, src/app)
        │ reads state, calls actions
        ▼
State (Zustand stores, TanStack Query hooks)
        │ calls
        ▼
Data (src/data): repositories → ApiClient → axios (interceptors) → network
                 SecureStorageService → expo-secure-store
```

- **Routes** (`src/app`) are one-line files that render a page from `src/feature`. This keeps
  screens testable and independent of the router.
- **Client state** (things only the app knows: session, theme, counter, search text) lives in
  small Zustand stores.
- **Server state** (data from the API) lives in TanStack Query. It gives loading, error,
  caching, retry and pagination for free, so there is no hand-written state class.
- **Data** hides the network behind a `UserRepository` interface. The `mock` flavor swaps in
  `MockUserRepository`.

## Dependency container

`src/core/di/container.ts` is a tiny container that plays the role of Riverpod provider
overrides.

```ts
// data/app_providers/appProviders.ts: default registrations
container.register(
  userRepositoryToken,
  () => new RemoteUserRepository(container.resolve(apiClientToken)),
);

// main/mainMock.ts: a flavor replaces one dependency
overrideProvider(userRepositoryToken, () => new MockUserRepository());

// anywhere in the app or in a test
container.resolve(userRepositoryToken);
```

Instances are created on first use and shared. `sharedMain` resets the container and registers
everything before the first screen renders. Tests register their own fakes (see
`test/feature/RepositoryListPage.test.tsx`).

## Startup

```
index.ts
 ├─ import './src/main/entry'        picks mainDev / mainMock / mainProd from APP_VARIANT
 │     └─ sharedMain(appConfig, overrides)   register providers, init native bridge
 └─ import 'expo-router/entry'       starts the router, renders src/app
```

The order matters: the flavor registers its dependencies before any screen renders.

## Network

`createHttpClient` builds one axios instance with this interceptor chain:

1. **Auth**: adds `Authorization: Bearer <token>`. On a `401` it refreshes the token once and
   retries the request. Parallel `401`s share a single refresh call. If the refresh fails the
   session is cleared and the user is sent to the login screen.
2. **Error**: converts any failure into an `ApiError` with a type (`network`, `timeout`,
   `server`, `unauthorized`, ...) and a safe user message.
3. **Log** (development only): logs requests and responses. Sensitive headers are redacted.

The refresh endpoint in `authInterceptor.ts` is a placeholder (`auth/refresh`). Replace it with
your real endpoint.

`ApiClient` has one method per endpoint (the role Retrofit plays in Flutter).

## Navigation

Expo Router maps files in `src/app` to routes. All route paths are built through
`AppRoutes` in `src/feature/shared/navigation/appRoutes.ts`, so there are no string literals in
screens: `router.push(AppRoutes.users('Search Users'))`.

| Route file                                    | Screen                                               |
| --------------------------------------------- | ---------------------------------------------------- |
| `index.tsx`                                   | Splash (restores the session, then redirects)        |
| `login.tsx`                                   | Login                                                |
| `(tabs)/home`, `explore`, `profile`           | Bottom tabs (guarded: no session redirects to login) |
| `settings`, `edit-profile`                    | Account screens                                      |
| `users`, `repositories`, `counter`, `webview` | Feature screens                                      |
| `navigation/` (`_layout`, `child1`, `child2`) | Nested tab navigator example                         |
| `samples/` (`index`, `[id]`)                  | Training samples                                     |

Typed routes are turned off, because routes are built through `AppRoutes`.

## Flutter to React Native mapping

| Flutter                                       | React Native                                        |
| --------------------------------------------- | --------------------------------------------------- |
| `lib/core`                                    | `src/core`                                          |
| `lib/data`                                    | `src/data`                                          |
| `lib/feature/<name>/{models,providers,views}` | `src/feature/<name>/{models,providers,views}`       |
| `lib/main/*.dart`                             | `src/main/*.ts`                                     |
| `lib/samples`                                 | `src/samples`                                       |
| Riverpod `Notifier`                           | Zustand store                                       |
| Riverpod `AsyncNotifier`                      | TanStack Query hook                                 |
| `ProviderScope(overrides: ...)`               | `container.override(...)` in the flavor entry point |
| Dio interceptors                              | axios interceptors                                  |
| Retrofit `@GET`                               | `ApiClient` method                                  |
| `envied`                                      | `app.config.ts` obfuscation + `expo-constants`      |
| `flutter_secure_storage`                      | `expo-secure-store`                                 |
| MethodChannel                                 | local Expo module (`modules/native-config`)         |
| AutoRoute                                     | Expo Router                                         |
| Flutter flavors                               | `APP_VARIANT`                                       |

## Deliberate differences from the Flutter template

- The splash screen opens the home tabs directly when a saved session is restored.
- The demo login returns mock tokens, so the session persistence and token flow can be shown.
  Replace `useLogin` with a real API call.
- The mock repository has 25 items (page size 10), so pagination can be tried offline.
- Request logs redact `Authorization`, `api-key` and cookies.
- The Counter button on the second nested tab opens the Counter screen, as its label says.
