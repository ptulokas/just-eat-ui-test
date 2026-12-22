import { expect, test } from '@playwright/test';
import { DICTIONARIES, LOCALE_LIST, openCreateAccount, VALID } from './helpers';

for (const locale of LOCALE_LIST) {
  const dict = DICTIONARIES[locale];

  test(`valid submit goes to the home page and back (${locale})`, async ({ page }) => {
    await openCreateAccount(page, locale);

    await page.getByLabel(dict.fields.name.label).fill(VALID.name);
    await page.getByLabel(dict.fields.email.label).fill(VALID.email);
    await page.getByLabel(dict.fields.password.label, { exact: true }).fill(VALID.password);
    await page.getByRole('button', { name: dict.submit }).click();

    await expect(page).toHaveURL(new RegExp(`/${locale}/home$`));
    await expect(page.getByRole('heading', { level: 1, name: dict.home.heading })).toBeVisible();
    await expect(page).toHaveTitle(dict.home.meta.title);

    await page.getByRole('link', { name: dict.home.backLink }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/create-account$`));
  });
}
