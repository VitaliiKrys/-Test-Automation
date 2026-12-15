import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests', timeout: 45000, expect: { timeout: 10000 },
  fullyParallel: true, workers: 2,
  reporter: [['html', { open: 'never' }], ['list']],
  use: { baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',
    trace: 'retain-on-failure', screenshot: 'only-on-failure',
    actionTimeout: 15000, acceptDownloads: true },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
