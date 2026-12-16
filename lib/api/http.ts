import { apiUrl, prepareRequest } from '@/lib/api/handle-header';
import { getBrowserQueryClient } from '@/lib/query/query-client';
import { buildHttpQueryKey, httpQueryCacheTimes } from '@/lib/query/http-query';
import { type EndpointAuthMode, resolveRequestAuthMode } from '@/lib/api/endpoint-auth';
import { decryptResponsePayload, transformRequestBodyForWire } from '@/lib/api/http-encryption';
import {
  isAbortError,
  throwHttpError,
  failUnauthorized,
  throwNetworkError,
  HttpFailureContext,
  refreshAccessToken,
  failApiActionStatus,
  clearSessionIfPresent,
  canRefreshUnauthorized,
} from '@/lib/api/handle-error';

interface IApiStatus {
  msg?: string;
  action_status?: boolean;
}

interface IApiPublishMeta {
  version?: string;
  developer?: string;
}

export interface IApiResponse<T> {
  response: {
    data: T;
    status?: IApiStatus;
    publish?: IApiPublishMeta;
  };
  status?: number;
}

export function apiData<T>(body: IApiResponse<T>): T {
  return body.response.data;
}

export { apiUrl } from '@/lib/api/handle-header';
export {
  HttpError,
  isAbortError,
  apiErrorMessage,
  failApiActionStatus,
  isApiActionFailure,
} from '@/lib/api/handle-error';
export { clearApiQueryCache as clearRequestDedupeCache } from '@/lib/query/query-client';

export interface RequestJsonOptions {
  signal?: AbortSignal;
  /** Send `Authorization: Bearer <access_token>` when a token is stored. Default true. */
  attachAuth?: boolean;
  /** Use this access token instead of the stored one (login profile call). */
  accessToken?: string;
  errorFallback?: string;
  notifyOnError?: boolean;
  redirectOnAuthStatus?: boolean;
  clearCredentialsOnUnauthorized?: boolean;
  /**
   * Coalesce identical in-flight requests and briefly reuse successful read responses
   * via TanStack Query. Default true. Set false for intentional parallel duplicate calls.
   */
  dedupe?: boolean;
  /** Skip the query cache (explicit reload). */
  fresh?: boolean;
  /** When false, coalesce in-flight only — do not keep a successful response. */
  rememberResponse?: boolean;
  /** `fetch` keepalive: let the request finish even if the page navigates / unloads. */
  keepalive?: boolean;
  /**
   * When false (default), HTTP 200 with `response.status.action_status === false` throws
   * and shows a toast unless `notifyOnError` is false (`silent` httpService calls).
   */
  skipActionStatusCheck?: boolean;
  /** Skip error toast when this returns true (e.g. HTTP 422 trip-end correction). */
  suppressToastWhen?: (status: number, data: unknown) => boolean;
  /** Resolved token policy for this request. Callers usually rely on the endpoint map. */
  authMode?: EndpointAuthMode;
}

export interface HttpCallOptions {
  /**
   * Suppress automatic error toasts and auth side-effects; the caller must handle errors
   * (e.g. OTP verify, optional CMS prefetch, booking trip-end correction).
   */
  silent?: boolean;
  skipAuth?: boolean;
  /** Override the per-endpoint token policy when the map is not enough. */
  authMode?: EndpointAuthMode;
  signal?: AbortSignal;
  errorFallback?: string;
  accessToken?: string;
  dedupe?: boolean;
  fresh?: boolean;
  rememberResponse?: boolean;
  keepalive?: boolean;
  skipActionStatusCheck?: boolean;
  suppressToastWhen?: (status: number, data: unknown) => boolean;
}

function toFailureContext(options: RequestJsonOptions): HttpFailureContext {
  return {
    redirectOnAuthStatus: options.redirectOnAuthStatus ?? false,
    notifyOnError: options.notifyOnError ?? false,
    errorFallback: options.errorFallback ?? 'Request failed',
    clearCredentialsOnUnauthorized: options.clearCredentialsOnUnauthorized ?? true,
    suppressToastWhen: options.suppressToastWhen,
  };
}

