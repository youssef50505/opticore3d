import { expect, test } from '@playwright/test';

test.describe('light demo', () => {
  test('trapped below acceptance angle, leaks above it', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#light');
    await expect(page.locator('#verdict h3')).toContainText('محبوس');
    await page.screenshot({ path: 'test-results/shots/light-guided-mobile.png' });

    await page.locator('#angle').fill('25');
    await expect(page.locator('#verdict h3')).toContainText('يتسرب');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test-results/shots/light-leak-mobile.png' });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('#angle').fill('8');
    await page.waitForTimeout(1200);
    await page.screenshot({ path: 'test-results/shots/light-desktop.png' });
    expect(errors).toEqual([]);
  });
});
