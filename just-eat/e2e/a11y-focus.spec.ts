import { expect, test } from '@playwright/test';
import { DICTIONARIES, openCreateAccount } from './helpers';

const dict = DICTIONARIES.en;

test.describe('keyboard focus', () => {
  test.beforeEach(async ({ page }) => {
    await openCreateAccount(page, 'en');
  });

  test('Tab follows the visual order', async ({ page }) => {
    const order = [
      page.getByRole('link', { name: dict.brand.logoLabel }),
      page.getByRole('link', { name: dict.page.signInLink }),
      page.getByLabel(dict.fields.name.label),
      page.getByLabel(dict.fields.email.label),
      page.getByLabel(dict.fields.password.label, { exact: true }),
      page.getByRole('button', { name: dict.fields.password.show }),
      page.getByRole('button', { name: dict.submit }),
    ];
    for (const target of order) {
      await page.keyboard.press('Tab');
      await expect(target).toBeFocused();
    }
  });

  test('focused input has a visible 2px solid outline', async ({ page }) => {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const name = page.getByLabel(dict.fields.name.label);
    await expect(name).toBeFocused();
    await expect(name).toHaveCSS('outline-style', 'solid');
    await expect(name).toHaveCSS('outline-width', '2px');
  });
});
