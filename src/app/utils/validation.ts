/**
 * Validates an email address
 * @param email - The email address to validate
 * @returns true if valid, false otherwise
 */
export const isValidEmail = (email: string): boolean => {
  if (!email) return false;

  // Trim whitespace
  const trimmed = email.trim();

  // Basic format check with regex
  // Requires: local part, @, domain, and TLD (at least 2 chars)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) return false;

  // Split into local and domain parts
  const [localPart, domain] = trimmed.split('@');

  // Local part checks
  if (!localPart || localPart.length === 0) return false;
  if (localPart.length > 64) return false; // RFC 5321 limit

  // Domain checks
  if (!domain || domain.length === 0) return false;
  if (domain.length > 255) return false; // RFC 5321 limit

  // Check domain has valid structure (at least one dot, valid chars)
  const domainParts = domain.split('.');
  if (domainParts.length < 2) return false;

  // Each domain part should be valid
  for (const part of domainParts) {
    if (part.length === 0) return false; // No empty parts (e.g., test@domain..com)
    if (part.length > 63) return false; // RFC 1035 limit
    if (!/^[a-zA-Z0-9-]+$/.test(part)) return false; // Only alphanumeric and hyphens
    if (part.startsWith('-') || part.endsWith('-')) return false; // Can't start/end with hyphen
  }

  // TLD must be at least 2 characters and alphabetic
  const tld = domainParts[domainParts.length - 1];
  if (tld.length < 2 || !/^[a-zA-Z]+$/.test(tld)) return false;

  return true;
};

/**
 * Gets an error message for invalid email
 * @param email - The email address to check
 * @returns Error message string, or null if valid
 */
export const getEmailError = (email: string): string | null => {
  if (!email) return 'Email is required';

  const trimmed = email.trim();

  if (!trimmed.includes('@')) return 'Please include an @ symbol';

  const [localPart, domain] = trimmed.split('@');

  if (!localPart) return 'Please enter the part before @';
  if (!domain) return 'Please enter a domain after @';
  if (!domain.includes('.')) return 'Please enter a valid domain (e.g., gmail.com)';

  const domainParts = domain.split('.');
  const tld = domainParts[domainParts.length - 1];

  if (tld.length < 2) return 'Please enter a valid domain extension';

  if (!isValidEmail(email)) return 'Please enter a valid email address';

  return null;
};
