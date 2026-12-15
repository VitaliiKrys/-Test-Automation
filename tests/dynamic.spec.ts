import { test, expect } from '@playwright/test';
test('Dynamic loading', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.locator('#finish')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#finish')).toHaveText('Hello World!');
  await expect(page.locator('#loading')).toBeHidden();
});
