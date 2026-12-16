import { requestJson } from '@/lib/api/http';
import { graphqlUrl } from '@/lib/graphql/url';
import type { GraphQLResponse, GraphQLRequestOptions } from '@/lib/graphql/types';

class GraphQLRequestError extends Error {
  constructor(
    message: string,
    readonly errors?: { message: string }[],
  ) {
    super(message);
    this.name = 'GraphQLRequestError';
  }
}

/** Only enable debug logging in development (not production) */
const IS_DEV = process.env.NODE_ENV === 'development';

/** Enable debug logging via env variable only (no localStorage) */
const DEBUG_GRAPHQL = 
  IS_DEV && process.env.NEXT_PUBLIC_DEBUG_GRAPHQL === 'true';

/**
 * Log GraphQL request/response - works on both server (terminal) and client (console).
 * Only when `NODE_ENV=development` and `NEXT_PUBLIC_DEBUG_GRAPHQL=true`.
 */
function logGraphQL(label: string, data: unknown) {
  if (!DEBUG_GRAPHQL) {
    return;
  }

  const isServer = typeof window === 'undefined';

  if (isServer) {
    console.log(`[GraphQL] ${label}`, JSON.stringify(data, null, 2));
  } else {
    console.group(`[GraphQL] ${label}`);
    console.log(data);
    console.groupEnd();
  }
}

/**
 * Custom header to identify GraphQL requests in Network tab.
 * Filter by "x-graphql-request: true" in DevTools Network tab.
 */
const GRAPHQL_HEADER = { 'x-graphql-request': 'true' };

export async function graphqlRequest<TData>(
  query: string,
  variables?: Record<string, unknown>,
  options: GraphQLRequestOptions = {},
): Promise<TData> {
  const silent = options.silent ?? true;
  
  // Log parsed request (dev only)
  logGraphQL('Request', { query, variables });

  const body = await requestJson<GraphQLResponse<TData>>(
    graphqlUrl(),
    {
      method: 'POST',
      body: JSON.stringify({ query, variables }),
      headers: GRAPHQL_HEADER,
    },
    {
      attachAuth: options.attachAuth ?? false,
      signal: options.signal,
      fresh: options.fresh,
      redirectOnAuthStatus: !silent,
      notifyOnError: !silent,
      errorFallback: 'GraphQL request failed',
    },
  );

  // Log parsed response (dev only)
  logGraphQL('Response', body);

  if (body.errors?.length) {
    const error = new GraphQLRequestError(
      body.errors.map((entry) => entry.message).join('; '),
      body.errors,
    );
    logGraphQL('Error', { message: error.message, errors: body.errors });
    throw error;
  }

  if (body.data === undefined) {
    const error = new GraphQLRequestError('GraphQL response did not include data.');
    logGraphQL('Error', { message: error.message });
    throw error;
  }

  return body.data;
}
