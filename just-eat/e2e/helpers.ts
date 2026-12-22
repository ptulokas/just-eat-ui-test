import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { en } from '../src/i18n/dictionaries/en';
import { fi } from '../src/i18n/dictionaries/fi';
import type { Dictionary } from '../src/i18n/dictionary';
import type { Locale } from '../src/i18n/locales';

export const DICTIONARIES: Record<Locale, Dictionary> = { en, fi };
export const LOCALE_LIST: Locale[] = ['en', 'fi'];

/** Opens the create-account page and waits until React has hydrated the form. */
export async function openCreateAccount(page: Page, locale: Locale) {
  await page.goto(`/${locale}/create-account`);
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}

export function escapeRegExp(text: string): RegExp {
  return new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
}

export const VALID = { name: 'Matti', email: 'matti@example.com', password: 'secret123' };
