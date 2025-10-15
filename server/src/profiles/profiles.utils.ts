import { RESERVED_SLUGS } from './profiles.constants.js';

export const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/;

export function normalizeSlug(input: string): string {
  const s = (input ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')     // non-allowed → hyphen
    .replace(/-{2,}/g, '-')          // collapse hyphens
    .replace(/^-+|-+$/g, '');        // trim hyphens
  return s;
}

export function assertValidSlugOrThrow(slug: string): void {
  if (!SLUG_REGEX.test(slug)) {
    throw new Error(
      'Slug must contain only lowercase letters, numbers, and hyphens, cannot start or end with a hyphen, length 3–30.'
    );
  }
}

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug);
}
