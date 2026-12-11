# API list

Base URL comes from `API_BASE_URL` in `.env.dev` / `.env.prod` (default: `https://api.github.com/`).
Headers: `api-key` (when `API_KEY` is not empty) and `Authorization: Bearer <token>` (when
signed in).

| Method | Path                                     | Used by                                    | Code                        |
| ------ | ---------------------------------------- | ------------------------------------------ | --------------------------- |
| GET    | `users/{username}/repos?page=&per_page=` | Repository list (pagination, page size 10) | `ApiClient.getRepositories` |
| POST   | `auth/refresh`                           | Token refresh on `401` (placeholder)       | `authInterceptor.ts`        |

## Not real yet

- **Login** is simulated in `useLogin` (2 second delay, mock tokens). Replace it with your API.
- **Users list** returns two hard-coded users in `useUsers.ts`.
- **`auth/refresh`** is a placeholder path and body (`{ refresh_token }` returning
  `{ access_token, refresh_token }`). Match it to your backend.

## Errors

Every failure becomes an `ApiError` (`src/data/remote/api/error`):

| Cause           | `type`                                    |
| --------------- | ----------------------------------------- |
| No connection   | `network`                                 |
| Timeout         | `timeout`                                 |
| 401 / 403 / 404 | `unauthorized` / `forbidden` / `notFound` |
| other 4xx       | `client`                                  |
| 5xx             | `server`                                  |
| cancelled       | `cancelled`                               |
| anything else   | `unknown`                                 |

`ErrorView` shows an icon, a title, a safe message and a retry button for each type.
