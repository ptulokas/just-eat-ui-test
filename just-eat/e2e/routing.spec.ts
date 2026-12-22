import { expect, test } from '@playwright/test';

test.describe('locale routing', () => {
  for (const [header, locale] of [
    ['en-US', 'en'],
    ['fi-FI', 'fi'],
  ]) {
    test.describe(`browser locale ${header}`, () => {
      // The browser locale sets the Accept-Language request header.
      test.use({ locale: header });

      test(`/ redirects to /${locale}/create-account`, async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(new RegExp(`/${locale}/create-account$`));
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
      });
    });
  }

  test('unsupported locale returns 404', async ({ page }) => {
    const response = await page.goto('/de/create-account');
    expect(response?.status()).toBe(404);
  });
});
