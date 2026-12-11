import type { AxiosInstance } from 'axios';

import { container, createToken } from '@/core/di/container';
import { SecureStorageService } from '@/data/local/secureStorageService';
import { ApiClient } from '@/data/remote/api/client/apiClient';
import { ApiConfig } from '@/data/remote/api/client/apiConfig';
import { createHttpClient } from '@/data/remote/api/client/createHttpClient';
import {
  RemoteUserRepository,
  type UserRepository,
} from '@/data/remote/api/providers/user/userRepository';

/** Dependency tokens (the role Riverpod providers play in the Flutter template). */
export const apiConfigToken = createToken<ApiConfig>('apiConfig');
export const secureStorageToken = createToken<SecureStorageService>('secureStorage');
export const httpClientToken = createToken<AxiosInstance>('httpClient');
export const apiClientToken = createToken<ApiClient>('apiClient');
export const userRepositoryToken = createToken<UserRepository>('userRepository');

/** Callback used when a token refresh fails and the user must log in again. */
let sessionExpiredHandler: (() => void) | undefined;

export function setSessionExpiredHandler(handler: () => void): void {
  sessionExpiredHandler = handler;
}

/** Registers the default data providers. Entry points can override any of them afterwards. */
export function registerAppProviders(apiConfig: ApiConfig): void {
  container.register(apiConfigToken, () => apiConfig);
  container.register(secureStorageToken, () => new SecureStorageService());
  container.register(httpClientToken, () =>
    createHttpClient({
      config: container.resolve(apiConfigToken),
      storage: container.resolve(secureStorageToken),
      onSessionExpired: () => sessionExpiredHandler?.(),
    }),
  );
  container.register(apiClientToken, () => new ApiClient(container.resolve(httpClientToken)));
  container.register(
    userRepositoryToken,
    () => new RemoteUserRepository(container.resolve(apiClientToken)),
  );
}
