import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { createClient, ERROR_STATE } from '../../api/client.js';
import { createEndpoints } from '../../api/endpoints/index.js';

const SessionContext = createContext(null);

/**
 * SessionProvider holds the in-memory auth token and API client.
 * Tokens are never persisted to localStorage/sessionStorage/cookies.
 */
export function SessionProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const client = useMemo(() => createClient({ getToken: () => token }), [token]);
  const api = useMemo(() => createEndpoints(client), [client]);

  const login = useCallback(async (initData) => {
    setError(null);
    try {
      const data = await api.auth.loginWithTelegram(initData);
      setToken(data.token);
      setUser(data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      const mapped = client.mapErrorToState(err);
      setError(mapped);
      return { ok: false, ...mapped };
    }
  }, [api, client]);

  const loginDevelopment = useCallback(async (account) => {
    setError(null);
    try {
      const data = await api.auth.loginWithDevelopmentAccount(account);
      setToken(data.token);
      setUser(data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      const mapped = client.mapErrorToState(err);
      setError(mapped);
      if (err.status === 404) {
        return {
          ok: false,
          state: 'dev_auth_disabled',
          message: 'Enable DEV_AUTH_ENABLED=true in server/.env and run Flask with --debug.',
        };
      }
      return { ok: false, ...mapped };
    }
  }, [api, client]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setError(null);
  }, []);

  const updateUser = useCallback((updated) => {
    setUser((prev) => (prev ? { ...prev, ...updated } : updated));
  }, []);

  const value = {
    token,
    user,
    error,
    client,
    api,
    login,
    loginDevelopment,
    logout,
    updateUser,
    clearError: () => setError(null),
    isAuthenticated: Boolean(token),
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return ctx;
}

export { ERROR_STATE };
