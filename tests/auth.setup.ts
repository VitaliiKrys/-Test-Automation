import { test as setup, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { LoginPage } from './pages/login.page';
setup('standard user authentication', async ({page}) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('standard_user','secret_sauce');
  await expect(page).toHaveURL(/inventory/);
  mkdirSync('.auth',{recursive:true});
  await page.context().storageState({path:'.auth/standard.json'});
});
