# Unit and screen testing

Jest (`jest-expo` preset) and React Native Testing Library (v14, async API).

```bash
npm test                  # all tests
npm run test:coverage     # with coverage
npx jest test/data        # one folder
npx jest --watchman=false # if Watchman prints a permissions warning
```

Tests live in `test/` and mirror `src/`:

```
test/
├── setup.ts                    global setup (runs before each test)
├── helpers/
│   ├── secureStoreMock.ts      in-memory expo-secure-store
│   ├── expoRouterMock.tsx      router, search params, Stack/Tabs stubs
│   └── renderScreen.tsx        render with query client + safe area providers
├── core/                       validators, obfuscation + env, container
├── data/                       error handler, mock repository, auth interceptor
└── feature/                    stores, helpers, and screen tests
```

## What the global setup does

`test/setup.ts` mocks `expo-secure-store` and `expo-router`, and before every test it clears the
fake secure store, resets the router mock and resets the dependency container. Tests that need
providers register them themselves.

## Patterns

### Pure logic

```ts
expect(Validators.validateEmail('a@b')).not.toBeNull();
```

### Zustand stores

Call actions through `getState()` and assert on `getState()`. Reset the store in `beforeEach`.

```ts
useCounterStore.getState().increment();
expect(useCounterStore.getState().value).toBe(1);
```

### Screens

```tsx
await renderScreen(<CounterPage />);
await fireEvent.press(screen.getByTestId('counter_increment'));
expect(screen.getByTestId('counter_value')).toHaveTextContent('1');
```

React Native Testing Library 14 is async: `await` `render`, `fireEvent` and `renderHook`.

### Replacing a dependency (the Riverpod override equivalent)

```tsx
container.register(userRepositoryToken, () => new MockUserRepository());
await renderScreen(<RepositoryListPage />);
```

Or register a hand-written fake with `jest.fn()` to check the arguments and to force errors.

### HTTP and interceptors

Set `axios.defaults.adapter` to a fake adapter before creating the client. This is how
`test/data/authInterceptor.test.ts` checks token refresh, including parallel `401`s sharing a
single refresh call. Restore the adapter in `afterEach`.

### Server-state timers

TanStack Query keeps garbage-collection timers, which can stop Jest from exiting. `renderScreen`
sets `gcTime: 0` and clears every query client after each test. Use it for screen tests.

## Not covered

Native code, real navigation transitions, the WebView and real network calls. The end-to-end
journeys ([E2E guide](E2E_TESTING_GUIDE.md)) cover the running app.
