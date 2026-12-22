import { expect, test } from '@playwright/test';
import { DICTIONARIES, escapeRegExp, openCreateAccount, VALID } from './helpers';

const dict = DICTIONARIES.en;
const errors = dict.errors.field;

test.describe('form validation', () => {
  test.beforeEach(async ({ page }) => {
    await openCreateAccount(page, 'en');
  });

  test('empty submit shows errors on all fields and stays on the page', async ({ page }) => {
    await page.getByRole('button', { name: dict.submit }).click();

    await expect(page).toHaveURL(/\/en\/create-account$/);

    const cases = [
      { label: dict.fields.name.label, message: errors.nameRequired },
      { label: dict.fields.email.label, message: errors.emailRequired },
      { label: dict.fields.password.label, message: errors.passwordRequired },
    ];
    for (const { label, message } of cases) {
      const input = page.getByLabel(label, { exact: true });
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(page.getByText(message)).toBeVisible();
      await expect(input).toHaveAccessibleDescription(escapeRegExp(message));
    }
  });

  test('invalid email shows a message', async ({ page }) => {
    await page.getByLabel(dict.fields.name.label).fill(VALID.name);
    await page.getByLabel(dict.fields.email.label).fill('not-an-email');
    await page.getByLabel(dict.fields.password.label, { exact: true }).fill(VALID.password);
    await page.getByRole('button', { name: dict.submit }).click();

    await expect(page.getByText(errors.emailInvalid)).toBeVisible();
    await expect(page.getByLabel(dict.fields.email.label)).toHaveAttribute('aria-invalid', 'true');
    await expect(page).toHaveURL(/\/en\/create-account$/);
  });

  test('short password shows a message and typed values are kept', async ({ page }) => {
    await page.getByLabel(dict.fields.name.label).fill(VALID.name);
    await page.getByLabel(dict.fields.email.label).fill(VALID.email);
    await page.getByLabel(dict.fields.password.label, { exact: true }).fill('short');
    await page.getByRole('button', { name: dict.submit }).click();

    await expect(page.getByText(errors.passwordTooShort)).toBeVisible();
    await expect(page).toHaveURL(/\/en\/create-account$/);
    await expect(page.getByLabel(dict.fields.name.label)).toHaveValue(VALID.name);
    await expect(page.getByLabel(dict.fields.email.label)).toHaveValue(VALID.email);
    await expect(page.getByLabel(dict.fields.password.label, { exact: true })).toHaveValue('short');
  });
});
