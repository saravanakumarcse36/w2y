import { useAuthStore } from '@store/authStore';

/**
 * Thin convenience wrapper around the auth store, so components depend on
 * a hook (easy to mock in tests) rather than importing the store directly.
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const signOut = useAuthStore((state) => state.signOut);

  return { user, isAuthenticated, signOut };
}
