/**
 * Ukrainian phone number input masking (+380 (XX) XXX-XX-XX)
 * and backend normalization (+380XXXXXXXXX).
 */

/** Extracts up to 9 subscriber digits (after +380) from arbitrary user input or paste. */
export function extractUaSubscriberDigits(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return '';

  // Handle full country code 380XXXXXXXXX
  if (digitsOnly.startsWith('380')) {
    return digitsOnly.slice(3, 12);
  }
  // Handle partial prefix while user is backspacing "+38" or "+3"
  if (digitsOnly === '3' || digitsOnly === '38') {
    return '';
  }
  // Handle local 0XXXXXXXXX paste (e.g. 0671234567)
  if (digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1, 10);
  }
  return digitsOnly.slice(0, 9);
}

/** Formats user input into "+380 (XX) XXX-XX-XX" mask. */
export function formatUaPhoneDisplay(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  const sub = extractUaSubscriberDigits(trimmed);
  if (!sub) {
    // Allow clearing completely when backspacing "+380"
    return trimmed === '+' || trimmed === '+3' || trimmed === '+38' ? '' : '+380';
  }

  let out = '+380 (';
  out += sub.slice(0, 2);
  if (sub.length > 2) {
    out += ') ' + sub.slice(2, 5);
  }
  if (sub.length > 5) {
    out += '-' + sub.slice(5, 7);
  }
  if (sub.length > 7) {
    out += '-' + sub.slice(7, 9);
  }
  return out;
}

/** Returns clean E.164 Ukrainian phone "+380XXXXXXXXX" (13 chars when complete) for API submission. */
export function normalizeUaPhoneForApi(raw: string): string {
  const sub = extractUaSubscriberDigits(raw);
  return sub ? `+380${sub}` : '';
}

/** Checks whether the input contains a complete 9-digit Ukrainian mobile/landline number. */
export function isCompleteUaPhone(raw: string): boolean {
  return extractUaSubscriberDigits(raw).length === 9;
}
