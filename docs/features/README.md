# Features

| Feature                   | Folder                             | What it demonstrates                                                              |
| ------------------------- | ---------------------------------- | --------------------------------------------------------------------------------- |
| Splash                    | `feature/splash`                   | Animated start screen, session restore, redirect                                  |
| Login                     | `feature/login`                    | Form validation, `useMutation`, guest / Google / Apple demo flows, secure session |
| Home                      | `feature/home`                     | Bottom tabs, feature cards, auth guard                                            |
| Explore                   | `feature/home/ExplorePage.tsx`     | Cards that open feature screens                                                   |
| Profile                   | `feature/home/ProfilePage.tsx`     | Account menu, logout confirmation, help sheet, version text                       |
| Edit Profile              | `feature/home/EditProfilePage.tsx` | Form with validators, keyboard handling                                           |
| Settings                  | `feature/settings`                 | Dark mode switch, WebView links, delete account                                   |
| Counter                   | `feature/counter`                  | Simplest Zustand store with actions                                               |
| Users (search and filter) | `feature/users`                    | Debounced search, derived list with `select`                                      |
| Repositories              | `feature/repository_list`          | `useInfiniteQuery`, pull to refresh, infinite scroll, error and empty states      |
| Navigation                | `feature/navigation`               | Nested tab navigator inside a pushed screen                                       |
| WebView                   | `feature/webview`                  | Progress bar, reload, URL allow-list                                              |
| Samples                   | `samples`                          | Beginner, intermediate and advanced training examples                             |

## Samples

Open them from Home, "Explore Code Samples". Each is a standalone component with a short intro.

| Level        | Samples                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Beginner     | List keys, lifecycle with `useEffect`, `useRef` vs `useState`, ScrollView vs FlatList, keyboard handling, responsive layout |
| Intermediate | Animations, memory leaks, re-renders (`memo`, `useCallback`), network errors                                                |
| Advanced     | Blocking the JS thread, custom drawing with SVG, native module                                                              |

Add a sample: create the component in `src/samples/<level>/`, then add one entry to
`src/samples/sampleRegistry.ts`. The list screen and the route pick it up automatically.

## Shared building blocks

`AppCard`, `FeatureCard`, `SectionHeader`, `PrimaryButton`, `CommonTextField`, `ErrorView`,
`SharedAppBar` (sets the header title) and `SnackBarHost` / `showSnackBar` (floating messages),
all in `src/feature/shared`.
