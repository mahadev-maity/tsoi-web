import { appSettings } from '@/lib/config/app-settings';
import { getAccessToken, rememberAccessTokenForRefresh } from '@/lib/auth/credentials';

export function apiHostBase(): string {
  // Must use static `process.env.NEXT_PUBLIC_*` — dynamic keys are not inlined in the client bundle.
  const host = process.env.NEXT_PUBLIC_BK_API_HOST ?? process.env.BK_API_HOST;
  if (!host) {
    throw new Error('NEXT_PUBLIC_BK_API_HOST (or BK_API_HOST) is not configured.');
  }
  return host.endsWith('/') ? host.slice(0, -1) : host;
}

/** Builds `https://host/v1/<path>`. A leading `v1/` is not duplicated. */
export function apiUrl(path: string): string {
  let normalized = path.replace(/^\//, '');
  if (normalized.includes('..') || normalized.includes('\\')) {
    throw new Error('Invalid API path.');
  }
  const base = apiHostBase();
  if (/\/v1$/i.test(base) && /^v1\//i.test(normalized)) {
    normalized = normalized.replace(/^v1\//i, '');
  }
  return `${base}/${normalized}`;
}

export function isRegenerateTokenUrl(url: string): boolean {
  return url.includes('/auth/regenerateToken');
}

export interface PreparedRequest {
  method: string;
  headers: Headers;
  signal: AbortSignal;
}

/**
 * Adds JSON content-type and, when the user is logged in, `Authorization: Bearer <access_token>`.
 * Pass `bearerToken` to send an expired access token (token refresh).
 */
export function prepareRequest(
  init: RequestInit,
  options: { attachAuth?: boolean; bearerToken?: string; signal?: AbortSignal } = {},
): PreparedRequest {
  const method = (init.method ?? 'GET').toUpperCase();
  const headers = new Headers(init.headers);
  const isFormData = typeof FormData !== 'undefined' && init.body instanceof FormData;

  if (method !== 'GET' && method !== 'HEAD' && !headers.has('Content-Type') && !isFormData) {
    headers.set('Content-Type', 'application/json');
  }

  if (options.attachAuth !== false) {
    const token = options.bearerToken?.trim() || getAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      rememberAccessTokenForRefresh(token);
    }
  }

  const callerSignal = init.signal ?? options.signal;
  const signal = callerSignal
    ? AbortSignal.any([AbortSignal.timeout(appSettings.ajaxTimeout), callerSignal])
    : AbortSignal.timeout(appSettings.ajaxTimeout);

  return { method, headers, signal };
}
