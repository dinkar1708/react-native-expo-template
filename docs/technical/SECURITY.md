# Security

## What is stored where

| Data                                       | Where                        | Notes                                                                                                                   |
| ------------------------------------------ | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Auth token, refresh token, username, email | `expo-secure-store`          | iOS Keychain (`AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY`: never moved to another device), Android Keystore-encrypted storage |
| Theme, counter, search text                | memory only                  | Lost on restart on purpose                                                                                              |
| Env values (API URL, keys)                 | Obfuscated in the app config | See below                                                                                                               |

Guest sessions are never written to secure storage.

## Environment values are obfuscated, not encrypted

`app.config.ts` XOR-obfuscates the `.env.*` values with a random per-build key, so they do not
appear as plain strings in the config or the JavaScript bundle. The key ships in the same app,
so anyone with the app file and some time can recover the values.

Rules:

- Never put server-side secrets, signing keys or admin credentials in `.env.*`.
- Treat everything in the app as public. Restrict client keys on the provider side (for example
  restrict a maps key to your bundle id / package name).
- Real security comes from the backend: short-lived tokens, per-user authorization, rate limits.

## Network

- The auth interceptor adds the token only through the shared axios client.
- On `401` the token is refreshed once; if that fails the session and the stored tokens are
  cleared and the user is sent to the login screen.
- Dev-only request logging redacts `Authorization`, `api-key`, `cookie` and `set-cookie`.
- The WebView screen only opens `http(s)` URLs (`isAllowedWebUrl`) and keeps navigation inside
  `http(s)` pages.
- Production API URLs should be `https`.

## Logging

`core/utils/logger.ts` prints `debug` and `info` only in development builds. `warn` and `error`
always print, so never log tokens, keys or personal data. `NativeBridge` does not log the
Google Maps key.

## Before you ship

- [ ] Replace the demo login (`useLogin`) and the refresh endpoint with your real backend.
- [ ] Use `.env.prod` with real, restricted client keys; keep it out of git.
- [ ] Set your own bundle id / package name and signing configuration.
- [ ] Review `app.json` (`allowBackup` is already `false` on Android).
- [ ] Decide whether the Maestro/Appium ids (`testID`) are acceptable in a release build.
