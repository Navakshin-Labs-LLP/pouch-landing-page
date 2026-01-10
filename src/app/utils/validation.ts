// Common fake/placeholder local parts
const BLOCKED_LOCAL_PARTS = new Set([
  'test', 'testing', 'tester', 'testuser', 'test1', 'test123',
  'fake', 'fakemail', 'fakeemail',
  'temp', 'temporary', 'tempmail',
  'spam', 'junk', 'trash',
  'sample', 'example', 'demo',
  'admin', 'administrator', 'root', 'user', 'username',
  'email', 'mail', 'myemail',
  'noemail', 'nope', 'none', 'null', 'nil', 'void',
  'noreply', 'no-reply', 'donotreply',
  'asdf', 'asdfgh', 'asdfasdf', 'qwerty', 'qwer', 'qwertyuiop',
  'aaa', 'aaaa', 'aaaaa', 'bbb', 'ccc', 'abc', 'abcd', 'abcdef',
  'xxx', ' xxx', 'xxxx', 'zzz',
  'foo', 'bar', 'baz', 'foobar',
  'hello', 'hi', 'hey',
  'anonymous', 'anon',
  'nobody', 'noone', 'someone',
  'placeholder', 'dummy', 'blah', 'blahblah',
  'random', 'rand',
  'delete', 'remove',
  'a', 'b', 'c', 'x', 'y', 'z', 'aa', 'bb', 'xx', 'yy', 'zz',
  '1', '12', '123', '1234', '12345', '123456',
]);

// Blocked domains (fake, reserved, or disposable email services)
const BLOCKED_DOMAINS = new Set([
  // RFC 2606 reserved domains
  'example.com', 'example.org', 'example.net',
  'test.com', 'test.org', 'test.net',
  // Common fake domains
  'fake.com', 'fakemail.com', 'fakeemail.com',
  'temp.com', 'tempmail.com', 'temporary.com',
  'domain.com', 'website.com', 'site.com',
  'email.com', 'mail.com', 'myemail.com',
  'sample.com', 'demo.com',
  'placeholder.com', 'dummy.com',
  'foo.com', 'bar.com', 'foobar.com',
  'asdf.com', 'qwerty.com',
  'aaa.com', 'bbb.com', 'abc.com', 'xyz.com',
  'xxx.com', 'zzz.com',
  'noemail.com', 'none.com', 'null.com',
  'localhost.com', 'local.com',
  // Popular disposable email services
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.org',
  'tempmail.com', 'temp-mail.org', 'tempail.com',
  'throwaway.email', 'throwawaymail.com',
  'fakeinbox.com', 'trashmail.com', 'trashmail.net',
  'sharklasers.com', 'guerrillamail.info', 'grr.la', 'pokemail.net',
  'spam4.me', 'spamgourmet.com',
  'mytemp.email', 'mohmal.com',
  'getnada.com', 'tempinbox.com',
  'dispostable.com', 'mintemail.com',
  'yopmail.com', 'yopmail.fr', 'yopmail.net',
  '10minutemail.com', '10minmail.com',
  'mailnesia.com', 'mailcatch.com',
  'discard.email', 'discardmail.com',
  'maildrop.cc', 'mailsac.com',
  'getairmail.com', 'dropmail.me',
]);

/**
 * Checks if email matches common fake patterns
 * @param localPart - The part before @
 * @param domain - The full domain
 * @returns true if fake pattern detected
 */
const isFakeEmailPattern = (localPart: string, domain: string): boolean => {
  const lowerLocal = localPart.toLowerCase();
  const lowerDomain = domain.toLowerCase();
  const domainName = lowerDomain.split('.')[0]; // e.g., 'test' from 'test.com'

  // Check blocked local parts
  if (BLOCKED_LOCAL_PARTS.has(lowerLocal)) return true;

  // Check blocked domains
  if (BLOCKED_DOMAINS.has(lowerDomain)) return true;

  // Check if local part equals domain name (test@test.com, domain@domain.com)
  if (lowerLocal === domainName) return true;

  // Check for repeated characters (aaaa@, xxxx@, 1111@)
  if (/^(.)\1{2,}$/.test(lowerLocal)) return true;

  // Check for keyboard patterns
  if (/^(qwerty|asdf|zxcv|1234|abcd)/i.test(lowerLocal)) return true;

  // Check for obviously fake patterns like test123@anything.com
  if (/^(test|fake|temp|spam|junk|sample|demo|user|admin)\d*$/i.test(lowerLocal)) return true;

  return false;
};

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

  // Check for fake email patterns
  if (isFakeEmailPattern(localPart, domain)) return false;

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

  // Check for fake email patterns before generic validation
  if (isFakeEmailPattern(localPart, domain)) {
    return 'Please use a real email address';
  }

  if (!isValidEmail(email)) return 'Please enter a valid email address';

  return null;
};
