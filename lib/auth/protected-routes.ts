import { isCustomerAccountRoute } from '@/lib/account/account-routes';

/** Where to send the user when leaving a login-required page after logout. */
export const LOGOUT_REDIRECT_PATH = '/';

/**
 * Extra path prefixes that cannot work as a guest.
 * Account and booking-details are covered by `isCustomerAccountRoute`.
 * Review-booking and listing pages are public (login is only required to pay).
 */
const PROTECTED_AUTH_ROUTE_PREFIXES = ['/checkout'] as const;

/** True when the current page requires a logged-in session. */
export function isProtectedAuthPath(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return false;
  }
  const path = pathname.split('?')[0]?.split('#')[0] || '/';
  if (isCustomerAccountRoute(path)) {
    return true;
  }
  return PROTECTED_AUTH_ROUTE_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

/** Whether logout / a failed token refresh should navigate away from this page. */
export function shouldRedirectAfterLogout(pathname?: string | null): boolean {
  const path =
    pathname ?? (typeof window === 'undefined' ? null : window.location.pathname);
  if (!isProtectedAuthPath(path)) {
    return false;
  }
  return path !== LOGOUT_REDIRECT_PATH;
}