function toRequestOptions(options?: HttpCallOptions): RequestJsonOptions {
  const silent = options?.silent ?? false;
  return {
    attachAuth: !options?.skipAuth,
    authMode: options?.authMode,
    accessToken: options?.accessToken,
    redirectOnAuthStatus: !silent,
    notifyOnError: !silent,
    errorFallback: options?.errorFallback,
    signal: options?.signal,
    clearCredentialsOnUnauthorized: !silent,
    dedupe: options?.dedupe,
    fresh: options?.fresh,
    rememberResponse: options?.rememberResponse,
    keepalive: options?.keepalive,
    skipActionStatusCheck: options?.skipActionStatusCheck,
    suppressToastWhen: options?.suppressToastWhen,
  };
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return undefined;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function bearerFrom(headers: Headers): string {
  const match = /^Bearer\s+(.+)$/i.exec(headers.get('Authorization')?.trim() ?? '');
  return match?.[1]?.trim() ?? '';
}

function usableSignal(signal?: AbortSignal): AbortSignal | undefined {
  if (!signal || signal.aborted) {
    return undefined;
  }
  return signal;
}

function withResolvedAuth(url: string, options: RequestJsonOptions): RequestJsonOptions {
  const authMode = resolveRequestAuthMode(url, options);
  return {
    ...options,
    authMode,
    attachAuth: authMode !== 'none',
  };
}

/**
 * Fetch JSON. Required and optional calls send the stored access token when present.
 * On 401, one shared `auth/regenerateToken` runs; required calls retry with the new token
 * or log out and reject. Optional calls retry once without a token if refresh fails.
 * Public (`none`) calls never send Authorization and never trigger refresh.
 */
async function executeRequestJson<T>(
  url: string,
  init: RequestInit,
  options: RequestJsonOptions,
  alreadyRetried: boolean,
): Promise<T> {
  const failure = toFailureContext(options);
  const prepared = prepareRequest(init, {
    attachAuth: options.attachAuth,
    bearerToken: options.accessToken,
    signal: options.signal,
  });
  const headers: Record<string, string> = {};
  prepared.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const wireBody = await transformRequestBodyForWire(url, init);

  let response: Response;
  try {
    response = await fetch(url, {
      method: prepared.method,
      headers,
      body: wireBody,
      cache: 'no-store',
      signal: prepared.signal,
      keepalive: options.keepalive,
    });
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throwNetworkError(error, failure);
  }

  let data = await readJson(response);
  data = await decryptResponsePayload(data);
  if (response.ok) {
    if (!options.skipActionStatusCheck) {
      failApiActionStatus(data, failure);
    }
    return data as T;
  }

  const authMode = options.authMode ?? resolveRequestAuthMode(url, options);
  const sentAuth = Boolean(bearerFrom(prepared.headers));

  if (response.status === 401 && authMode === 'none') {
    throwHttpError(response.status, data, {
      ...failure,
      redirectOnAuthStatus: false,
      clearCredentialsOnUnauthorized: false,
    });
  }

  if (response.status === 401 && authMode === 'optional') {
    if (sentAuth) {
      if (!alreadyRetried && canRefreshUnauthorized(url, alreadyRetried)) {
        const nextToken = await refreshAccessToken(bearerFrom(prepared.headers));
        if (nextToken) {
          return requestJson<T>(url, init, { ...options, accessToken: undefined }, true);
        }
      }
      clearSessionIfPresent();
      return requestJson<T>(
        url,
        init,
        {
          ...options,
          attachAuth: false,
          accessToken: undefined,
          authMode: 'none',
          signal: usableSignal(options.signal),
        },
        true,
      );
    }
    throwHttpError(response.status, data, {
      ...failure,
      redirectOnAuthStatus: false,
      clearCredentialsOnUnauthorized: false,
    });
  }

  if (response.status === 401 && canRefreshUnauthorized(url, alreadyRetried) && sentAuth) {
    const nextToken = await refreshAccessToken(bearerFrom(prepared.headers));
    if (nextToken) {
      return requestJson<T>(url, init, { ...options, accessToken: undefined }, true);
    }
    failUnauthorized(data, response.status, {
      ...failure,
      clearCredentialsOnUnauthorized: true,
      redirectOnAuthStatus: false,
      notifyOnError: false,
    });
  }

  if (response.status === 401) {
    failUnauthorized(data, response.status, failure);
  }

  throwHttpError(response.status, data, failure);
}

export async function requestJson<T>(
  url: string,
  init: RequestInit = {},
  options: RequestJsonOptions = {},
  alreadyRetried = false,
): Promise<T> {
  const resolved = withResolvedAuth(url, options);
  const queryClient = getBrowserQueryClient();
  const queryKey = buildHttpQueryKey(url, init, resolved, alreadyRetried);
  if (queryClient && queryKey) {
    return queryClient.query({
      queryKey,
      queryFn: () => executeRequestJson<T>(url, init, resolved, alreadyRetried),
      ...httpQueryCacheTimes(init, resolved),
    });
  }

  return executeRequestJson<T>(url, init, resolved, alreadyRetried);
}

function endpoint(path: string): string {
  return apiUrl(path.replace(/^\//, ''));
}

export const httpService = {
  post<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    const body = params instanceof FormData ? params : JSON.stringify(params);
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: 'POST', body },
      toRequestOptions(options),
    );
  },
  get<T>(url: string, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: 'GET' },
      toRequestOptions(options),
    );
  },
  put<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: 'PUT', body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
  patch<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: 'PATCH', body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
  delete<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: 'DELETE', body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
};
