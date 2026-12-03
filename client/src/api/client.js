/**
 * Unilink API client
 *
 * Base fetch client for the Telegram Mini App. All requests go through here so
 * we can centralize the auth header, base URL, and error mapping defined in
 * docs/API_CONTRACT.md.
 *
 * Auth tokens are kept in memory only (passed in by the session provider) and
 * are never written to localStorage / sessionStorage / cookies.
 */

const BASE_URL = (() => {
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
  }
  if (typeof import.meta !== 'undefined' && import.meta.env?.DEV) {
    return 'http://localhost:5000';
  }
  // Production deployments must set VITE_API_URL when the API is cross-origin.
  return '';
})();

// Error codes surfaced to the UI layer.
export class ApiError extends Error {
  constructor(message, { status, code, retryAfter, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
    this.details = details;
  }
}

export const ERROR_STATE = {
  SESSION_EXPIRED: 'session_expired',
  ACCOUNT_DISABLED: 'account_disabled',
  NOT_FOUND: 'not_found',
  VALIDATION: 'validation',
  RATE_LIMITED: 'rate_limited',
  NETWORK: 'network',
  UNKNOWN: 'unknown',
};

/**
 * Map an HTTP response / transport failure to a canonical UI error state.
 */
export function mapErrorToState(err) {
  // Network / transport failure (no response at all).
  if (!(err instanceof Response) && !err.status) {
    return {
      state: ERROR_STATE.NETWORK,
      message: 'No connection',
      retryAfter: null,
    };
  }

  const status = err.status || err.statusCode || 0;

  switch (status) {
    case 401:
      return { state: ERROR_STATE.SESSION_EXPIRED, message: 'Session expired' };
    case 403:
      return { state: ERROR_STATE.ACCOUNT_DISABLED, message: 'Account unavailable' };
    case 404:
      return { state: ERROR_STATE.NOT_FOUND, message: 'Unavailable' };
    case 400:
      return {
        state: ERROR_STATE.VALIDATION,
        message: err.message || 'Validation error',
        details: err.details,
      };
    case 429:
      return {
        state: ERROR_STATE.RATE_LIMITED,
        message: 'Too many attempts. Please try again.',
        retryAfter: err.retryAfter || null,
      };
    default:
      return { state: ERROR_STATE.UNKNOWN, message: err.message || 'Something went wrong' };
  }
}

/**
 * Create an authenticated fetch wrapper. `getToken` must return the in-memory
 * bearer token (or null/undefined when unauthenticated).
 */
export function createClient({ getToken } = {}) {
  async function request(path, opts = {}) {
    const url = `${BASE_URL}${path}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    };

    if (getToken) {
      const token = getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    let res;
    try {
      res = await fetch(url, { ...opts, headers });
    } catch (err) {
      // Transport failure (offline, DNS, CORS, etc.).
      throw new ApiError('No connection', {
        status: 0,
        code: ERROR_STATE.NETWORK,
      });
    }

    // Non-JSON responses (e.g. 204 No Content) are handled by callers.
    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    let body;
    if (isJson) {
      body = await res.json();
    } else {
      body = await res.text();
    }

    if (!res.ok) {
      const err = new ApiError(
        (body && body.error) || `Request failed (${res.status})`,
        {
          status: res.status,
          code: body && body.error ? body.error : String(res.status),
          retryAfter: res.headers.get('retry-after'),
          details: body && body.details ? body.details : undefined,
        }
      );
      throw err;
    }

    return body;
  }

  return {
    get: (path, opts = {}) => request(path, { ...opts, method: 'GET' }),
    post: (path, body, opts = {}) =>
      request(path, {
        ...opts,
        method: 'POST',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    put: (path, body, opts = {}) =>
      request(path, {
        ...opts,
        method: 'PUT',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    del: (path, opts = {}) => request(path, { ...opts, method: 'DELETE' }),
    mapErrorToState,
    ERROR_STATE,
  };
}

export const createApiClient = createClient;
