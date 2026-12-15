import { type Page } from '@playwright/test';
export class DialogsPage {
  constructor(private readonly page:Page) {}
  get result() { return this.page.locator('#result'); }
  async open() { await this.page.goto('/javascript_alerts'); }
  async alert() {
    let details={type:'',message:''};
    this.page.once('dialog',async d=>{
      details={type:d.type(),message:d.message()}; await d.accept();
    });
    await this.page.getByRole('button',{name:'Click for JS Alert'}).click();
    return details;
  }
  async cancel() {
    this.page.once('dialog',d=>d.dismiss());
    await this.page.getByRole('button',{name:'Click for JS Confirm'}).click();
  }
  async prompt(text:string) {
    this.page.once('dialog',d=>d.accept(text));
    await this.page.getByRole('button',{name:'Click for JS Prompt'}).click();
  }
}
