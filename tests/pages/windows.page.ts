import { type Page } from '@playwright/test';
export class WindowsPage {
  constructor(private readonly page:Page) {}
  get heading() { return this.page.locator('h3'); }
  get editor() { return this.page.frameLocator('#mce_0_ifr').locator('#tinymce'); }
  async open() { await this.page.goto('/windows'); }
  async openWindow() {
    const pending=this.page.context().waitForEvent('page');
    await this.page.getByRole('link',{name:'Click Here'}).click();
    const opened=await pending; await opened.waitForLoadState();
    return {page:opened,heading:opened.locator('h3')};
  }
  async openIframe() { await this.page.goto('/iframe'); }
  async fillEditor(text:string) { await this.editor.fill(text); }
}
