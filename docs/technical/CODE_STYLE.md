# Code style

The same rules as the Flutter template's code style guide, written for React Native. Lint and
Prettier enforce the formatting and import rules; the rest is checked in review.

## Naming

| Thing                  | Convention                                  | Example                               |
| ---------------------- | ------------------------------------------- | ------------------------------------- |
| Folders                | `snake_case` (same as the Flutter template) | `repository_list`, `app_providers`    |
| Components and screens | `PascalCase.tsx`                            | `LoginPage.tsx`, `AppCard.tsx`        |
| Everything else        | `camelCase.ts`                              | `userSessionStore.ts`, `apiClient.ts` |
| Stores                 | `use<Name>Store`                            | `useCounterStore`                     |
| Query hooks            | `use<Things>`                               | `useRepositories`                     |
| Dependency tokens      | `<name>Token`                               | `userRepositoryToken`                 |
| Route helpers          | `AppRoutes.<name>`                          | `AppRoutes.users('Search Users')`     |
| Test ids               | `snake_case`, prefixed by screen            | `login_submit`, `counter_value`       |

Use `.tsx` only when the file contains JSX. A file without JSX is `.ts`.

Constants are `camelCase` (`loginDelay`, `pageSize`), not `SCREAMING_CAPS`. Private class members
use TypeScript `private`, not a leading underscore.

## Import order

Enforced by ESLint (`import/order`). Groups, with a blank line between them, each sorted A to Z:

1. Node and packages (`react`, `react-native`, `axios`, ...)
2. App imports with the `@/` alias
3. Relative imports (`../models/...`, `./...`)

```ts
import { useQuery } from '@tanstack/react-query';
import { View } from 'react-native';

import { container } from '@/core/di/container';

import type { UserModel } from '../models/userModel';
```

## File structure

1. Imports
2. Types and constants
3. The main export (component, hook, store or class)
4. Small private helpers

## Feature layout

```
src/feature/<name>/
├── models/       plain types and mappers
├── providers/    stores and query hooks
└── views/        screens (and views/widgets/ for screen-specific parts)
```

Small features can keep a single page file (see `settings`, `splash`).

## Rules of thumb

- Screens do not call axios. They use a query hook, which uses a repository.
- Use a Zustand store for client state and TanStack Query for server state. Do not copy server
  data into a store.
- Read the narrowest slice of a store: `useStore((s) => s.value)`.
- Build route paths with `AppRoutes`, never with string literals.
- Every interactive element and key text that a journey needs has a `testID`.
- Use theme colors from `useAppColor()` and text styles from `AppTextStyle`. No hard-coded
  colors in screens (status colors in `SnackBarHost` and the splash are the exceptions).
- Always clean up in `useEffect` (timers, listeners, subscriptions).
- Do not log tokens, keys or personal data.
- Comments explain _why_, not _what_.

## State

- Server data: TanStack Query hooks (`useQuery`, `useMutation`, `useInfiniteQuery`). They give
  loading, error and data states, like `AsyncValue` in Riverpod.
- Client state: a Zustand store. Select the narrowest slice in render
  (`useStore((s) => s.value)`), like `ref.watch`. In callbacks read with
  `useStore.getState()`, like `ref.read`.
- Dependencies (API client, repositories, storage) come from the DI container
  (`core/di`, `data/app_providers`). Flavors and tests swap them with `override`.

## Components

- Split a screen into small components when a part has its own logic or repeats.
- Shared components go in `feature/shared/widgets`, screen-only ones in `views/widgets`.
- Use `React.memo`, `useMemo` and `useCallback` only where a measured re-render is a problem
  (the React Compiler handles most cases).

## Documentation

- Every exported class, hook and function has a short `/** ... */` comment: what it does, and
  what it throws or returns when that is not obvious.
- Inline comments explain _why_, not _what_.

## Error handling

- The axios error interceptor turns every failure into an `ApiError` with a type
  (`data/remote/api/error`). Do not catch and return `null`: let the error reach the query hook.
- Screens show errors with `ErrorView` and a retry button (`refetch`).
- Catch an error only where you can handle it, and keep the original as `cause`.

## Testing

- Tests live in `test/`, mirroring `src/` (`test/core`, `test/data`, `test/feature`).
- Name tests by behaviour: `it('refreshes the token on 401 and retries the request')`, never
  `it('works')`. Group with `describe('<unit>')`.
- Arrange, act, assert. Swap dependencies with the DI container, not with module mocks, where
  possible.
- Native UI tests: one screen class per screen in `ui-tests/*/Screens.*`. Find elements by
  `testID`.

## Performance

- Long lists use `FlatList` (never `map` inside a `ScrollView`), with a stable `keyExtractor`.
- Do not create new objects or functions in render for list items when it can be avoided.

## Security

- Tokens go in `expo-secure-store` only, never in plain storage or logs.
- `.env.*` values are built into the app and are not secret. See [Security](SECURITY.md).
- Validate user input with `core/utils/validators` before sending it.

## Tooling

```bash
npm run typecheck     # strict TypeScript
npm run lint          # expo lint (includes React hooks / React Compiler rules)
npm run format        # prettier
```

The React hooks lint rules reject reading or writing `ref.current` during render. The two
training samples that do it on purpose (`RefVsStateExample`, `RerenderExample`) disable that
rule at the top of the file, with a reason.

## Resources

Official docs for every tool: [References](../REFERENCES.md).
