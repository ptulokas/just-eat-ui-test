import { expect, test } from '@playwright/test';
import { DICTIONARIES, openCreateAccount } from './helpers';

const dict = DICTIONARIES.en;

test.describe('password field', () => {
  test.beforeEach(async ({ page }) => {
    await openCreateAccount(page, 'en');
  });

  test('counter follows typing', async ({ page }) => {
    await expect(page.getByText('0/12')).toBeVisible();
    await page.getByLabel(dict.fields.password.label, { exact: true }).pressSequentially('abc');
    await expect(page.getByText('3/12')).toBeVisible();
  });

  test('input is capped at 12 characters', async ({ page }) => {
    const password = page.getByLabel(dict.fields.password.label, { exact: true });
    await password.pressSequentially('abcdefghijklmnop');
    await expect(password).toHaveValue('abcdefghijkl');
    await expect(page.getByText('12/12')).toBeVisible();
  });

  test('eye button toggles visibility', async ({ page }) => {
    const password = page.getByLabel(dict.fields.password.label, { exact: true });
    const show = page.getByRole('button', { name: dict.fields.password.show });

    await expect(password).toHaveAttribute('type', 'password');
    await expect(show).toHaveAttribute('aria-pressed', 'false');

    await show.click();
    const hide = page.getByRole('button', { name: dict.fields.password.hide });
    await expect(password).toHaveAttribute('type', 'text');
    await expect(hide).toHaveAttribute('aria-pressed', 'true');

    await hide.click();
    await expect(password).toHaveAttribute('type', 'password');
    await expect(page.getByRole('button', { name: dict.fields.password.show })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
