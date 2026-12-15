import { test, expect } from '../fixtures/internet';
test('Dynamic loading',async ({dynamic:p})=>{
  await p.openLoading(); await p.start();
  await expect(p.finish).toBeVisible({timeout:15000});
  await expect(p.finish).toHaveText('Hello World!');
  await expect(p.loading).toBeHidden();
});
test('Enable input',async ({dynamic:p})=>{
  await p.openControls(); await expect(p.input).toBeDisabled();
  await p.enable(); await expect(p.input).toBeEnabled();
  await expect(p.message).toHaveText("It's enabled!");
  await expect(p.disableButton).toBeVisible();
  await p.fill('Variant 9'); await expect(p.input).toHaveValue('Variant 9');
});
test('Disable input',async ({dynamic:p})=>{
  await p.openControls(); await expect(p.input).toBeDisabled();
  await p.enable(); await expect(p.input).toBeEnabled();
  await expect(p.message).toHaveText("It's enabled!");
  await p.disable(); await expect(p.input).toBeDisabled();
  await expect(p.message).toHaveText("It's disabled!");
  await expect(p.enableButton).toBeVisible();
});
