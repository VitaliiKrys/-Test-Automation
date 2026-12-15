import { defineConfig, devices } from '@playwright/test';
import config from './playwright.config';
export default defineConfig({
  ...config, fullyParallel:false, workers:1,
  projects:[
    {name:'setup',testMatch:/auth\.setup\.ts/,use:{baseURL:process.env.SAUCE_URL||'https://www.saucedemo.com'}},
    {name:'diagnostic',testMatch:'**/diagnostics/*.spec.ts',dependencies:['setup'],
      use:{...devices['Desktop Chrome'],baseURL:process.env.SAUCE_URL||'https://www.saucedemo.com',
        storageState:'.auth/standard.json'}}
  ]
});
