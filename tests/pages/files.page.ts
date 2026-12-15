import { type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
export class FilesPage {
  constructor(private readonly page:Page) {}
  get uploaded() { return this.page.locator('#uploaded-files'); }
  async openUpload() { await this.page.goto('/upload'); }
  async openDownload() { await this.page.goto('/download'); }
  async upload() {
    const name='lab8-'+randomUUID()+'.txt';
    await this.page.locator('#file-upload').setInputFiles({
      name,mimeType:'text/plain',buffer:Buffer.from('Lab 8, variant 9')
    });
    await this.page.locator('#file-submit').click();
    return name;
  }
  async download() {
    const link=this.page.locator('#content a').filter({hasText:/\S/}).first();
    const pending=this.page.waitForEvent('download');
    await link.click();
    return await pending;
  }
}
