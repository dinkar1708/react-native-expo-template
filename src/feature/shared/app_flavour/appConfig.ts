import { container, createToken } from '@/core/di/container';

export type AppEnvironment = 'dev' | 'prod';

export interface AppConfig {
  launchTitle: string;
  environment: AppEnvironment;
  apiBaseUrl: string;
  appApiKey: string;
  googleMapsApiKey: string;
  initializeCrashlytics: boolean;
}

/** Token for the [AppConfig]. `sharedMain` registers it before the first screen is shown. */
export const appConfigToken = createToken<AppConfig>('appConfig');

export function getAppConfig(): AppConfig {
  return container.resolve(appConfigToken);
}
