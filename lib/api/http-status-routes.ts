import { isProtectedAuthPath } from '@/lib/auth/protected-routes';

/** Paths used when API / auth errors redirect the browser (keep in sync with app routes). */
export const HTTP_STATUS_ROUTES = {
  home: '/',
  forbidden: '/forbidden',
  notFound: '/not-found',
} as const;

function httpStatusRedirectPath(status: number): string | null {
  switch (status) {
    case 401:
      return HTTP_STATUS_ROUTES.home;
    case 403:
      return HTTP_STATUS_ROUTES.forbidden;
    case 404:
      return HTTP_STATUS_ROUTES.notFound;
    default:
      return null;
  }
}

/** Full-page navigation for global HTTP status handling (client only). */
export function redirectForHttpStatus(status: number): void {
  if (typeof window === 'undefined') {
    return;
  }
  const path = httpStatusRedirectPath(status);
  if (!path) {
    return;
  }
  // Public pages (search / listing, marketing, review-booking) stay put after a 401 logout.
  if (status === 401 && !isProtectedAuthPath(window.location.pathname)) {
    return;
  }
  window.location.replace(`${window.location.origin}${path}`);
}
