import { appSettings } from '@/lib/config/app-settings';
import type { IProfileDetails } from '@/types/booking-review';

const { cookieKeys } = appSettings;

const PROFILE_HINT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_MAX_ENCODED_LENGTH = 3800;

export interface CustomerProfileHint {
  name: string | null;
  image: string | null;
}

const emptyHint: CustomerProfileHint = { name: null, image: null };

const activeProfileHintCookieKeys = [
  cookieKeys.profileName,
  cookieKeys.profileImage,
] as const;

function cookieSuffix(): string {
  const secure =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  return `; path=/; max-age=${PROFILE_HINT_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

function setCookie(name: string, value: string): void {
  document.cookie = `${name}=${value}${cookieSuffix()}`;
}

function clearCookie(name: string): void {
  document.cookie = `${name}=; path=/; max-age=0`;
}

function readCookie(name: string): string | null {
  const prefix = `${name}=`;
  const entry = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  if (!entry) {
    return null;
  }
  const raw = entry.slice(prefix.length);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function readCustomerProfileHint(): CustomerProfileHint {
  if (typeof document === 'undefined') {
    return emptyHint;
  }

  const name = readCookie(cookieKeys.profileName);
  const image = readCookie(cookieKeys.profileImage);

  return {
    name: name?.trim() || null,
    image: image?.trim() || null,
  };
}

function writeProfileHintCookies(hint: CustomerProfileHint): void {
  if (typeof document === 'undefined') {
    return;
  }

  const name = hint.name?.trim() ?? '';
  const image = hint.image?.trim() ?? '';

  if (name) {
    setCookie(cookieKeys.profileName, encodeURIComponent(name));
  } else {
    clearCookie(cookieKeys.profileName);
  }

  if (image) {
    const encodedImage = encodeURIComponent(image);
    if (encodedImage.length <= COOKIE_MAX_ENCODED_LENGTH) {
      setCookie(cookieKeys.profileImage, encodedImage);
    } else {
      clearCookie(cookieKeys.profileImage);
    }
  } else {
    clearCookie(cookieKeys.profileImage);
  }
}

export function saveCustomerProfileHint(profile: IProfileDetails | null): boolean {
  if (!profile) {
    return false;
  }

  const next: CustomerProfileHint = {
    name: profile.name?.trim() || null,
    image: profile.image?.trim() || null,
  };
  const prev = readCustomerProfileHint();
  writeProfileHintCookies(next);
  return prev.name !== next.name || prev.image !== next.image;
}

export function clearCustomerProfileHint(): void {
  if (typeof document === 'undefined') {
    return;
  }
  for (const key of activeProfileHintCookieKeys) {
    clearCookie(key);
  }
}

/** Build hint from SSR cookie values (name + image). */
export function composeProfileHintFromCookieValues(values: {
  name?: string | null;
  image?: string | null;
}): CustomerProfileHint {
  return {
    name: values.name?.trim() || null,
    image: values.image?.trim() || null,
  };
}
