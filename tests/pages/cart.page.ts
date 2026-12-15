import { type Page } from '@playwright/test';
export class CartPage {
  constructor(private readonly page: Page) {}
  get items() { return this.page.locator('.cart_item'); }
  async checkout() {
    await this.page.getByRole('button',{name:'Checkout',exact:true}).click();
  }
  async remove(name: string) {
    await this.items.filter({hasText:name})
      .getByRole('button',{name:'Remove'}).click();
  }
}
