/** Minimal replacement for `expo-router`, so screens can be rendered without a navigator. */
export const router = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
};

let searchParams: Record<string, string> = {};

/** Sets what `useLocalSearchParams` returns, for example `{ title: 'Users' }`. */
export function setSearchParams(params: Record<string, string>): void {
  searchParams = params;
}

export function resetRouterMock(): void {
  router.push.mockClear();
  router.replace.mockClear();
  router.back.mockClear();
  searchParams = {};
}

export const useRouter = () => router;
export const useLocalSearchParams = () => searchParams;

// Screens use `Stack.Screen` only to set the header, so rendering nothing is fine in tests.
export const Stack = { Screen: () => null };
export const Tabs = { Screen: () => null };
export const Redirect = () => null;
export const Link = () => null;
