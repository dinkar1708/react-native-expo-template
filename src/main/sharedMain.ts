import { container, type Container, type Token } from '@/core/di/container';
import { NativeBridge } from '@/core/native/nativeBridge';
import { logger } from '@/core/utils/logger';
import { registerAppProviders, setSessionExpiredHandler } from '@/data/app_providers/appProviders';
import { ApiConfig } from '@/data/remote/api/client/apiConfig';
import { appConfigToken, type AppConfig } from '@/feature/shared/app_flavour/appConfig';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';

/** Changes one dependency for a flavor, for example to use hard-coded data. */
export type ProviderOverride = (target: Container) => void;

/** Helper to build a [ProviderOverride] for a token. */
export function overrideProvider<T>(token: Token<T>, factory: () => T): ProviderOverride {
  return (target) => target.override(token, factory);
}

/**
 * Shared startup for every flavor (dev, mock, prod). Registers the app config and the default
 * providers, applies the flavor's overrides, then runs one-time initialization.
 * Call it before the first screen is rendered.
 */
export function sharedMain(appConfig: AppConfig, overrides: ProviderOverride[] = []): void {
  container.reset();
  registerAppProviders(new ApiConfig(appConfig.apiBaseUrl, appConfig.appApiKey));
  container.register(appConfigToken, () => appConfig);
  overrides.forEach((apply) => apply(container));

  // When a token refresh fails, clear the session so the app returns to the login screen.
  setSessionExpiredHandler(() => {
    void useUserSessionStore.getState().logout();
  });

  void init(appConfig);
}

async function init(appConfig: AppConfig): Promise<void> {
  logger.debug('sharedMain launch title', appConfig.launchTitle);
  logger.debug('sharedMain environment', appConfig.environment);
  logger.debug('sharedMain base url', appConfig.apiBaseUrl);

  // Securely pass the Google Maps API key to the native layer.
  if (appConfig.googleMapsApiKey.length > 0) {
    await NativeBridge.initializeGoogleMaps(appConfig.googleMapsApiKey);
  }

  // TODO: initialize others here, for example crash reporting (appConfig.initializeCrashlytics)
  // and screen orientation.
}
