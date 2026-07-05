# Folder Structure

This project follows a feature-oriented, Clean Architecture-inspired layout. The rule of
thumb: **UI stays dumb, logic stays elsewhere.** A component should not know how to fetch
data or which validation rules apply — it receives props and renders.

## Top level

| Folder              | Purpose                                                                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/`           | Static assets served as-is: favicons, robots.txt, sitemap.xml, manifest.json                                                                                                                        |
| `src/assets/`       | Source assets that go through the build pipeline (SCSS partials, source images/icons before optimization)                                                                                           |
| `src/components/`   | Shared, reusable, presentation-only UI — no business logic, no direct API calls                                                                                                                     |
| `src/screens/`      | Feature-level page components (`Home/Home.tsx`, `Login/Login.tsx`, etc.) — framework-agnostic React, imported by route files. Named `screens/` rather than the spec's `pages/` — see below for why. |
| `src/app/`          | Next.js App Router route files — routing, metadata, data-fetching glue only; delegates all actual UI to `src/screens/`                                                                              |
| `src/webconsole/`   | The internal admin/vendor console — deliberately a separate module tree so its bundle is never shipped to the customer-facing app                                                                   |
| `src/layouts/`      | Shared page chrome (header/footer/sidebar composition) reused across multiple routes                                                                                                                |
| `src/hooks/`        | Reusable React hooks (`useDebounce`, `useAuth`, `useIdleTimeout`)                                                                                                                                   |
| `src/services/`     | Domain services that talk to the API layer (`authService.ts`) — the boundary between "business logic" and "how we fetch it"                                                                         |
| `src/api/`          | The single Axios instance (`apiClient.ts`) with interceptors — nothing else should construct its own HTTP client                                                                                    |
| `src/store/`        | Zustand global state slices                                                                                                                                                                         |
| `src/utils/`        | Pure, generic helpers with zero domain knowledge (currency formatting, string helpers)                                                                                                              |
| `src/helpers/`      | Small business-rule functions that are still framework-agnostic (discount math, cart totals)                                                                                                        |
| `src/constants/`    | Route paths, enums, magic-string replacements                                                                                                                                                       |
| `src/config/`       | Typed environment variable access — the only file allowed to read `process.env` directly                                                                                                            |
| `src/localization/` | i18next setup + `locales/*.json` translation resources                                                                                                                                              |
| `src/contexts/`     | React Context providers for cross-cutting concerns that don't fit Zustand (e.g. theme)                                                                                                              |
| `src/validators/`   | Zod schemas — the single source of truth for validation, reused client- and server-side                                                                                                             |
| `src/types/`        | Shared TypeScript types/interfaces                                                                                                                                                                  |
| `src/styles/`       | Design tokens (`tokens.scss`) and global styles                                                                                                                                                     |
| `src/tests/`        | Cross-cutting test utilities (custom render functions, mock factories) — component-specific tests live next to the component itself                                                                 |

## Component anatomy

Every component in `src/components/` follows the same seven-file shape (see
`src/components/Buttons/Button/` for a complete reference implementation):

```text
ComponentName/
├── ComponentName.tsx          # the component itself — JSX only, no business logic
├── ComponentName.module.scss  # CSS Modules, imports design tokens
├── ComponentName.test.tsx     # unit + accessibility assertions
├── ComponentName.types.ts     # prop types, extending native element attrs where relevant
├── ComponentName.constants.ts # default prop values, magic numbers
├── ComponentName.utils.ts     # pure helper functions (testable independent of React)
└── index.ts                   # barrel export — consumers import from the folder, not the file
```

## Why `screens/` AND `app/` both exist (and why it's not called `pages/`)

Next.js App Router requires route files to live in `src/app/`. But a route file mixing
routing, data-fetching, AND UI markup becomes hard to unit test and impossible to reuse.
So `src/app/*/page.tsx` files stay thin (metadata + data-fetching + rendering the real
component), and `src/screens/*/ComponentName.tsx` holds the actual page UI as a plain,
testable React component. This mirrors the "keep business logic separate from UI"
principle at the routing layer, not just the component layer.

**Deviation from the original spec:** the brief asked for this folder to be named
`pages/`. That name is reserved by Next.js — any `src/pages/` directory is auto-detected
as the legacy Pages Router, and any file in it that default-exports a component silently
becomes a _real, live route_ at that file path. In this project that turned
`src/pages/Login/Login.tsx` into an actual second, unintended route (in addition to the
real `/login` route in `src/app/login/`), which only surfaced when running a production
build (`next build`), not in dev or in the editor. Renaming it to `src/screens/` removes
the collision while keeping every other convention (component structure, one folder per
screen, imported by a thin route file) exactly as specified.

## Folders scaffolded but intentionally empty

`Common/`, `Layout/`, `Header/`, `Footer/`, `Sidebar/`, `Forms/`, `Cards/`, `Modal/`,
`Loader/`, and most of `src/screens/*` and `src/webconsole/pages/*` exist as placeholders
matching the target structure but don't yet have real implementations — they're scaffolded
so the team can fill them in following the same patterns as `Buttons/Button` and
`screens/Home`, `screens/Login` without inventing new conventions per folder.

(`src/webconsole/pages/*` keeps the `pages` name because it's nested under `webconsole/`,
not at `src/pages/`, so it doesn't collide with Next.js's routing convention — only a
top-level `src/pages/` is special-cased by the framework.)
