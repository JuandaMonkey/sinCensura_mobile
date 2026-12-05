import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /no te hagas el inocente/i })).toBeVisible();
  await page.setViewportSize({ width: 320, height: 800 });
  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(documentWidth).toBeLessThanOrEqual(320);

  await expect(page.getByLabel('Jugadores')).toBeVisible();
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeDisabled();

  await page.getByLabel('Jugadores').fill('Alex, Dani');
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeEnabled();
});
