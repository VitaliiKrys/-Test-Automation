import { test, expect } from '@playwright/test';
test('New window', async ({ page, context }) => {
  await page.goto('/windows');
  const pending = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const newPage = await pending;
  try {
    await newPage.waitForLoadState();
    await expect(newPage.locator('h3')).toHaveText('New Window');
    await expect(page.locator('h3')).toHaveText('Opening a new window');
  } finally { await newPage.close(); }
});
test('Iframe editor', async ({ page }) => {
  await page.goto('/iframe');
  const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  await expect(editor).toBeEditable();
  await editor.fill('Текст, уведений автотестом');
  await expect(editor).toContainText('Текст, уведений автотестом');
});
