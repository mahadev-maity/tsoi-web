/** Mirrors admin `environment.encryption` (values from `NEXT_PUBLIC_*` env). */
export interface CryptoEncryptionConfig {
  CRYPTO_KEY_HEX: string;
  CRYPTO_IV_HEX: string;
  CRYPTO_ALGORITHM: string;
  encryptedRequest: boolean;
}

export function getCryptoEncryptionConfig(): CryptoEncryptionConfig {
  return {
    CRYPTO_KEY_HEX: process.env.NEXT_PUBLIC_CRYPTO_KEY_HEX?.trim() ?? '',
    CRYPTO_IV_HEX: process.env.NEXT_PUBLIC_CRYPTO_IV_HEX?.trim() ?? '',
    CRYPTO_ALGORITHM: process.env.NEXT_PUBLIC_CRYPTO_ALGORITHM?.trim() || 'AES-CBC',
    encryptedRequest: process.env.NEXT_PUBLIC_ENCRYPTED_REQUEST === 'true',
  };
}