/** Accepts Indian numbers with or without +91/0, and international numbers. */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export const PHONE_ERROR = 'Please enter a valid phone number with at least 10 digits.';
