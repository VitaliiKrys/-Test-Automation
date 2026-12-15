import { test, expect } from '../fixtures/internet';
import path from 'node:path';
import fs from 'node:fs';
test('Upload',async ({files:p})=>{
  await p.openUpload();
  const name=await p.upload(); await expect(p.uploaded).toHaveText(name);
});
test('Download',async ({files:p},info)=>{
  await p.openDownload();
  const file=await p.download();
  expect(file.suggestedFilename()).toBeTruthy();
  const target=info.outputPath(path.basename(file.suggestedFilename()));
  await file.saveAs(target);
  expect(fs.statSync(target).size).toBeGreaterThan(0);
});
