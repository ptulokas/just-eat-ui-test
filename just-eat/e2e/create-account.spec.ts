import { expect, test } from '@playwright/test';
import { DICTIONARIES, LOCALE_LIST, openCreateAccount } from './helpers';

for (const locale of LOCALE_LIST) {
  const dict = DICTIONARIES[locale];

  test.describe(`create account page (${locale})`, () => {
    test.beforeEach(async ({ page }) => {
      await openCreateAccount(page, locale);
    });

    test('has the page title and html lang', async ({ page }) => {
      await expect(page).toHaveTitle(dict.meta.title);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
    });

    test('shows header, main and footer landmarks', async ({ page }) => {
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('main')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
    });

    test('shows the heading, labelled fields and sign in link', async ({ page }) => {
      await expect(page.getByRole('heading', { level: 1, name: dict.page.heading })).toBeVisible();
      await expect(page.getByLabel(dict.fields.name.label)).toBeVisible();
      await expect(page.getByLabel(dict.fields.email.label)).toBeVisible();
      await expect(page.getByLabel(dict.fields.password.label, { exact: true })).toBeVisible();
      await expect(page.getByRole('link', { name: dict.page.signInLink })).toBeVisible();
      await expect(page.getByRole('button', { name: dict.submit })).toBeVisible();
    });

    test('shows the legal links', async ({ page }) => {
      for (const name of [dict.legal.termsLink, dict.legal.pointsLink, dict.legal.privacyLink]) {
        await expect(page.getByRole('link', { name, exact: true })).toBeVisible();
      }
    });

    test('footer has 9 links and the copyright', async ({ page }) => {
      const footerNav = page.getByRole('navigation', { name: dict.footer.navLabel });
      await expect(footerNav.getByRole('link')).toHaveCount(9);
      for (const name of dict.footer.links) {
        await expect(footerNav.getByRole('link', { name, exact: true })).toBeVisible();
      }
      await expect(page.getByRole('contentinfo')).toContainText('© 2026 Takeaway.com');
    });
  });
}
