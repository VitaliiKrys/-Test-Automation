import { type Locator } from '@playwright/test';
export class ProductCard {
  constructor(readonly root: Locator) {}
  get name() { return this.root.getByTestId('inventory-item-name'); }
  get price() { return this.root.getByTestId('inventory-item-price'); }
  get addButton() { return this.root.getByRole('button', {name:'Add to cart'}); }
  get removeButton() { return this.root.getByRole('button', {name:'Remove'}); }
  async addToCart() { await this.addButton.click(); }
  async remove() { await this.removeButton.click(); }
}
