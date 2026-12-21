import type { Dictionary } from './dictionary.ts';
import { en } from './dictionaries/en.ts';
import { fi } from './dictionaries/fi.ts';
import type { Locale } from './locales.ts';

const dictionaries: Record<Locale, Dictionary> = { en, fi };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
