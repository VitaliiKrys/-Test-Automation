import { type Page } from '@playwright/test';
import { type Customer } from '../data/factories';
export class CheckoutPage {
  constructor(private readonly page: Page) {}
  get error() { return this.page.getByTestId('error'); }
  get completeHeader() { return this.page.getByTestId('complete-header'); }
  get overviewItems() { return this.page.getByTestId('inventory-item'); }
  item(name: string) { return this.overviewItems.filter({hasText:name}); }
  get subtotal() { return this.page.getByTestId('subtotal-label'); }
  get tax() { return this.page.getByTestId('tax-label'); }
  get total() { return this.page.getByTestId('total-label'); }
  async prices() { return this.overviewItems.getByTestId('inventory-item-price').allTextContents(); }
  async fillCustomer(c: Customer) {
    await this.page.getByTestId('firstName').fill(c.firstName);
    await this.page.getByTestId('lastName').fill(c.lastName);
    await this.page.getByTestId('postalCode').fill(c.postalCode);
    await this.page.getByRole('button',{name:'Continue',exact:true}).click();
  }
  async finish() { await this.page.getByRole('button',{name:'Finish'}).click(); }
}
