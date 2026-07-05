# Security Checklist

Status of each requirement from the enterprise security spec, and where it's implemented.

| Requirement                          | Status                 | Where                                                                                                                                                |
| ------------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Input validation on every form       | ✅ Pattern established | `src/validators/loginSchema.ts` (Zod) + `react-hook-form`                                                                                            |
| Server-side validation               | ⚠️ Client pattern only | Same Zod schema must be re-imported in the API service — not implemented in this frontend-only scaffold                                              |
| Output encoding / XSS prevention     | ✅                     | React/JSX escapes by default; the one `dangerouslySetInnerHTML` use (JSON-LD in `app/page.tsx`) is static, non-user-supplied data                    |
| CSRF                                 | ✅ Pattern established | SameSite cookies for the refresh token (set server-side, not in this repo)                                                                           |
| SQL / NoSQL injection                | N/A here               | Backend concern — parameterized queries / ORM-only access, per the architecture doc §8b                                                              |
| SVG injection                        | ⚠️ Not yet implemented | User-uploaded SVGs (e.g. vendor logos) must be sanitized server-side (strip `<script>`, `on*` handlers) before storage — flag for the upload service |
| Secure file upload validation        | ⚠️ Not yet implemented | Needs MIME-type allow-list + magic-byte checking server-side, not just extension checking                                                            |
| Content Security Policy              | ✅                     | `next.config.js` `securityHeaders`                                                                                                                   |
| Strict Content-Type headers          | ✅                     | `next.config.js` (`X-Content-Type-Options: nosniff`)                                                                                                 |
| Secure / httpOnly / SameSite cookies | ✅ Pattern established | Refresh token is never touched by JS (`authService.ts` comment); access token lives in memory (Zustand, not persisted)                               |
| Rate limiting                        | N/A here               | API gateway concern (architecture doc §8b)                                                                                                           |
| API authentication                   | ✅                     | `apiClient.ts` request interceptor attaches JWT                                                                                                      |
| RBAC                                 | ⚠️ Types only          | `UserRole` defined in `types/user.types.ts`; route-guarding by role not yet implemented in `middleware.ts`                                           |
| JWT with refresh tokens              | ✅                     | `apiClient.ts` response interceptor + `authService.ts`                                                                                               |
| Secure password hashing              | N/A here               | Backend concern (bcrypt/argon2)                                                                                                                      |
| Environment variable protection      | ✅                     | `config/env.ts` is the only file allowed to read `process.env`; `.env.example` documents required vars without real secrets                          |
| Secrets management                   | ⚠️ Convention only     | `.env.local` is gitignored; production secrets should come from a vault (AWS Secrets Manager / Vault), not `.env` files                              |
| Audit logging                        | N/A here               | Backend/admin-service concern                                                                                                                        |
| Security headers                     | ✅                     | `next.config.js`                                                                                                                                     |
| File size / MIME validation          | ⚠️ Not yet implemented | Same upload-service gap as SVG sanitization above                                                                                                    |
| Session timeout / auto-logout        | ✅                     | `hooks/useIdleTimeout.ts`                                                                                                                            |
| Secure API error handling            | ✅                     | `apiClient.ts` `normalizeApiError` strips internal error detail before it reaches the UI                                                             |
| Dependency vulnerability scanning    | ✅                     | `npm audit` in CI (`.github/workflows/ci.yml`)                                                                                                       |
| HTTPS enforcement                    | ✅                     | `Strict-Transport-Security` header in `next.config.js`                                                                                               |
| CORS configuration                   | N/A here               | Configured on the API gateway, not the Next.js client                                                                                                |
| API throttling                       | N/A here               | API gateway concern                                                                                                                                  |

**Legend**: ✅ implemented in this scaffold · ⚠️ pattern/placeholder only, needs real implementation · N/A here — belongs to a backend service not included in this frontend scaffold.
