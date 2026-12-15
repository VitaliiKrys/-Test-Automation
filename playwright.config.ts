import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests', timeout: 45000, fullyParallel: true,
  expect: { timeout: 10000 }, workers: 4, retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure',
    testIdAttribute: 'data-test', acceptDownloads: true,
    ...(process.env.PW_PROXY_SERVER ? {proxy:{server:process.env.PW_PROXY_SERVER}} : {}) },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/,
      use: { baseURL: process.env.SAUCE_URL || 'https://www.saucedemo.com' } },
    { name: 'chromium', testMatch: '**/sauce/*.spec.ts',
      dependencies: ['setup'], use: { ...devices['Desktop Chrome'],
        baseURL: process.env.SAUCE_URL || 'https://www.saucedemo.com',
        storageState: '.auth/standard.json' } },
    { name: 'internet', testMatch: '**/internet/*.spec.ts',
      use: { ...devices['Desktop Chrome'],
        baseURL: process.env.INTERNET_URL || 'https://the-internet.herokuapp.com' } }
  ]
});
