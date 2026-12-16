import { apiHostBase } from '@/lib/api/handle-header';

/**
 * GraphQL endpoint for the customer API.
 * With `NEXT_PUBLIC_BK_API_HOST=https://host/v1`, requests go to `https://host/v1/graphql`.
 */
export function graphqlUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_BK_GRAPHQL_URL ?? process.env.BK_GRAPHQL_URL;
  if (explicit?.trim()) {
    return explicit.trim().replace(/\/$/, '');
  }

  const restBase = apiHostBase();
  return `${restBase}/graphql`;
}
