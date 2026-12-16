const CUSTOMER_ACCOUNT_ROOTS = ['/account', '/booking-details'] as const;

/** True when the customer is on My Profile / account booking flows. */
export function isCustomerAccountRoute(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return false;
  }
  const path = pathname.split('?')[0];
  return CUSTOMER_ACCOUNT_ROOTS.some(
    (root) => path === root || path.startsWith(`${root}/`),
  );
}