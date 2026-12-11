import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import type { ConfigContext, ExpoConfig } from 'expo/config';
import { parse } from 'dotenv';

import { obfuscateRecord } from './src/core/config/obfuscation.js';

/**
 * Dynamic Expo config. `app.json` holds the static values, this file adds everything that
 * depends on the variant:
 *
 *   APP_VARIANT=dev   -> .env.dev,  app id suffix ".dev"
 *   APP_VARIANT=mock  -> .env.dev,  app id suffix ".dev", hard-coded repository data
 *   APP_VARIANT=prod  -> .env.prod, release app id
 *
 * It is the React Native counterpart of the three Flutter entry points
 * (main_dev, main_mock_development, main_prod).
 */

type AppVariant = 'dev' | 'mock' | 'prod';

const REQUIRED_KEYS = ['API_BASE_URL', 'API_KEY', 'ENVIRONMENT', 'GOOGLE_MAPS_API_KEY'] as const;

function resolveVariant(): AppVariant {
  const value = process.env.APP_VARIANT;
  return value === 'prod' || value === 'mock' ? value : 'dev';
}

function loadEnv(variant: AppVariant): Record<string, string> {
  const root = __dirname;
  const preferred = path.join(root, variant === 'prod' ? '.env.prod' : '.env.dev');
  const fallback = path.join(root, '.env.example');

  let file = preferred;
  if (!existsSync(preferred)) {
    // Never build a release with the placeholder values from .env.example.
    if (variant === 'prod') {
      throw new Error(
        `${path.basename(preferred)} not found. Run: cp .env.example .env.prod and fill in real values.`,
      );
    }
    console.warn(
      `[app.config] ${path.basename(preferred)} not found, using .env.example. ` +
        `Run: cp .env.example ${path.basename(preferred)}`,
    );
    file = fallback;
  }

  const values = parse(readFileSync(file));
  for (const key of REQUIRED_KEYS) {
    if (values[key] === undefined) {
      throw new Error(`${path.basename(file)} is missing required key ${key}`);
    }
  }
  return values;
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const variant = resolveVariant();
  const isProd = variant === 'prod';
  const idSuffix = isProd ? '' : '.dev';
  const launchTitle = variant.charAt(0).toUpperCase() + variant.slice(1);

  const env = loadEnv(variant);
  // A new random key for every build, like envied does when it generates code.
  const obfuscated = obfuscateRecord(env, randomBytes(16).toString('hex'));

  return {
    ...config,
    name: isProd
      ? (config.name ?? 'RN Expo Template')
      : `${config.name ?? 'RN Expo Template'} (${launchTitle})`,
    slug: config.slug ?? 'rn-expo-template',
    ios: {
      ...config.ios,
      bundleIdentifier: `${config.ios?.bundleIdentifier ?? 'com.example.rnexpotemplate'}${idSuffix}`,
    },
    android: {
      ...config.android,
      package: `${config.android?.package ?? 'com.example.rnexpotemplate'}${idSuffix}`,
    },
    extra: {
      ...config.extra,
      appVariant: variant,
      launchTitle,
      env: obfuscated,
    },
    // The UI test sources are only added to dev and mock builds, never to the release build.
    plugins: [...(config.plugins ?? []), ...(isProd ? [] : ['./plugins/withUiTests.js'])],
  };
};
