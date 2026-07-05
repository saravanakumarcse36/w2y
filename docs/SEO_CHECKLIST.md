# SEO Checklist

| Requirement                      | Status                 | Where                                                                                                                                                  |
| -------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Semantic HTML5                   | ✅                     | `<main>`, `<section>`, proper heading levels in `screens/Home`, `screens/Login`                                                                        |
| Dynamic page titles              | ✅                     | `export const metadata` per route, using the title template in `app/layout.tsx`                                                                        |
| Dynamic meta descriptions        | ✅                     | Same `metadata` export per route                                                                                                                       |
| Canonical URLs                   | ✅ Pattern established | `alternates.canonical` in `app/page.tsx` — needs to be added to every route as pages are built                                                         |
| Open Graph / Twitter Card tags   | ✅ Defaults set        | `app/layout.tsx` sets site-wide defaults; per-page overrides follow the same `metadata` pattern                                                        |
| Structured Data (JSON-LD)        | ✅ Pattern established | `StructuredData` component in `app/page.tsx` — extend with `Restaurant`/`Product`/`Offer` schema per the architecture doc §8e once catalog pages exist |
| XML Sitemap                      | ✅ Static stub         | `public/sitemap.xml` — replace with a dynamically generated one segmented by vertical once the catalog is live (see comment in the file)               |
| robots.txt                       | ✅                     | `public/robots.txt`                                                                                                                                    |
| Breadcrumbs                      | ⚠️ Not yet implemented | Needs a `Breadcrumbs` component + matching `BreadcrumbList` JSON-LD once nested catalog routes exist                                                   |
| Clean URLs                       | ✅ Pattern established | `constants/routes.ts` uses path segments, not query strings                                                                                            |
| Heading hierarchy                | ✅                     | One `<h1>` per page enforced by convention (see `screens/Home/Home.tsx`) — consider adding an eslint-plugin-jsx-a11y heading-order rule                |
| Image ALT attributes             | ⚠️ No images yet       | Enforce via `next/image` + required `alt` prop once product imagery is added                                                                           |
| Lazy loading                     | ✅ Default             | `next/image` lazy-loads below the fold by default                                                                                                      |
| Core Web Vitals                  | ✅ Partial             | `next.config.js` sets AVIF/WebP image formats; route-level code splitting is automatic in the App Router                                               |
| Preload/prefetch critical assets | ⚠️ Not yet implemented | Add `<link rel="preload">` for the display font once it's added to `app/layout.tsx`                                                                    |
| Mobile-first responsive          | ✅ Convention          | Design tokens include breakpoints (`styles/tokens.scss`) — components should be built mobile-first against them                                        |
| SSR/prerendering                 | ✅                     | Next.js App Router server-renders by default; `'use client'` is only added where interactivity requires it (see `screens/Login/Login.tsx`)             |
