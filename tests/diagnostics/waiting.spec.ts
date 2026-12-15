import { test, expect } from '../fixtures';
test.use({storageState:{cookies:[],origins:[]}});
for(const mode of ['short','auto','long']) {
  test('waiting '+mode,async ({loginPage,page})=>{
    await loginPage.open();
    await loginPage.loginAs('performance_glitch_user','secret_sauce',true);
    if(mode==='auto') await expect(page).toHaveURL(/inventory/,{timeout:20000});
    else {
      await page.waitForTimeout(mode==='short'?1000:5000);
      expect(page.url()).toMatch(/inventory/);
    }
  });
}
