import axios from 'axios';

import { API_BASE_URL } from '@config/env';
import { useAuthStore } from '@store/authStore';

/**
 * Auth token access, kept separate from apiClient.ts to avoid a circular
 * import (apiClient needs these functions; these functions must NOT import
 * apiClient, since refreshing a token must not itself be interceptable).
 *
 * Access tokens live in memory only (not localStorage) to reduce XSS blast
 * radius; refresh tokens are httpOnly cookies set by the server, never
 * readable from JavaScript at all.
 */

export function getAccessToken(): string | null {
  return useAuthStore.getState().accessToken;
}

export function clearAuthTokens(): void {
  useAuthStore.getState().signOut();
}

/**
 * Calls the refresh endpoint (relies on the httpOnly refresh-token cookie
 * being sent automatically) and stores the new short-lived access token.
 */
export async function refreshAccessToken(): Promise<void> {
  const response = await axios.post<{ accessToken: string }>(
    `${API_BASE_URL}/auth/refresh`,
    {},
    { withCredentials: true },
  );
  useAuthStore.getState().setAccessToken(response.data.accessToken);
}
