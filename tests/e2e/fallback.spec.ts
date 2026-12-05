import { expect, test } from '@playwright/test';

test('interactive SVG fallback works when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.fallback-svg')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('#stage canvas')).toBeHidden();
  await expect(page.locator('#stage-msg')).toContainText('تعذّر عرض المجسم');
  await page.screenshot({ path: 'test-results/shots/fallback-mobile.png' });

  await page.locator('.fallback-part[data-layer="sheath"]').click({ position: { x: 5, y: 112 } });
  await expect(page.locator('.card h3')).toContainText('الغلاف الخارجي');
  await page.locator('[data-mode="fiber"]').click();
  await expect(page.locator('.fallback-part[data-layer="coating"]')).toBeVisible();
  await page.locator('.fallback-part[data-layer="core"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.card h3')).toContainText('القلب');
});

test('returns to WebGL after its context is restored', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('#stage canvas');
  await expect(page.locator('#stage-msg')).toBeHidden({ timeout: 30_000 });

  await canvas.dispatchEvent('webglcontextlost');
  await expect(page.locator('.fallback-svg')).toBeVisible();
  await canvas.dispatchEvent('webglcontextrestored');
  await expect(page.locator('.fallback-svg')).toHaveCount(0);
  await expect(canvas).toBeVisible();
});
