/**
 * Generate a short UUID from a full UUID or create a new one
 */
export function generateShortUUID(): string {
  // Generate a simple UUID-like string
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Convert UUID to a shorter format for BLE advertising
 * We'll use the first 8 characters of the UUID
 */
export function uuidToShortId(uuid: string): string {
  return uuid.replace(/-/g, '').substring(0, 8);
}

/**
 * App-specific manufacturer ID for BLE advertising
 */
export const MANUFACTURER_ID = 0x1234; // Replace with your actual manufacturer ID

