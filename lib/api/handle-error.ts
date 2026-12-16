import { toast } from 'sonner';
import { clearApiQueryCache } from '@/lib/query/query-client';
import { redirectForHttpStatus } from '@/lib/api/http-status-routes';
import { apiUrl, prepareRequest, isRegenerateTokenUrl } from '@/lib/api/handle-header';
import {
  getAccessToken,
  getRefreshToken,
  saveCredentials,
  clearCredentials,
  CustomerCredentials,
  dispatchAuthChanged,
} from '@/lib/auth/credentials';

interface ApiStatusMessageBody {
  response?: { status?: { msg?: string; action_status?: boolean }; data?: unknown };
  message?: string;
}

export class HttpError extends Error {
  readonly status: number;
  readonly data: unknown;
  /** Caller-handled errors (e.g. booking trip-end correction dialog). */
  readonly suppressToast?: boolean;

  constructor(
    message: string,
    status: number,
    data?: unknown,
    options?: { suppressToast?: boolean },
  ) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.data = data;
    this.suppressToast = options?.suppressToast;
  }
}

export function isAbortError(error: unknown): boolean {
  if (error instanceof DOMException && error.name === 'AbortError') {
    return true;
  }
  return error instanceof Error && error.name === 'AbortError';
}

export function apiErrorMessage(error: unknown, fallback = 'Request failed'): string {
  if (error instanceof HttpError) {
    const data = error.data as ApiStatusMessageBody | undefined;
    return data?.response?.status?.msg || error.message || fallback;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

function notifyApiError(error: unknown, fallback = 'Request failed'): void {
  if (typeof window === 'undefined' || isAbortError(error)) {
    return;
  }
  if (error instanceof HttpError && error.suppressToast) {
    return;
  }
  toast.error(apiErrorMessage(error, fallback));
}

export function apiStatusMessage(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') {
    return undefined;
  }
  const wrapped = data as ApiStatusMessageBody;
  return wrapped.response?.status?.msg ?? wrapped.message;
}

/** REST envelope `response.status.action_status === false` (GraphQL bodies are ignored). */
export function isApiActionFailure(data: unknown): boolean {
  if (!data || typeof data !== 'object') {
    return false;
  }
  const response = (data as ApiStatusMessageBody).response;
  if (!response || typeof response !== 'object') {
    return false;
  }
  return response.status?.action_status === false;
}

/**
 * Throws when the API returns HTTP 200 with `action_status: false`.
 * Toasts when `ctx.notifyOnError` is true (default for non-`silent` httpService calls).
 */
export function failApiActionStatus(data: unknown, ctx: HttpFailureContext): void {
  if (!isApiActionFailure(data)) {
    return;
  }
  const httpError = new HttpError(apiStatusMessage(data) ?? ctx.errorFallback, 422, data);
  if (ctx.notifyOnError) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

export interface HttpFailureContext {
  redirectOnAuthStatus: boolean;
  notifyOnError: boolean;
  errorFallback: string;
  clearCredentialsOnUnauthorized: boolean;
  /** Skip toast for matching HTTP status + body (special UI flows). */
  suppressToastWhen?: (status: number, data: unknown) => boolean;
}

function shouldSuppressErrorToast(
  httpError: HttpError,
  status: number,
  data: unknown,
  ctx: HttpFailureContext,
): boolean {
  if (httpError.suppressToast) {
    return true;
  }
  return ctx.suppressToastWhen?.(status, data) ?? false;
}

function shouldNotify(status: number, redirectOnAuthStatus: boolean): boolean {
  if (!redirectOnAuthStatus) {
    return true;
  }
  return status !== 401 && status !== 403 && status !== 404;
}

/**
 * Clears stored tokens and notifies the app at most once per session end.
 * Concurrent 401 waiters can all call this after a failed refresh.
 */
export function clearSessionIfPresent(): boolean {
  const hadSession = Boolean(getAccessToken() || getRefreshToken());
  if (!hadSession) {
    return false;
  }
  clearCredentials();
  clearApiQueryCache();
  dispatchAuthChanged();
  return true;
}

export function failUnauthorized(data: unknown, status: number, ctx: HttpFailureContext): never {
  if (ctx.clearCredentialsOnUnauthorized) {
    clearSessionIfPresent();
  }
  if (ctx.redirectOnAuthStatus) {
    redirectForHttpStatus(401);
  }
  const httpError = new HttpError(
    apiStatusMessage(data) ?? `Request failed (${status})`,
    status,
    data,
  );
  if (
    ctx.notifyOnError &&
    shouldNotify(status, ctx.redirectOnAuthStatus) &&
    !shouldSuppressErrorToast(httpError, status, data, ctx)
  ) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

export function throwHttpError(status: number, data: unknown, ctx: HttpFailureContext): never {
  if (ctx.redirectOnAuthStatus) {
    redirectForHttpStatus(status);
  }
  const httpError = new HttpError(
    apiStatusMessage(data) ?? `Request failed (${status})`,
    status,
    data,
  );
  if (
    ctx.notifyOnError &&
    shouldNotify(status, ctx.redirectOnAuthStatus) &&
    !shouldSuppressErrorToast(httpError, status, data, ctx)
  ) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

export function throwNetworkError(error: unknown, ctx: HttpFailureContext): never {
  const message = error instanceof Error ? error.message : 'Network request failed';
  const httpError = new HttpError(message, 0);
  if (ctx.notifyOnError) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

let refreshInFlight: Promise<string | null> | null = null;

/**
 * `POST auth/regenerateToken`
 * Header: `Authorization: Bearer <expired access_token>`
 * Body: `{ refresh_token }`
 * Stores the new tokens and returns the new access token.
 */
async function requestNewAccessToken(expiredAccessToken: string): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken || !expiredAccessToken) {
    return null;
  }

  const url = apiUrl('auth/regenerateToken');
  const body = JSON.stringify({ refresh_token: refreshToken });
  const { method, headers, signal } = prepareRequest(
    { method: 'POST', body },
    { bearerToken: expiredAccessToken },
  );

  const response = await fetch(url, { method, headers, body, signal });
  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as ApiStatusMessageBody;
  const data = payload.response?.data as Partial<CustomerCredentials> | undefined;
  const accessToken = data?.access_token?.trim();
  if (!accessToken) {
    return null;
  }

  saveCredentials({
    access_token: accessToken,
    refresh_token: data?.refresh_token?.trim() || refreshToken,
    refresh_token_expire_timestamp: data?.refresh_token_expire_timestamp,
  });
  return accessToken;
}

/** One refresh for every 401 that arrives while a refresh is already running. */
export function refreshAccessToken(expiredAccessToken: string): Promise<string | null> {
  if (!expiredAccessToken) {
    return Promise.resolve(null);
  }
  if (!refreshInFlight) {
    refreshInFlight = requestNewAccessToken(expiredAccessToken).finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

export function canRefreshUnauthorized(url: string, alreadyRetried: boolean): boolean {
  return !alreadyRetried && !isRegenerateTokenUrl(url) && Boolean(getRefreshToken());
}
