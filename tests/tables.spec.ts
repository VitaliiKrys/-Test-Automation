import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => { await page.goto('/tables'); });
test('Row count', async ({ page }) => {
  await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
});
test('Find Conway', async ({ page }) => {
  const row = page.locator('#table1 tbody tr').filter({ hasText: 'Conway' });
  await expect(row.locator('td').nth(2)).toHaveText('tconway@earthlink.net');
  await expect(row.locator('td').nth(3)).toHaveText('$50.00');
});
test('Sort last names', async ({ page }) => {
  const names = page.locator('#table1 tbody tr td:first-child');
  await expect(names).toHaveCount(4);
  const expected = (await names.allTextContents()).sort();
  await page.locator('#table1 thead th').first().click();
  await expect(names).toHaveText(expected);
});
test('Sum due', async ({ page }) => {
  const amounts = page.locator('#table1 tbody tr td:nth-child(4)');
  await expect(amounts).toHaveCount(4);
  await expect.poll(async () => (await amounts.allTextContents())
    .map(t => Number(t.replace('$', ''))).reduce((s, n) => s + n, 0))
    .toBeCloseTo(251, 2);
});
