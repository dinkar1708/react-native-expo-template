import * as SecureStore from 'expo-secure-store';

/**
 * Secure storage for sensitive data.
 * Backed by the platform secure store:
 *  - Android: Keystore-encrypted shared preferences
 *  - iOS: Keychain (available after first unlock, never migrated to another device)
 */
const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

const AUTH_TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USERNAME_KEY = 'username';
const EMAIL_KEY = 'email';

const ALL_KEYS = [AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, USERNAME_KEY, EMAIL_KEY];

export class SecureStorageService {
  saveAuthToken(token: string): Promise<void> {
    return SecureStore.setItemAsync(AUTH_TOKEN_KEY, token, OPTIONS);
  }

  getAuthToken(): Promise<string | null> {
    return SecureStore.getItemAsync(AUTH_TOKEN_KEY, OPTIONS);
  }

  deleteAuthToken(): Promise<void> {
    return SecureStore.deleteItemAsync(AUTH_TOKEN_KEY, OPTIONS);
  }

  saveRefreshToken(token: string): Promise<void> {
    return SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token, OPTIONS);
  }

  getRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync(REFRESH_TOKEN_KEY, OPTIONS);
  }

  deleteRefreshToken(): Promise<void> {
    return SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY, OPTIONS);
  }

  async saveUserCredentials(params: { username: string; email?: string | null }): Promise<void> {
    await SecureStore.setItemAsync(USERNAME_KEY, params.username, OPTIONS);
    if (params.email) {
      await SecureStore.setItemAsync(EMAIL_KEY, params.email, OPTIONS);
    }
  }

  getUsername(): Promise<string | null> {
    return SecureStore.getItemAsync(USERNAME_KEY, OPTIONS);
  }

  getEmail(): Promise<string | null> {
    return SecureStore.getItemAsync(EMAIL_KEY, OPTIONS);
  }

  /** Clears everything this service stored (SecureStore has no "delete all"). */
  async clearAll(): Promise<void> {
    await Promise.all(ALL_KEYS.map((key) => SecureStore.deleteItemAsync(key, OPTIONS)));
  }

  /** The user is logged in when an auth token is stored. */
  async isLoggedIn(): Promise<boolean> {
    const token = await this.getAuthToken();
    return token != null && token.length > 0;
  }
}
