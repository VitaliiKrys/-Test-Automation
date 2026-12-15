import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => { await page.goto('/dynamic_controls'); });
test('Variant 9: enable input', async ({ page }) => {
  const form = page.locator('#input-example');
  const input = form.getByRole('textbox');
  await expect(input).toBeDisabled();
  await form.getByRole('button', { name: 'Enable', exact: true }).click();
  await expect(input).toBeEnabled();
  await expect(form.locator('#message')).toHaveText("It's enabled!");
  await expect(form.getByRole('button', { name: 'Disable', exact: true })).toBeVisible();
  await input.fill('Variant 9');
  await expect(input).toHaveValue('Variant 9');
});
test('Variant 9: disable input', async ({ page }) => {
  const form = page.locator('#input-example');
  const input = form.getByRole('textbox');
  await expect(input).toBeDisabled();
  await form.getByRole('button', { name: 'Enable', exact: true }).click();
  await expect(input).toBeEnabled();
  await expect(form.locator('#message')).toHaveText("It's enabled!");
  await form.getByRole('button', { name: 'Disable', exact: true }).click();
  await expect(input).toBeDisabled();
  await expect(form.locator('#message')).toHaveText("It's disabled!");
  await expect(form.getByRole('button', { name: 'Enable', exact: true })).toBeVisible();
});
