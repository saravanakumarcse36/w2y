# W2Y — Super App (Web Client)

Food delivery, grocery delivery, and electronics shopping in one account, one cart, one payment.

This repo is a **scaffold**: an enterprise-standard folder structure, tooling
configuration, and one fully-implemented example of each architectural pattern
(component, page, API call, form validation, state slice, hook, i18n, security header).
It is not a complete product — see "What's real vs. scaffolded" below before assuming a
folder full of code exists where there's a placeholder.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in real values
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command                                     | What it does           |
| ------------------------------------------- | ---------------------- |
| `npm run dev`                               | Local dev server       |
| `npm run build`                             | Production build       |
| `npm run lint` / `lint:fix`                 | ESLint                 |
| `npm run format` / `format:check`           | Prettier               |
| `npm run typecheck`                         | `tsc --noEmit`         |
| `npm test` / `test:watch` / `test:coverage` | Jest + Testing Library |
| `npm run test:e2e`                          | Playwright             |

## Documentation

- [`docs/FOLDER_STRUCTURE.md`](docs/FOLDER_STRUCTURE.md) — what lives where, and why
- [`docs/API.md`](docs/API.md) — the API client, retries, token refresh, cancellation
- [`docs/CODING_STANDARDS.md`](docs/CODING_STANDARDS.md) — naming, SOLID/DRY/KISS in practice
- [`docs/SECURITY_CHECKLIST.md`](docs/SECURITY_CHECKLIST.md) — every security requirement, status, and location
- [`docs/SEO_CHECKLIST.md`](docs/SEO_CHECKLIST.md) — same format for SEO
- [`docs/PERFORMANCE_GUIDE.md`](docs/PERFORMANCE_GUIDE.md) — same format for performance
- [`docs/ENV_VARS.md`](docs/ENV_VARS.md) — every environment variable, required/optional, exposed/secret
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — build, deploy, rollout, post-deploy checklist

## What's real vs. scaffolded

**Fully implemented, working patterns** (copy these when building new features):

- `src/components/Buttons/Button/` — the complete 7-file component shape
- `src/api/apiClient.ts` — Axios with auth, retry, token refresh, cancellation
- `src/screens/Login/Login.tsx` — a real form with Zod validation + API submission
- `src/screens/Home/Home.tsx` + `src/app/page.tsx` — the page/route split, plus SEO metadata and JSON-LD
- `src/localization/` — working i18next setup with all 10 required languages wired up
- `src/store/authStore.ts`, `src/hooks/` — state and hook patterns
- `next.config.js`, `.eslintrc.json`, `jest.config.js`, `.github/workflows/ci.yml` — real, working tooling config

**Scaffolded structure, not yet implemented** (folders exist, matching the target
structure, but are empty or near-empty placeholders):

- Most of `src/screens/*` beyond Home and Login (Order, Account, Register, Profile, Settings,
  Contact, Support, FAQ, About, Error)
- `src/webconsole/` (the admin/vendor console) in its entirety
- `src/components/{Common,Layout,Header,Footer,Sidebar,Forms,Cards,Modal,Loader}/`
- Backend concerns referenced in `docs/SECURITY_CHECKLIST.md` as "N/A here" (rate limiting,
  SQL injection prevention, password hashing, audit logging) — those live in the API
  services described in the architecture doc, not this frontend repo

If you want the next feature built out, the fastest path is: point at the pattern file
closest to what you need (e.g. `screens/Login/Login.tsx` for another form, `Button/` for
another shared component) and extend it — don't start from a blank file.
