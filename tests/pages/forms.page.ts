import { type Page } from '@playwright/test';
export class FormsPage {
  constructor(private readonly page:Page) {}
  get dropdown() { return this.page.locator('#dropdown'); }
  get selectedOption() { return this.dropdown.locator('option:checked'); }
  get boxes() { return this.page.locator('#checkboxes input[type=checkbox]'); }
  private get slider() { return this.page.locator('input[type=range]'); }
  get range() { return this.page.locator('#range'); }
  async openDropdown() { await this.page.goto('/dropdown'); }
  async openCheckboxes() { await this.page.goto('/checkboxes'); }
  async openSlider() { await this.page.goto('/horizontal_slider'); }
  async select(value:string) { await this.dropdown.selectOption(value); }
  async setCheckboxes() {
    await this.boxes.nth(0).check(); await this.boxes.nth(1).uncheck();
  }
  async setSlider(steps:number) {
    await this.slider.focus(); await this.slider.press('Home');
    for(let i=0;i<steps;i++) await this.slider.press('ArrowRight');
  }
}
