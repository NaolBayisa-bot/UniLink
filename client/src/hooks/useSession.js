import { useSession } from '../app/providers/session-provider.jsx';

/**
 * Re-export useSession for convenience; components can import from here.
 */
export { useSession };

export function useUser() {
  const { user } = useSession();
  return user;
}

export function useToken() {
  const { token } = useSession();
  return token;
}
