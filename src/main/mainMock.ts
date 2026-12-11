import { getEnv } from '@/core/config/env';
import { userRepositoryToken } from '@/data/app_providers/appProviders';
import { MockUserRepository } from '@/data/remote/api/providers/user/mockUserRepository';
import type { AppConfig } from '@/feature/shared/app_flavour/appConfig';

import { overrideProvider, sharedMain } from './sharedMain';

/** Mock flavor: `.env.dev` values, but repositories come from hard-coded data (works offline). */
export function mainMock(): void {
  const env = getEnv();

  const appConfig: AppConfig = {
    // just test with dev
    environment: 'dev',
    apiBaseUrl: env.apiBaseUrl,
    appApiKey: env.apiKey,
    googleMapsApiKey: env.googleMapsApiKey,
    launchTitle: 'Mock',
    initializeCrashlytics: false,
  };

  sharedMain(appConfig, [
    // Override for testing with hard coded data.
    overrideProvider(userRepositoryToken, () => new MockUserRepository()),
  ]);
}
