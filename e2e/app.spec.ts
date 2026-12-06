import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /no te hagas el inocente/i })).toBeVisible();
  await expect(page.locator('app-header')).toContainText('SINCENSURA');
  await expect(page.locator('app-footer')).toContainText('Hecho para adultos · +18');
  await page.setViewportSize({ width: 320, height: 800 });
  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(documentWidth).toBeLessThanOrEqual(320);

  const selectorParts = await page.locator('ion-select').evaluate((select) => {
    const root = select.shadowRoot;
    const text = root?.querySelector('[part="text"]');
    const icon = root?.querySelector('[part="icon"]');
    const container = root?.querySelector('[part="container"]');
    const containerRight = container?.getBoundingClientRect().right;

    return {
      textIsWhite: text != null && getComputedStyle(text).color === 'rgb(255, 255, 255)',
      iconAtEnd:
        containerRight !== undefined && icon != null && containerRight - icon.getBoundingClientRect().right <= 10,
    };
  });
  expect(selectorParts).toEqual({ textIsWhite: true, iconAtEnd: true });

  await expect(page.getByLabel('Jugador 1', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Quitar jugador 1' })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Agregar jugador' })).toBeVisible();
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeDisabled();

  await page.getByLabel('Jugador 1', { exact: true }).fill('Alex');
  await page.getByRole('button', { name: 'Agregar jugador' }).click();
  await page.getByLabel('Jugador 2', { exact: true }).fill('Dani');
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeEnabled();
  await page.getByRole('button', { name: 'Quitar jugador 2' }).click();
  await expect(page.getByLabel('Jugador 2', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeDisabled();
  await page.getByRole('button', { name: 'Quitar jugador 1' }).click();
  await expect(page.getByLabel('Jugador 1', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Agregar jugador' }).click();
  await page.getByLabel('Jugador 1', { exact: true }).fill('Alex');
  await page.getByRole('button', { name: 'Agregar jugador' }).click();
  await page.getByLabel('Jugador 2', { exact: true }).fill('Dani');
  await expect(page.getByRole('button', { name: /me atrevo/i })).toBeEnabled();
  const widthAfterAddingPlayer = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(widthAfterAddingPlayer).toBeLessThanOrEqual(320);
});
