import { getEnv } from '@/core/config/env';
import { logger } from '@/core/utils/logger';
import type { AppConfig } from '@/feature/shared/app_flavour/appConfig';

import { sharedMain, type ProviderOverride } from './sharedMain';

/** Development flavor: real API, `.env.dev` values. */
export function mainDev(): void {
  const env = getEnv();
  logger.debug('DEV environment loaded');
  logger.debug('API base URL:', env.apiBaseUrl);

  const appConfig: AppConfig = {
    environment: 'dev',
    apiBaseUrl: env.apiBaseUrl,
    appApiKey: env.apiKey,
    googleMapsApiKey: env.googleMapsApiKey,
    launchTitle: 'Dev',
    initializeCrashlytics: false,
  };

  // Different for each flavor: override any dependency needed for dev.
  const overrides: ProviderOverride[] = [];

  sharedMain(appConfig, overrides);
}
