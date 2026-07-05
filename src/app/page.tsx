import type { Metadata } from 'next';

import { Home } from '@screens/Home/Home';

export const metadata: Metadata = {
  title: 'Food, Grocery & Electronics Delivery',
  description: 'Order food, groceries, and electronics from one cart, delivered to your door.',
  alternates: { canonical: '/' },
};

/** JSON-LD structured data — read by search engines to build rich snippets. */
function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'W2Y',
    url: 'https://www.w2y.app',
    sameAs: [],
  };

  return (
    // eslint-disable-next-line react/no-danger -- JSON-LD requires raw script injection; content is static/trusted, not user input.
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * Route entry — this file's only job is routing + data fetching + metadata.
 * All actual UI lives in src/screens/Home/Home.tsx.
 */
export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Home />
    </>
  );
}
