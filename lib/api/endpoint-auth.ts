export type EndpointAuthMode = 'required' | 'optional' | 'none';

/**
 * Token requirement for customer backend paths (host `/v1` prefix stripped).
 * Unlisted endpoints default to `required`.
 */
const ENDPOINT_AUTH_MODE: Record<string, EndpointAuthMode> = {
  'auth/appleCallback': 'none',
  'auth/checkUniqueIdentifier': 'none',
  'auth/generateToken': 'none',
  'auth/socialLogin': 'none',
  'auth/verifyOtp': 'none',
  'booking/saveSearch': 'none',
  'customer/seoPage': 'none',
  'deeplink/details': 'none',
  'graphql': 'none',

  'booking/airportList': 'optional',
  'booking/cityList': 'optional',
  'booking/packageFilterList': 'optional',
  'booking/paymentSchedule': 'optional',
  'booking/reviewList': 'optional',
  'booking/search': 'optional',
  'booking/searchdetail': 'optional',
  'booking/slabList': 'optional',
  'booking/vehicleFilterList': 'optional',
  'customer/onboardingFleet': 'optional',
};

/** Path after origin, query, and a leading `v1/`. */
export function normalizeApiPath(urlOrPath: string): string {
  let path = urlOrPath.trim();
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      // keep the original string and still strip below
    }
  }

  path = path.split('?')[0]?.split('#')[0] ?? path;
  path = path.replace(/^\/+/, '').replace(/\/+$/, '');
  return path.replace(/^v1\//i, '');
}

export function endpointAuthMode(urlOrPath: string): EndpointAuthMode {
  return ENDPOINT_AUTH_MODE[normalizeApiPath(urlOrPath)] ?? 'required';
}

export function resolveRequestAuthMode(
  urlOrPath: string,
  options?: { skipAuth?: boolean; attachAuth?: boolean; authMode?: EndpointAuthMode },
): EndpointAuthMode {
  if (options?.skipAuth === true || options?.attachAuth === false) {
    return 'none';
  }
  if (options?.authMode) {
    return options.authMode;
  }
  return endpointAuthMode(urlOrPath);
}
