# Coding Standards

## Naming

- Components: `PascalCase` (`Button.tsx`, `RestaurantCard.tsx`)
- Hooks: `camelCase` prefixed with `use` (`useDebounce.ts`)
- Types/interfaces: `PascalCase`, props interfaces suffixed `Props` (`ButtonProps`)
- Constants: `SCREAMING_SNAKE_CASE` for true constants (`DEFAULT_BUTTON_SIZE` is an exception —
  it's a configured default, not a magic number, so `camelCase`-adjacent naming is fine;
  use judgment, but be consistent within a file)
- Files matching what they export: a file exporting `Button` is named `Button.tsx`, not `index.tsx`,
  so stack traces and IDE tabs are immediately meaningful

## Structure rules (SOLID / DRY / KISS in practice)

- **Single Responsibility**: a component file should not also define its business logic —
  see `Button.tsx` (JSX only) vs. `Button.utils.ts` (logic) as the reference split
- **Don't Repeat Yourself**: if the same JSX/logic appears in two components, extract a
  shared component or hook before a third copy appears — not after
- **Keep It Simple**: prefer the boring, obvious solution; a clever one-liner that needs a
  comment to explain it is worse than three plain lines that don't
- **Business logic out of UI**: components call `services/` or `hooks/`, never `apiClient`
  or `fetch` directly (see `docs/API.md`)

## TypeScript

- `strict: true` is non-negotiable (see `tsconfig.json`) — do not add `// @ts-ignore` without
  a comment explaining why and a linked ticket to remove it
- No `any` — `@typescript-eslint/no-explicit-any` is an error, not a warning. Use `unknown`
  and narrow, or define the real type
- Prefer `type` for unions/props, `interface` for anything meant to be extended

## Comments

- JSDoc on every exported function/component that isn't self-explanatory from its name and
  types alone (see any file in `src/hooks/` or `src/api/` for the expected depth)
- Comments explain _why_, not _what_ — the code already says what it does

## Commits

Conventional Commits, enforced by commitlint (`commitlint.config.js`) via the `commit-msg`
Husky hook:

```text
feat(cart): add split-delivery grouping
fix(auth): retry token refresh only once to avoid a refresh loop
docs(readme): add local setup instructions
```
