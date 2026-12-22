import { expect, test } from '@playwright/test';
import { DICTIONARIES, openCreateAccount } from './helpers';

const dict = DICTIONARIES.en;

test.describe('responsive layout', () => {
  test.beforeEach(async ({ page }) => {
    await openCreateAccount(page, 'en');
  });

  // Decorative images have alt="": the first is the mobile illustration, the second the hero photo.
  test('desktop shows the hero image and keeps the form off the orange area', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-chromium', 'desktop only');

    const images = page.locator('main img');
    await expect(images.nth(1)).toBeVisible();
    await expect(images.nth(0)).toBeHidden();

    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    const button = await page.getByRole('button', { name: dict.submit }).boundingBox();
    expect(button).not.toBeNull();
    expect(button!.x + button!.width).toBeLessThan(viewport!.width * 0.5);
  });

  test('mobile shows the illustration and hides the hero panel', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-chromium', 'mobile only');

    const images = page.locator('main img');
    await expect(images.nth(0)).toBeVisible();
    await expect(images.nth(1)).toBeHidden();

    const viewport = page.viewportSize();
    const button = await page.getByRole('button', { name: dict.submit }).boundingBox();
    expect(button!.x + button!.width).toBeLessThanOrEqual(viewport!.width);
  });
});
