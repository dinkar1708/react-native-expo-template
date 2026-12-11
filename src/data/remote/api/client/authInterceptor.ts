import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

import type { SecureStorageService } from '@/data/local/secureStorageService';

import { ApiPath } from './apiConstants';

type RetriableRequest = InternalAxiosRequestConfig & { _retried?: boolean };

declare module 'axios' {
  interface AxiosRequestConfig {
    /**
     * Public endpoint: send no auth token and do not refresh on 401. Use it for APIs that need no
     * login (a token they do not know makes them answer 401).
     */
    skipAuth?: boolean;
  }
}

export interface AuthInterceptorOptions {
  storage: SecureStorageService;
  /** Called when the session can no longer be refreshed, so the app can send the user to login. */
  onSessionExpired?: () => void;
}

/**
 * Adds the auth token to every request and, on a 401 response, refreshes the token once and
 * retries the original request.
 */
export function installAuthInterceptor(http: AxiosInstance, options: AuthInterceptorOptions): void {
  const { storage, onSessionExpired } = options;

  // Several requests can fail with 401 at the same time. They share one refresh call.
  let refreshInFlight: Promise<string | null> | undefined;

  async function refreshToken(refresh: string): Promise<string | null> {
    // A plain client: the refresh call must not go through these interceptors.
    const plain = axios.create({ baseURL: http.defaults.baseURL, timeout: http.defaults.timeout });
    // TODO: replace with your real refresh endpoint.
    const response = await plain.post(ApiPath.refreshToken, { refresh_token: refresh });
    const data = response.data as { access_token?: string; refresh_token?: string };
    if (data.refresh_token) {
      await storage.saveRefreshToken(data.refresh_token);
    }
    return data.access_token ?? null;
  }

  async function expireSession(): Promise<void> {
    await storage.clearAll();
    onSessionExpired?.();
  }

  http.interceptors.request.use(async (config) => {
    if (config.skipAuth) {
      return config;
    }
    const token = await storage.getAuthToken();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  });

  http.interceptors.response.use(undefined, async (error: AxiosError) => {
    const original = error.config as RetriableRequest | undefined;
    if (error.response?.status !== 401 || !original || original._retried || original.skipAuth) {
      return Promise.reject(error);
    }
    original._retried = true;

    const refresh = await storage.getRefreshToken();
    if (!refresh) {
      await expireSession();
      return Promise.reject(error);
    }

    try {
      refreshInFlight ??= refreshToken(refresh).finally(() => {
        refreshInFlight = undefined;
      });
      const newToken = await refreshInFlight;
      if (newToken) {
        await storage.saveAuthToken(newToken);
        original.headers.set('Authorization', `Bearer ${newToken}`);
        return http.request(original);
      }
    } catch {
      await expireSession();
    }
    return Promise.reject(error);
  });
}
