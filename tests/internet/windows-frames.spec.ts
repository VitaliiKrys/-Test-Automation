import { test, expect } from '../fixtures/internet';
test('New window',async ({windows:p})=>{
  await p.open(); const opened=await p.openWindow();
  try {
    await expect(opened.heading).toHaveText('New Window');
    await expect(p.heading).toHaveText('Opening a new window');
  } finally {await opened.page.close();}
});
test('Iframe editor',async ({windows:p})=>{
  await p.openIframe(); await expect(p.editor).toBeVisible();
  // The public demo sometimes ships TinyMCE in read-only mode.
  // Report that as skipped, not as a false pass.
  test.skip(!(await p.editor.isEditable()),'TinyMCE is read-only on this stand');
  await p.fillEditor('Текст, уведений автотестом');
  await expect(p.editor).toContainText('Текст, уведений автотестом');
});
