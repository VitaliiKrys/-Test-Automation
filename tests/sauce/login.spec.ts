import { test, expect } from '../fixtures';
test.use({storageState:{cookies:[],origins:[]}});
test('valid login',async ({loginPage,page}) => {
  await loginPage.open(); await loginPage.loginAs('standard_user','secret_sauce');
  await expect(page).toHaveURL(/inventory/);
  await expect(loginPage.catalogTitle).toBeVisible();
});
for (const [user,password,error] of [
  ['locked_out_user','secret_sauce','locked out'],
  ['standard_user','wrong','do not match'],
  ['','', 'Username is required']
]) test('invalid login: '+error,async ({loginPage,page}) => {
  await loginPage.open(); await loginPage.loginAs(user,password);
  await expect(loginPage.error).toContainText(error);
  await expect(page).not.toHaveURL(/inventory/);
});
