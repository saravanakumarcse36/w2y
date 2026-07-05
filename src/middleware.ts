import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { ROUTES } from '@constants/routes';

/**
 * Runs before every matched request. Handles two concerns that must happen
 * at the edge rather than in a page component:
 *   1. Redirect unauthenticated users away from account-only routes.
 *   2. Stamp a request-id header for tracing (helps correlate logs across
 *      the API gateway and this Next.js server in production).
 *
 * NOTE: this checks for the presence of a refresh-token cookie only — it does
 * NOT verify the JWT signature (middleware runs on the Edge runtime, which
 * makes full crypto verification impractical). Every protected API route
 * still re-validates the token server-side; this middleware is a UX
 * convenience (fast redirect), not the security boundary itself.
 */
export function middleware(request: NextRequest) {
  const requestId = crypto.randomUUID();
  const response = NextResponse.next();
  response.headers.set('X-Request-Id', requestId);

  const isProtectedRoute = request.nextUrl.pathname.startsWith(ROUTES.account);
  const hasSession = request.cookies.has('w2y_refresh_token');

  if (isProtectedRoute && !hasSession) {
    const loginUrl = new URL(ROUTES.login, request.url);
    loginUrl.searchParams.set('redirectTo', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
