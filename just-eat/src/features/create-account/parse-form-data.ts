import { DEFAULT_LOCALE, isLocale } from '../../i18n/locales.ts';
import type { Locale } from '../../i18n/locales.ts';
import type { RegistrationInput } from './types.ts';

export type ParsedForm =
  | { ok: true; locale: Locale; input: RegistrationInput }
  | { ok: false; locale: Locale };

/**
 * Reads name, email, password and locale from FormData. Non-string entries
 * (File) and missing fields are rejected; an unknown or missing locale falls
 * back to DEFAULT_LOCALE. Never throws.
 */
export function parseRegistrationFormData(formData: FormData): ParsedForm {
  const rawLocale = formData.get('locale');
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');

  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return { ok: false, locale };
  }

  return { ok: true, locale, input: { name, email, password } };
}
