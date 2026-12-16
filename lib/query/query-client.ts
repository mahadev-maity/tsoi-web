import { QueryClient } from '@tanstack/react-query';

/** How long identical read responses stay fresh (Strict Mode remount, duplicate effects). */
export const QUERY_STALE_TIME_MS = 10_000;

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME_MS,
        gcTime: QUERY_STALE_TIME_MS,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        refetchOnMount: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/** Browser singleton. Server always gets a new client so requests cannot share cache. */
export function getQueryClient(): QueryClient {
  if (typeof window === 'undefined') {
    return createQueryClient();
  }
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

/** Client-only cache used by `httpService` (null on the server — no cross-request leak). */
export function getBrowserQueryClient(): QueryClient | null {
  if (typeof window === 'undefined') {
    return null;
  }
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

export function clearApiQueryCache(): void {
  browserQueryClient?.clear();
}
