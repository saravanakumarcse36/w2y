import type { Metadata } from 'next';

import { Login } from '@screens/Login/Login';

export const metadata: Metadata = {
  title: 'Log in',
  robots: { index: false, follow: false }, // auth pages are excluded from search indexing
};

export default function LoginPage() {
  return <Login />;
}
