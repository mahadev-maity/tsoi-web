import { appSettings } from '@/lib/config/app-settings';
import { clearCustomerProfileHint } from '@/lib/auth/profile-hint';

const { cookieKeys } = appSettings;

/** Tokens returned by `auth/generateToken` and `auth/regenerateToken`. */
export type CustomerCredentials = {
  access_token?: string;
  refresh_token?: string;
  enc_user_id?: string;
  refresh_token_expire_timestamp?: string;
  token_type?: string;
  user_type?: number;
  enc_email?: string;
  User_name?: string;
};

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const COOKIE_CHUNK_SIZE = 1200;

type CookieReader = (name: string) => string | null | undefined;

let memory: CustomerCredentials | null = null;

function cookieSuffix(): string {
  const secure =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  return `; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}

function setCookie(name: string, value: string): void {
  document.cookie = `${name}=${encodeURIComponent(value)}${cookieSuffix()}`;
}

function clearCookie(name: string): void {
  document.cookie = `${name}=; path=/; max-age=0`;
}

function decodeCookie(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  if (!raw.includes('%')) {
    return raw;
  }
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function readBrowserCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null;
  }
  const prefix = `${name}=`;
  const entry = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  return decodeCookie(entry ? entry.slice(prefix.length) : null);
}

function writePossiblyLargeCookie(name: string, value: string, read: CookieReader): void {
  const previousParts = Number(read(`${name}_parts`) || '0');
  for (let index = 0; index < previousParts; index += 1) {
    clearCookie(`${name}_${index}`);
  }
  clearCookie(`${name}_parts`);
  clearCookie(name);

  if (encodeURIComponent(value).length <= 3500) {
    setCookie(name, value);
    return;
  }

  const parts: string[] = [];
  for (let index = 0; index < value.length; index += COOKIE_CHUNK_SIZE) {
    parts.push(value.slice(index, index + COOKIE_CHUNK_SIZE));
  }
  parts.forEach((part, index) => setCookie(`${name}_${index}`, part));
  setCookie(`${name}_parts`, String(parts.length));
}

function readPossiblyLargeCookie(name: string, read: CookieReader): string | null {
  const parts = Number(read(`${name}_parts`) || '0');
  if (parts > 0) {
    let value = '';
    for (let index = 0; index < parts; index += 1) {
      const part = decodeCookie(read(`${name}_${index}`));
      if (!part) {
        return null;
      }
      value += part;
    }
    return value;
  }
  return decodeCookie(read(name));
}

function clearLargeCookie(name: string, read: CookieReader): void {
  const parts = Number(read(`${name}_parts`) || '0');
  for (let index = 0; index < parts; index += 1) {
    clearCookie(`${name}_${index}`);
  }
  clearCookie(`${name}_parts`);
  clearCookie(name);
}

function readTokens(read: CookieReader): CustomerCredentials | null {
  const access = readPossiblyLargeCookie(cookieKeys.authAccess, read)?.trim();
  if (!access) {
    return null;
  }
  const refresh = readPossiblyLargeCookie(cookieKeys.authRefresh, read)?.trim();
  return { access_token: access, refresh_token: refresh || undefined };
}

/** Auth + profile hint cookies (logout and pre-login reset). */
function clearAllSessionCookies(read: CookieReader): void {
  clearLargeCookie(cookieKeys.authAccess, read);
  clearLargeCookie(cookieKeys.authRefresh, read);
  clearCustomerProfileHint();
}

function browserReader(): CookieReader {
  return (name) => readBrowserCookie(name);
}

function remember(tokens: CustomerCredentials | null): void {
  const access = tokens?.access_token?.trim();
  memory = access
    ? {
        access_token: access,
        refresh_token: tokens?.refresh_token?.trim() || undefined,
        refresh_token_expire_timestamp: tokens?.refresh_token_expire_timestamp?.trim() || undefined,
      }
    : null;
}

if (typeof document !== 'undefined') {
  remember(readTokens(browserReader()));
}

export function readStoredTokens(read: CookieReader): CustomerCredentials | null {
  return readTokens(read);
}

export function readCredentials(): CustomerCredentials | null {
  if (memory?.access_token) {
    return memory;
  }
  if (typeof document === 'undefined') {
    return null;
  }
  const tokens = readTokens(browserReader());
  remember(tokens);
  return tokens;
}

export function getAccessToken(): string {
  return readCredentials()?.access_token?.trim() ?? '';
}

export function getRefreshToken(): string {
  return readCredentials()?.refresh_token?.trim() ?? '';
}

export function rememberAccessTokenForRefresh(token: string | null | undefined): void {
  const access = token?.trim();
  if (!access) {
    return;
  }
  memory = {
    access_token: access,
    refresh_token: memory?.refresh_token,
    refresh_token_expire_timestamp: memory?.refresh_token_expire_timestamp,
  };
}

export type SaveCredentialsOptions = {
  /** Clear all session cookies before writing (use on login). */
  login?: boolean;
};

export function saveCredentials(
  credentials: CustomerCredentials,
  options?: SaveCredentialsOptions,
): void {
  const access = credentials.access_token?.trim() ?? '';
  const refresh = credentials.refresh_token?.trim() ?? memory?.refresh_token ?? '';
  const expire =
    credentials.refresh_token_expire_timestamp?.trim() ??
    memory?.refresh_token_expire_timestamp ??
    '';

  if (options?.login) {
    memory = null;
  }

  remember({
    access_token: access,
    refresh_token: refresh || undefined,
    refresh_token_expire_timestamp: expire || undefined,
  });

  if (typeof document === 'undefined' || !access) {
    return;
  }

  const read = browserReader();
  if (options?.login) {
    clearAllSessionCookies(read);
  }

  writePossiblyLargeCookie(cookieKeys.authAccess, access, read);
  if (refresh) {
    writePossiblyLargeCookie(cookieKeys.authRefresh, refresh, read);
  }
}

export function clearCredentials(): void {
  memory = null;
  if (typeof document === 'undefined') {
    return;
  }
  clearAllSessionCookies(browserReader());
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}

export function dispatchAuthChanged(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.dispatchEvent(new Event('bk-auth-changed'));
}
