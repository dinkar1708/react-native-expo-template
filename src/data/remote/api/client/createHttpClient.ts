import axios, { type AxiosInstance } from 'axios';

import type { SecureStorageService } from '@/data/local/secureStorageService';

import type { ApiConfig } from './apiConfig';
import { installAuthInterceptor } from './authInterceptor';
import { installErrorInterceptor } from './errorInterceptor';
import { installLogInterceptor } from './logInterceptor';

const TIMEOUT_MS = 30_000;

export interface HttpClientOptions {
  config: ApiConfig;
  storage: SecureStorageService;
  onSessionExpired?: () => void;
}

/** Creates the shared HTTP client with timeouts and the interceptor chain. */
export function createHttpClient({
  config,
  storage,
  onSessionExpired,
}: HttpClientOptions): AxiosInstance {
  const http = axios.create({
    baseURL: config.baseUrl,
    timeout: TIMEOUT_MS,
    headers: config.apiKey.length > 0 ? { 'api-key': config.apiKey } : undefined,
  });

  // Order matters. Responses are handled in the order the interceptors are added:
  // 1. Auth: adds the token and handles token refresh.
  // 2. Error: converts failures to ApiError.
  // 3. Logger: logs requests and responses (development only).
  installAuthInterceptor(http, { storage, onSessionExpired });
  installErrorInterceptor(http);
  installLogInterceptor(http);

  return http;
}
