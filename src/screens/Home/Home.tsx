import { Button } from '@components/Buttons/Button';

/**
 * Home page content. Deliberately has no knowledge of Next.js routing —
 * this is a plain React component so it can be unit-tested and reused
 * without spinning up the App Router (Separation of Concerns).
 *
 * Data fetching (restaurants, deals, recommendations) happens in the route
 * file (src/app/page.tsx) via a server component and is passed in as props,
 * keeping this component a pure presentation layer.
 */
export interface HomeProps {
  userName?: string;
}

export function Home({ userName }: HomeProps) {
  return (
    <section>
      <h1>{userName ? `Welcome back, ${userName}` : 'Everything you need, one cart'}</h1>
      <p>Food, groceries, and electronics — delivered to your saved home address.</p>
      <Button variant="secondary" size="lg">
        Start browsing
      </Button>
    </section>
  );
}
