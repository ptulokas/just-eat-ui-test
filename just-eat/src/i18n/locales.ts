export const LOCALES = ['en', 'fi'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/**
 * Parses an Accept-Language header and returns the supported locale with the
 * highest q-value. Matches on the primary subtag ("fi-FI" -> "fi"), ignores
 * malformed entries and q=0, keeps header order on ties, and falls back to
 * DEFAULT_LOCALE. Never throws.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (typeof acceptLanguage !== 'string' || acceptLanguage.trim() === '') {
    return DEFAULT_LOCALE;
  }

  let best: Locale | null = null;
  let bestQ = 0;

  for (const rawEntry of acceptLanguage.split(',')) {
    const [rawTag, ...params] = rawEntry.split(';').map((part) => part.trim());
    if (!rawTag || !/^[A-Za-z]{1,8}(-[A-Za-z0-9]{1,8})*$/.test(rawTag)) {
      continue;
    }

    let q = 1;
    let malformed = false;
    for (const param of params) {
      const match = /^q=(.*)$/i.exec(param);
      if (!match) {
        continue;
      }
      const raw = match[1].trim();
      if (!/^(0(\.\d{0,3})?|1(\.0{0,3})?)$/.test(raw)) {
        malformed = true;
        break;
      }
      q = Number(raw);
    }
    if (malformed || q <= 0) {
      continue;
    }

    const primary = rawTag.split('-')[0].toLowerCase();
    if (isLocale(primary) && q > bestQ) {
      best = primary;
      bestQ = q;
    }
  }

  return best ?? DEFAULT_LOCALE;
}
