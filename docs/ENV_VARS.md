# Environment Variables

Copy `.env.example` to `.env.local` for local development. Real values for staging/production
come from the deployment platform's secret store, never from a committed file.

| Variable                     | Required              | Exposed to browser? | Description                                                              |
| ---------------------------- | --------------------- | ------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_BASE_URL`   | Yes                   | Yes                 | Base URL the API client (`api/apiClient.ts`) targets                     |
| `NEXT_PUBLIC_CDN_URL`        | Yes                   | Yes                 | Base URL for product/menu images                                         |
| `NEXT_PUBLIC_DEFAULT_LOCALE` | No (defaults to `en`) | Yes                 | Initial i18n locale before user preference loads                         |
| `JWT_ACCESS_SECRET`          | Yes (server)          | No                  | Signs short-lived access tokens — backend only                           |
| `JWT_REFRESH_SECRET`         | Yes (server)          | No                  | Signs refresh tokens — backend only                                      |
| `DATABASE_URL`               | Yes (server)          | No                  | Connection string for the primary datastore                              |
| `REDIS_URL`                  | Yes (server)          | No                  | Session/cache store connection                                           |
| `PAYMENT_GATEWAY_SECRET_KEY` | Yes (server)          | No                  | Never log this value; rotate immediately if it appears in any log output |
| `SENTRY_DSN`                 | No                    | No                  | Error tracking — omit to disable                                         |
| `ENABLE_LIVE_CHAT`           | No                    | No                  | Feature flag, read via `config/env.ts` `FEATURE_FLAGS`                   |
| `ENABLE_MULTI_LANGUAGE`      | No                    | No                  | Feature flag, read via `config/env.ts` `FEATURE_FLAGS`                   |

**Rule**: only `src/config/env.ts` reads `process.env` directly. Every other file imports
the typed constant from there — this is what makes it possible to grep for every env var
the app actually uses in one file instead of across the whole codebase.
