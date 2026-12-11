/* eslint-disable no-console */

/**
 * Minimal logger (the role `debugPrint` plays in Flutter).
 * `debug` and `info` print only in development builds. `warn` and `error` always print.
 */
export const logger = {
  debug(...args: unknown[]): void {
    if (__DEV__) console.log('[debug]', ...args);
  },
  info(...args: unknown[]): void {
    if (__DEV__) console.info('[info]', ...args);
  },
  warn(...args: unknown[]): void {
    console.warn('[warn]', ...args);
  },
  error(...args: unknown[]): void {
    console.error('[error]', ...args);
  },
};
