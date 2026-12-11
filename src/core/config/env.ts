import Constants from 'expo-constants';

import { deobfuscateRecord, type ObfuscatedRecord } from './obfuscation';

export type AppVariant = 'dev' | 'mock' | 'prod';

export interface EnvValues {
  apiBaseUrl: string;
  apiKey: string;
  environment: string;
  googleMapsApiKey: string;
}

type Extra = Record<string, unknown> | null | undefined;

/**
 * Decodes the environment values that `app.config.ts` put into the Expo config `extra`.
 * The values come from `.env.dev` or `.env.prod` and are obfuscated at build time.
 */
export function parseEnv(extra: Extra): EnvValues {
  const obfuscated = extra?.env as ObfuscatedRecord | undefined;
  if (!obfuscated || !obfuscated.values || !obfuscated.key) {
    throw new Error(
      'Environment values are missing. Make sure app.config.ts is used and .env.dev / .env.prod exist.',
    );
  }
  const raw = deobfuscateRecord(obfuscated);
  return {
    apiBaseUrl: raw.API_BASE_URL ?? '',
    apiKey: raw.API_KEY ?? '',
    environment: raw.ENVIRONMENT ?? '',
    googleMapsApiKey: raw.GOOGLE_MAPS_API_KEY ?? '',
  };
}

export function parseAppVariant(extra: Extra): AppVariant {
  const variant = extra?.appVariant;
  return variant === 'prod' || variant === 'mock' ? variant : 'dev';
}

function currentExtra(): Extra {
  return Constants.expoConfig?.extra as Extra;
}

let cachedEnv: EnvValues | undefined;

/** Environment values for the running build (decoded once). */
export function getEnv(): EnvValues {
  cachedEnv ??= parseEnv(currentExtra());
  return cachedEnv;
}

/** The variant (dev, mock or prod) the app was built with. */
export function getAppVariant(): AppVariant {
  return parseAppVariant(currentExtra());
}
