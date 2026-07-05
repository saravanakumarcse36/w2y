# Deployment Guide

## Prerequisites

- Node.js ≥ 18.18 (see `package.json` `engines`)
- Environment variables set per `docs/ENV_VARS.md` (via your platform's secret manager, not `.env` files, in production)

## Build

```bash
npm ci
npm run build
npm start
```

`npm run build` runs a production build with automatic code splitting per route. Verify
`npm run typecheck` and `npm run lint` pass first — CI enforces this on every PR
(`.github/workflows/ci.yml`), but running it locally saves a round trip.

## Recommended production topology

- Run behind a CDN (CloudFront/Cloudflare) for static assets and image optimization output
- At least 2 instances across 2 availability zones for high availability
- Health check endpoint should hit a lightweight route that doesn't touch the database, so
  a database blip doesn't cascade into a failed health check and an unnecessary restart loop

## Rollout strategy

Canary or blue-green, not in-place — see the architecture doc's Infrastructure section
(§8, `super-app-architecture.md`) for the reasoning: a bad deploy should be one traffic-shift
away from rollback, not a redeploy away.

## Post-deploy checklist

- [ ] Security headers present (`curl -I` the deployed URL, check for CSP/HSTS/X-Frame-Options)
- [ ] `robots.txt` and `sitemap.xml` reachable and correct for the environment (staging should
      set `Disallow: /` to keep it out of search results)
- [ ] Error tracking (Sentry DSN) receiving events
- [ ] Core Web Vitals checked against the deployed URL, not just localhost
