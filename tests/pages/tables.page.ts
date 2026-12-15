import { type Page } from '@playwright/test';
export class TablesPage {
  constructor(private readonly page:Page) {}
  get rows() { return this.page.locator('#table1 tbody tr'); }
  get names() { return this.rows.locator('td:first-child'); }
  get amounts() { return this.rows.locator('td:nth-child(4)'); }
  async open() { await this.page.goto('/tables'); }
  email(name:string) { return this.rows.filter({hasText:name}).locator('td').nth(2); }
  due(name:string) { return this.rows.filter({hasText:name}).locator('td').nth(3); }
  async sortLastName() { await this.page.locator('#table1 thead th').first().click(); }
  async sum() {
    return (await this.amounts.allTextContents())
      .map(t=>Number(t.replace('$',''))).reduce((s,n)=>s+n,0);
  }
}
