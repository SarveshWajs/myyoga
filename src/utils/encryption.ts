/**
 * Encryption Utilities
 * 
 * Provides encryption and decryption functions for sensitive data.
 * Uses expo-crypto for secure operations.
 */

import * as Crypto from 'expo-crypto';

/**
 * Hash a string using SHA-256
 * Used for password hashing on client side (additional to server-side hashing)
 */
export async function hashString(value: string): Promise<string> {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    value
  );
}

/**
 * Generate a random UUID
 */
export function generateUUID(): string {
  return Crypto.randomUUID();
}

/**
 * Generate random bytes
 */
export async function generateRandomBytes(length: number): Promise<Uint8Array> {
  return await Crypto.getRandomBytesAsync(length);
}

/**
 * Convert string to base64
 */
export function toBase64(value: string): string {
  return Buffer.from(value).toString('base64');
}

/**
 * Convert base64 to string
 */
export function fromBase64(value: string): string {
  return Buffer.from(value, 'base64').toString('utf-8');
}

/**
 * Mask sensitive data (e.g., credit card numbers, phone numbers)
 * Example: maskSensitiveData('1234567890', 6, 4) => '******7890'
 */
export function maskSensitiveData(
  value: string,
  maskLength: number,
  visibleChars: number = 4
): string {
  if (value.length <= visibleChars) return value;
  const masked = '*'.repeat(maskLength);
  const visible = value.slice(-visibleChars);
  return masked + visible;
}

/**
 * Generate a secure random token
 */
export async function generateSecureToken(length: number = 32): Promise<string> {
  const randomBytes = await generateRandomBytes(length);
  return Array.from(randomBytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}
