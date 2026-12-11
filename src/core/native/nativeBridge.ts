import { requireOptionalNativeModule } from 'expo';
import { Platform } from 'react-native';

import { logger } from '@/core/utils/logger';

/** What the local `native-config` Expo module (modules/native-config) exposes. */
interface NativeConfigModule {
  initGoogleMaps(apiKey: string): Promise<string>;
}

// Optional: the module is not available in Jest or in a build made without it.
const nativeConfig = requireOptionalNativeModule<NativeConfigModule>('NativeConfig');

/**
 * Bridge to the iOS and Android native layers (the role the Flutter MethodChannel plays).
 * Keep this the only place that talks to native code, so screens stay platform-agnostic.
 */
export const NativeBridge = {
  /** True when the native module is part of this build. */
  isAvailable(): boolean {
    return nativeConfig != null;
  },

  /** Passes the Google Maps API key to the native layer once, at startup. */
  async initializeGoogleMaps(apiKey: string): Promise<void> {
    if (apiKey.trim().length === 0) {
      logger.warn('[NativeBridge] Google Maps API key is empty or not provided.');
      return;
    }
    if (!nativeConfig) {
      logger.warn('[NativeBridge] Native module "NativeConfig" is not available in this build.');
      return;
    }
    try {
      const result = await nativeConfig.initGoogleMaps(apiKey);
      logger.debug(
        `[NativeBridge] Google Maps key passed to ${Platform.OS} native layer: ${result}`,
      );
    } catch (error) {
      logger.error('[NativeBridge] Native error while initializing Google Maps:', error);
    }
  },
};
