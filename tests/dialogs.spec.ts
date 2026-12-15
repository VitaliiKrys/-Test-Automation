import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => { await page.goto('/javascript_alerts'); });
test('Alert', async ({ page }) => {
  page.once('dialog', async dialog => {
    const type = dialog.type(), message = dialog.message();
    await dialog.accept();
    expect(type).toBe('alert');
    expect(message).toBe('I am a JS Alert');
  });
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});
test('Confirm cancel', async ({ page }) => {
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});
test('Prompt', async ({ page }) => {
  page.once('dialog', dialog => dialog.accept('Тестове значення'));
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: Тестове значення');
});
