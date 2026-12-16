import { apiHostBase } from '@/lib/api/handle-header';
import { decrypt, encrypt } from '@/lib/crypto/crypto';
import { getCryptoEncryptionConfig } from '@/lib/crypto/crypto-config';

type EncodableBody = Record<string, unknown> & { enc_data?: string };

interface EncryptedApiEnvelope {
  response?: {
    data?: EncodableBody;
    status?: unknown;
    publish?: unknown;
  };
  status?: number;
}

export function isHttpPayloadEncryptionEnabled(): boolean {
  return getCryptoEncryptionConfig().encryptedRequest;
}

function isBkApiUrl(url: string): boolean {
  try {
    const base = apiHostBase();
    return url === base || url.startsWith(`${base}/`);
  } catch {
    return false;
  }
}

function shouldSkipHttpEncryption(url: string, init: RequestInit): boolean {
  if (!isBkApiUrl(url)) {
    return true;
  }
  if (url.includes('/graphql') || url.includes('assets/i18n/')) {
    return true;
  }
  const headers = new Headers(init.headers);
  if (headers.get('x-graphql-request') === 'true') {
    return true;
  }
  return false;
}

/**
 * When `encryptedRequest` is on, wrap JSON POST/PUT/PATCH/DELETE bodies as `{ enc_data }`
 * (admin `httpSuccessHandlerInterceptorFn` parity).
 */
export async function transformRequestBodyForWire(
  url: string,
  init: RequestInit,
): Promise<BodyInit | null | undefined> {
  if (!isHttpPayloadEncryptionEnabled() || shouldSkipHttpEncryption(url, init)) {
    return init.body;
  }

  const body = init.body;
  if (body == null) {
    return body;
  }
  if (body instanceof FormData) {
    return body;
  }
  if (typeof body !== 'string') {
    return body;
  }
  if (!body.trim()) {
    return body;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body) as unknown;
  } catch {
    return body;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return body;
  }

  const record = parsed as EncodableBody;
  if (record.enc_data !== undefined) {
    return body;
  }

  const encryptedString = await encrypt(parsed);
  if (!encryptedString) {
    return body;
  }

  return JSON.stringify({ enc_data: encryptedString } satisfies EncodableBody);
}

function isEncryptedApiEnvelope(data: unknown): data is EncryptedApiEnvelope & {
  response: { data: EncodableBody };
} {
  if (!data || typeof data !== 'object') {
    return false;
  }
  const encData = (data as EncryptedApiEnvelope).response?.data?.enc_data;
  return typeof encData === 'string' && encData.length > 0;
}

/** Decrypt `response.data.enc_data` when present (REST `IApiResponse` shape only). */
export async function decryptResponsePayload<T>(data: T): Promise<T> {
  if (!isHttpPayloadEncryptionEnabled() || !isEncryptedApiEnvelope(data)) {
    return data;
  }

  const encData = data.response.data.enc_data;
  if (!encData) {
    return data;
  }

  const decrypted = await decrypt(encData);
  if (decrypted && typeof decrypted === 'object' && 'error' in decrypted) {
    return data;
  }

  return {
    ...data,
    response: {
      ...data.response,
      data: decrypted,
    },
  } as T;
}