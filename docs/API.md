# API Layer

All HTTP calls go through the single Axios instance in `src/api/apiClient.ts`. Never
instantiate a separate Axios/fetch client elsewhere in the app — consistency here is what
makes auth, retries, and error shape predictable everywhere.

## What the client handles for you

- **Auth header** — attached automatically from the in-memory access token (`store/authStore.ts`)
- **Token refresh** — a 401 triggers exactly one silent refresh attempt (queuing concurrent
  requests during the refresh, to avoid a "refresh stampede"), then retries the original
  request. If refresh itself fails, tokens are cleared and the request rejects.
- **Retry** — transient network errors and 5xx responses are retried up to twice with
  exponential backoff (300ms, 600ms). 4xx errors are never retried (they're not transient).
- **Timeout** — 10 seconds by default (`config/env.ts` `API_TIMEOUT_MS`)
- **Error normalization** — every rejected promise resolves to a `NormalizedApiError` shape
  (`{ status, message, code }`), so components never need to inspect raw Axios error internals
  or accidentally render a stack trace to the user

## Cancellation

For requests that can be superseded by a newer one (search-as-you-type, tab switching):

```ts
const { signal, cancel } = createCancelToken();
apiClient.get('/search', { params: { q }, signal });
// later, if a newer search fires:
cancel();
```

## Versioning

Every request carries an `X-API-Version` header (currently `v1`). When a breaking API
change ships, bump this per-call at the service layer rather than globally, so services can
migrate independently.

## Adding a new endpoint

Don't call `apiClient` directly from a component. Add a function to the relevant
`src/services/*.ts` file (create one if the domain doesn't have one yet) and have the
component call that instead — this keeps API shape knowledge out of the UI layer and
gives you one place to write a test against a mocked service rather than mocking Axios
in every component test.
