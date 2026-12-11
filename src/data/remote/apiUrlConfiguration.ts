/**
 * Static base URLs per environment. The running app reads its values from the `.env.*` files
 * (see src/core/config/env.ts); these constants are handy defaults for scripts and docs.
 */
export const DevBaseUrl = {
  baseUrl: 'https://api.github.com/', // change dev url here
  appApiKey: 'api key TODO',
} as const;

export const StageBaseUrl = {
  baseUrl: 'https://api.github.com/', // change staging url here
  appApiKey: 'api key TODO',
} as const;

export const ProdBaseUrl = {
  baseUrl: 'https://api.github.com/', // change prod url here
  appApiKey: 'api key TODO',
} as const;
