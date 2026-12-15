import { test, expect } from '../fixtures/internet';
test.beforeEach(async ({dialogs:p})=>{await p.open();});
test('Alert',async ({dialogs:p})=>{
  expect(await p.alert()).toEqual({type:'alert',message:'I am a JS Alert'});
  await expect(p.result).toHaveText('You successfully clicked an alert');
});
test('Confirm cancel',async ({dialogs:p})=>{
  await p.cancel(); await expect(p.result).toHaveText('You clicked: Cancel');
});
test('Prompt',async ({dialogs:p})=>{
  await p.prompt('Тестове значення');
  await expect(p.result).toHaveText('You entered: Тестове значення');
});
