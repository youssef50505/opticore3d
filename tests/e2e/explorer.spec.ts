import { expect, test } from '@playwright/test';

const SIZES = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

test.describe('explorer', () => {
  for (const s of SIZES) {
    test(`renders 3D model without console errors @ ${s.name}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.setViewportSize({ width: s.width, height: s.height });
      await page.goto('/');
      await expect(page.locator('#stage-msg')).toBeHidden({ timeout: 30_000 });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `test-results/shots/explorer-${s.name}.png` });
      expect(errors).toEqual([]);
    });
  }

  test('select layer from list, explode, switch to fiber', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('#stage-msg')).toBeHidden({ timeout: 30_000 });
    await page.locator('[data-layer="sheath"]').click();
    await expect(page.locator('.card h3')).toContainText('الغلاف الخارجي');
    await page.locator('[data-layer="sheath"]').click(); // toggle off
    await expect(page.locator('.card')).toContainText('اضغط على طبقة');
    await page.locator('#explode').fill('100');
    await page.waitForTimeout(800);
    await page.screenshot({ path: 'test-results/shots/explorer-exploded.png' });
    await page.locator('[data-mode="fiber"]').click();
    await page.locator('[data-layer="cladding"]').click();
    await expect(page.locator('.card')).toContainText('125');
    await page.waitForTimeout(900);
    await page.screenshot({ path: 'test-results/shots/fiber-cladding.png' });
  });

  test('language switch flips direction', async ({ page }) => {
    await page.goto('/');
    await page.locator('#lang').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('.seg')).toContainText('Full cable');
  });
});
