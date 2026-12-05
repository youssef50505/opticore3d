import { expect, test } from '@playwright/test';

const SIZES = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

test('implemented learning screens render and the calculator updates', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(String(error)));

  for (const size of SIZES) {
    await page.setViewportSize({ width: size.width, height: size.height });
    await page.goto('/#calculator');
    await expect(page.locator('.calc')).toBeVisible();
    await expect(page.locator('.results tr.total')).toContainText('15.20 dB');
    await page.screenshot({ path: `test-results/shots/calculator-${size.name}.png` });
  }

  await page.locator('#length').fill('20');
  await expect(page.locator('.results tr.total')).toContainText('18.70 dB');
  await page.locator('#splices').fill('1.5');
  await expect(page.locator('#result')).toContainText('أدخل أرقامًا صحيحة');

  await page.locator('#lang').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('.calc h2')).toContainText('calculator');

  await page.goto('/#colors');
  await expect(page.locator('.colors h2')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.colors .palette li')).toHaveCount(12);
  await page.goto('/#cables');
  await expect(page.locator('.cables h2')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.cables .cards .card')).toHaveCount(6);
  await page.goto('/#quiz');
  await expect(page.locator('.quiz h2')).toBeVisible({ timeout: 15_000 });
  await page.locator('.opt input').first().check();
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toBeVisible();
  await page.goto('/#references');
  await expect(page.locator('.refs h2')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.reflist li').first()).toBeVisible();
  await expect(page.locator('.refs')).toContainText('Blender');
  await expect(page.locator('.refs')).toContainText('Core refractive index');
  await expect(page.locator('.placeholder')).toHaveCount(0);
  expect(errors).toEqual([]);
});
