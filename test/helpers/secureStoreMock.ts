/** In-memory replacement for `expo-secure-store`, used by every test. */
const store = new Map<string, string>();

export const AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY = 'AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY';

export const setItemAsync = jest.fn(async (key: string, value: string) => {
  store.set(key, value);
});

export const getItemAsync = jest.fn(async (key: string) => store.get(key) ?? null);

export const deleteItemAsync = jest.fn(async (key: string) => {
  store.delete(key);
});

/** Empties the fake store between tests. */
export function resetSecureStore(): void {
  store.clear();
  setItemAsync.mockClear();
  getItemAsync.mockClear();
  deleteItemAsync.mockClear();
}
