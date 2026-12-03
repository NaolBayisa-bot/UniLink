import { useSession } from '../app/providers/session-provider.jsx';

/**
 * Hook for authentication flows. Wraps the session provider's login/logout.
 */
export function useAuth() {
  const { login, logout, user, token, error, isAuthenticated, clearError } = useSession();

  return {
    login,
    logout,
    user,
    token,
    error,
    isAuthenticated,
    clearError,
    isLoading: !token && !user && !error,
  };
}
