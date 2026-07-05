import type { Metadata } from 'next';

import '@/styles/globals.scss';

/**
 * Root layout — sets the site-wide SEO defaults (title template, description,
 * Open Graph/Twitter cards) that individual pages override via their own
 * `generateMetadata` export. Also renders the skip-navigation link required
 * for keyboard-only accessibility.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://www.w2y.app'),
  title: { default: 'W2Y — Food, Grocery & Electronics', template: '%s | W2Y' },
  description:
    'One account, one cart, one payment for food delivery, grocery, and electronics — all in one app.',
  openGraph: {
    type: 'website',
    siteName: 'W2Y',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
