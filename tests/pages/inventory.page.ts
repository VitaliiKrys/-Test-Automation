import { type Page } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductCard } from '../components/product-card.component';
export class InventoryPage {
  readonly header: Header;
  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
  }
  get cards() { return this.page.locator('.inventory_item'); }
  get title() { return this.page.getByTestId('title'); }
  async open() { await this.page.goto('/inventory.html'); }
  product(name: string) {
    return new ProductCard(this.cards.filter({
      has: this.page.getByText(name,{exact:true}) }));
  }
  async sortBy(option: 'az'|'za'|'lohi'|'hilo') {
    await this.page.getByTestId('product-sort-container').selectOption(option);
  }
  async prices() {
    return (await this.cards.getByTestId('inventory-item-price').allTextContents())
      .map(t => Number(t.replace('$','')));
  }
}
