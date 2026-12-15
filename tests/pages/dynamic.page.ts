import { type Page } from '@playwright/test';
export class DynamicPage {
  constructor(private readonly page:Page) {}
  private get form() { return this.page.locator('#input-example'); }
  get input() { return this.form.getByRole('textbox'); }
  get message() { return this.form.locator('#message'); }
  get enableButton() { return this.form.getByRole('button',{name:'Enable',exact:true}); }
  get disableButton() { return this.form.getByRole('button',{name:'Disable',exact:true}); }
  get finish() { return this.page.locator('#finish'); }
  get loading() { return this.page.locator('#loading'); }
  async openLoading() { await this.page.goto('/dynamic_loading/2'); }
  async openControls() { await this.page.goto('/dynamic_controls'); }
  async start() { await this.page.getByRole('button',{name:'Start'}).click(); }
  async enable() { await this.enableButton.click(); }
  async disable() { await this.disableButton.click(); }
  async fill(text:string) { await this.input.fill(text); }
}
