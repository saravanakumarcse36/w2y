/**
 * Next.js configuration.
 *
 * Security headers here implement the "Security Requirements" checklist:
 * CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy,
 * and HSTS (Strict-Transport-Security) enforce HTTPS and reduce XSS/clickjacking surface.
 * These are enforced at the edge for every route — individual pages/components should
 * NOT need to set their own security headers.
 */

/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'", // tighten with nonces once the CSP-per-request pattern is wired up
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https://*.w2y-cdn.com",
      "connect-src 'self' https://api.w2y.app",
      "frame-ancestors 'none'",
    ].join('; '),
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // don't leak "X-Powered-By: Next.js"
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '*.w2y-cdn.com' }],
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
