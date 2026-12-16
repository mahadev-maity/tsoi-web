import type { QueryKey } from '@tanstack/react-query';
import { QUERY_STALE_TIME_MS } from '@/lib/query/query-client';

export type HttpQueryRequestOptions = {
  signal?: AbortSignal;
  attachAuth?: boolean;
  accessToken?: string;
  dedupe?: boolean;
  fresh?: boolean;
  rememberResponse?: boolean;
};

function stableBodyKey(body: RequestInit['body']): string | null {
  if (body == null) {
    return '';
  }
  if (typeof body === 'string') {
    return body;
  }
  return null;
}

function authKey(options: HttpQueryRequestOptions): string {
  if (options.accessToken) {
    return 'auth:explicit';
  }
  return options.attachAuth ? 'auth:stored' : 'auth:none';
}

function requestMethod(init: RequestInit): string {
  return (init.method ?? 'GET').toUpperCase();
}

/** Keep a completed body only for GET reads. POSTs coalesce in-flight, then refetch. */
function canRememberCompleted(init: RequestInit, options: HttpQueryRequestOptions): boolean {
  if (options.fresh || options.dedupe === false || options.rememberResponse === false) {
    return false;
  }
  return requestMethod(init) === 'GET';
}

export function buildHttpQueryKey(
  url: string,
  init: RequestInit,
  options: HttpQueryRequestOptions,
  alreadyRetried: boolean,
): QueryKey | null {
  if (alreadyRetried || options.fresh || options.dedupe === false) {
    return null;
  }
  if (options.signal) {
    return null;
  }

  const bodyKey = stableBodyKey(init.body);
  if (bodyKey === null) {
    return null;
  }

  return ['http', requestMethod(init), url, bodyKey, authKey(options)];
}

export function httpQueryCacheTimes(
  init: RequestInit,
  options: HttpQueryRequestOptions,
): { staleTime: number; gcTime: number } {
  if (!canRememberCompleted(init, options)) {
    return { staleTime: 0, gcTime: 0 };
  }
  return { staleTime: QUERY_STALE_TIME_MS, gcTime: QUERY_STALE_TIME_MS };
}
