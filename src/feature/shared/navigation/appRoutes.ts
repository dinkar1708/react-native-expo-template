/**
 * Every route in one place (the role `app_router.dart` plays in the Flutter template).
 * The screens themselves live in `src/app`, one file per route (Expo Router).
 *
 * Use these helpers instead of string literals: `router.push(AppRoutes.users('Search Users'))`.
 */

export interface RouteTarget {
  pathname: string;
  params?: Record<string, string>;
}

export const AppRoutes = {
  splash: '/',
  login: '/login',
  homeWithTabs: '/(tabs)/home',
  home: '/(tabs)/home',
  explore: '/(tabs)/explore',
  profile: '/(tabs)/profile',
  settings: '/settings',
  editProfile: '/edit-profile',
  samples: '/samples',

  users: (title: string): RouteTarget => ({ pathname: '/users', params: { title } }),
  repositories: (title: string): RouteTarget => ({ pathname: '/repositories', params: { title } }),
  counter: (title: string): RouteTarget => ({ pathname: '/counter', params: { title } }),
  navigation: (title: string): RouteTarget => ({ pathname: '/navigation', params: { title } }),
  webview: (title: string, url: string): RouteTarget => ({
    pathname: '/webview',
    params: { title, url },
  }),
  sample: (id: string): RouteTarget => ({ pathname: '/samples/[id]', params: { id } }),
} as const;
