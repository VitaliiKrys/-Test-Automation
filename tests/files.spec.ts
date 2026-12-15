import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';
test('Upload', async ({ page }) => {
  await page.goto('/upload');
  await page.locator('#file-upload').setInputFiles(path.join(__dirname, 'files', 'upload-sample.txt'));
  await page.locator('#file-submit').click();
  await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
});
test('Download', async ({ page }, testInfo) => {
  await page.goto('/download');
  const link = page.locator('#content a').filter({ hasText: /\S/ }).first();
  await expect(link).toBeVisible();
  const pending = page.waitForEvent('download');
  await link.click();
  const download = await pending;
  expect(download.suggestedFilename()).toBeTruthy();
  const target = testInfo.outputPath(path.basename(download.suggestedFilename()));
  await download.saveAs(target);
  expect(fs.existsSync(target)).toBe(true);
  expect(fs.statSync(target).size).toBeGreaterThan(0);
});
