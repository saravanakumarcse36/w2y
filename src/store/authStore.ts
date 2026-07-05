import { create } from 'zustand';

import type { User } from '@/types/user.types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAccessToken: (token: string) => void;
  setUser: (user: User) => void;
  signOut: () => void;
}

/**
 * Global auth state. Deliberately NOT persisted to localStorage/sessionStorage —
 * the access token is short-lived and re-obtained via the refresh-token cookie
 * on page load (see services/authService.ts), which keeps it out of reach of
 * any XSS payload that might execute in the page.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  setAccessToken: (token) => set({ accessToken: token, isAuthenticated: true }),
  setUser: (user) => set({ user }),
  signOut: () => set({ user: null, accessToken: null, isAuthenticated: false }),
}));
