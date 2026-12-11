import { create } from 'zustand';

import { container } from '@/core/di/container';
import { secureStorageToken } from '@/data/app_providers/appProviders';

export type LoginMethod = 'email' | 'google' | 'apple' | 'guest';

/** The signed-in user (or guest). */
export interface UserSession {
  username?: string;
  email?: string;
  isGuest: boolean;
  loginMethod: LoginMethod;
  /** JWT for authenticated users. */
  token?: string;
}

export function isAuthenticated(session: UserSession | null): boolean {
  return session != null && !session.isGuest && session.token != null;
}

export interface LoginParams {
  username: string;
  email?: string;
  loginMethod: LoginMethod;
  token?: string;
  refreshToken?: string;
}

interface UserSessionState {
  session: UserSession | null;
  /** `idle` before the first restore, `ready` after the stored session was read. */
  status: 'idle' | 'loading' | 'ready';
  /** Restores the session from secure storage. Call once on app start. */
  restore: () => Promise<void>;
  /** Logs in. Non-guest sessions with a token are saved to secure storage. */
  login: (params: LoginParams) => Promise<void>;
  /** Logs out and clears secure storage. */
  logout: () => Promise<void>;
  updateProfile: (params: { username?: string; email?: string }) => Promise<void>;
  /** Saves a new auth token (after a token refresh). */
  saveToken: (token: string) => Promise<void>;
}

const storage = () => container.resolve(secureStorageToken);

export const useUserSessionStore = create<UserSessionState>()((set, get) => ({
  session: null,
  status: 'idle',

  async restore() {
    set({ status: 'loading' });
    try {
      if (await storage().isLoggedIn()) {
        const [username, email, token] = await Promise.all([
          storage().getUsername(),
          storage().getEmail(),
          storage().getAuthToken(),
        ]);
        if (username) {
          set({
            session: {
              username,
              email: email ?? undefined,
              isGuest: false,
              loginMethod: 'email',
              token: token ?? undefined,
            },
          });
        }
      }
    } finally {
      set({ status: 'ready' });
    }
  },

  async login({ username, email, loginMethod, token, refreshToken }) {
    const session: UserSession = {
      username,
      email,
      isGuest: loginMethod === 'guest',
      loginMethod,
      token,
    };

    if (!session.isGuest && token) {
      await storage().saveAuthToken(token);
      if (refreshToken) {
        await storage().saveRefreshToken(refreshToken);
      }
      await storage().saveUserCredentials({ username, email });
    }
    set({ session, status: 'ready' });
  },

  async logout() {
    await storage().clearAll();
    set({ session: null });
  },

  async updateProfile({ username, email }) {
    const current = get().session;
    if (!current) return;

    const updated: UserSession = {
      ...current,
      username: username ?? current.username,
      email: email ?? current.email,
    };
    if (!updated.isGuest) {
      await storage().saveUserCredentials({
        username: updated.username ?? '',
        email: updated.email,
      });
    }
    set({ session: updated });
  },

  async saveToken(token) {
    await storage().saveAuthToken(token);
    const current = get().session;
    if (current) {
      set({ session: { ...current, token } });
    }
  },
}));
