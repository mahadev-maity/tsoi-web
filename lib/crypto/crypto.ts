import { getCryptoEncryptionConfig } from '@/lib/crypto/crypto-config';

function isSecureContext(): boolean {
  return typeof crypto !== 'undefined' && !!crypto.subtle;
}

function hexToUint8Array(hex: string): Uint8Array {
  return new Uint8Array(hex.match(/.{1,2}/g)!.map((byte) => parseInt(byte, 16)));
}

function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

function uint8ArrayToBase64(buffer: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';

  for (let i = 0; i < buffer.length; i += chunkSize) {
    binary += String.fromCharCode(...buffer.subarray(i, i + chunkSize));
  }

  return btoa(binary);
}

function isJSON(str: string): boolean {
  try {
    const result = JSON.parse(str);
    return result !== null && typeof result === 'object';
  } catch {
    return false;
  }
}

async function importKey(): Promise<CryptoKey> {
  const { CRYPTO_KEY_HEX, CRYPTO_ALGORITHM } = getCryptoEncryptionConfig();
  const keyBytes = new Uint8Array(hexToUint8Array(CRYPTO_KEY_HEX));
  return crypto.subtle.importKey('raw', keyBytes, { name: CRYPTO_ALGORITHM, length: 256 }, false, [
    'encrypt',
    'decrypt',
  ]);
}

/** AES-256-CBC encrypt — parity with admin `CryptoService.encrypt`. */
export async function encrypt(data: unknown): Promise<string> {
  try {
    if (!data) return '';
    if (!isSecureContext()) {
      console.warn(
        'CryptoService: Web Crypto API unavailable (insecure context). Encryption skipped.',
      );
      return '';
    }

    const { CRYPTO_IV_HEX, CRYPTO_ALGORITHM } = getCryptoEncryptionConfig();
    const key = await importKey();
    const iv = new Uint8Array(hexToUint8Array(CRYPTO_IV_HEX));
    const encoder = new TextEncoder();
    const encryptedData = await crypto.subtle.encrypt(
      { name: CRYPTO_ALGORITHM, iv },
      key,
      encoder.encode(typeof data !== 'string' ? JSON.stringify(data) : data),
    );

    return uint8ArrayToBase64(new Uint8Array(encryptedData));
  } catch (error) {
    console.error(error);
    return '';
  }
}

/** AES-256-CBC decrypt — parity with admin `CryptoService.decrypt`. */
export async function decrypt(encryptedText: string): Promise<unknown> {
  try {
    if (!encryptedText) return '';
    if (!isSecureContext()) {
      console.warn(
        'CryptoService: Web Crypto API unavailable (insecure context). Decryption skipped.',
      );
      return null;
    }

    const { CRYPTO_IV_HEX, CRYPTO_ALGORITHM } = getCryptoEncryptionConfig();
    const key = await importKey();
    const iv = new Uint8Array(hexToUint8Array(CRYPTO_IV_HEX));
    const encryptedData = base64ToUint8Array(encryptedText);

    const decryptedData = await crypto.subtle.decrypt(
      { name: CRYPTO_ALGORITHM, iv },
      key,
      encryptedData,
    );
    const decryptedString = new TextDecoder().decode(decryptedData);

    return isJSON(decryptedString) ? JSON.parse(decryptedString) : decryptedString;
  } catch (error) {
    console.error(error);
    return { error: 'Decryption failed' };
  }
}

export const cryptoService = {
  encrypt,
  decrypt,
};
