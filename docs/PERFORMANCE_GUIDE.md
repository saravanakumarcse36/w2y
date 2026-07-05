# Performance Optimization Guide

| Technique                 | Status                 | Notes                                                                                                                                                                             |
| ------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code splitting            | ✅ Automatic           | Next.js App Router splits per route by default                                                                                                                                    |
| Lazy loading (components) | ⚠️ Apply as needed     | Use `next/dynamic` for heavy, rarely-used features (e.g. a full product comparison table), not for above-the-fold content                                                         |
| Dynamic imports           | ⚠️ Apply as needed     | Same mechanism as above — `import()` for anything not needed on initial render                                                                                                    |
| Tree shaking              | ✅ Automatic           | Next.js's build (via SWC) tree-shakes unused exports; keep barrel `index.ts` files re-exporting named exports (not `export *`) so tree-shaking can actually eliminate unused code |
| Bundle minification       | ✅ Automatic           | Production build minifies JS/CSS by default                                                                                                                                       |
| Image optimization        | ✅ Configured          | `next/image` + AVIF/WebP formats in `next.config.js` — always use `next/image`, never a raw `<img>` tag                                                                           |
| SVG optimization          | ⚠️ Not yet automated   | Run icon SVGs through SVGO before adding to `assets/icons/`; consider an build-time SVGO step once icon volume grows                                                              |
| Font optimization         | ⚠️ Not yet implemented | Use `next/font` once the Fraunces/Inter typefaces are added, for automatic self-hosting and zero layout shift                                                                     |
| Browser caching           | ✅ Default             | Next.js sets long-lived cache headers on static/`_next` assets automatically                                                                                                      |
| Compression               | ✅ Default             | Enable gzip/Brotli at the CDN/reverse-proxy layer (most platforms do this automatically)                                                                                          |
| CDN-ready structure       | ✅                     | `next.config.js` `images.remotePatterns` points at the CDN host                                                                                                                   |
| Virtual scrolling         | ⚠️ Not yet needed      | Add once any list (e.g. search results, order history) regularly exceeds ~100 rendered items                                                                                      |
| Memoization               | ⚠️ Apply as needed     | Reach for `useMemo`/`React.memo` only after profiling shows a real re-render cost — premature memoization adds complexity without proven benefit                                  |
| Debouncing/throttling     | ✅ Pattern established | `hooks/useDebounce.ts`                                                                                                                                                            |
| Web Workers               | ⚠️ Not yet needed      | Reserve for genuinely heavy client-side computation (e.g. large CSV export); most of this app's work is I/O-bound, not CPU-bound                                                  |

**Principle**: don't apply every optimization preemptively. Ship the simple version, measure
with real traffic (Lighthouse/Core Web Vitals in production, not just localhost), and apply
the specific technique that addresses the specific bottleneck you actually observe.
