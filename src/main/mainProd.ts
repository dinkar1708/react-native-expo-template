import { getEnv } from '@/core/config/env';
import type { AppConfig } from '@/feature/shared/app_flavour/appConfig';

import { sharedMain, type ProviderOverride } from './sharedMain';

/** Production flavor: real API, `.env.prod` values. */
export function mainProd(): void {
  const env = getEnv();

  const appConfig: AppConfig = {
    environment: 'prod',
    apiBaseUrl: env.apiBaseUrl,
    appApiKey: env.apiKey,
    googleMapsApiKey: env.googleMapsApiKey,
    launchTitle: 'Prod',
    initializeCrashlytics: true,
  };

  // Different for each flavor: override any dependency needed for production.
  const overrides: ProviderOverride[] = [];

  sharedMain(appConfig, overrides);
}
