import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { hash } from '../data/factories';
type Fixtures = { loginPage:LoginPage; inventoryPage:InventoryPage;
  cartPage:CartPage; checkoutPage:CheckoutPage; seedFaker:void;
  cartProducts:string[]; preparedCart:CartPage };
export const test = base.extend<Fixtures>({
  loginPage: async ({page},use) => { await use(new LoginPage(page)); },
  inventoryPage: async ({page},use) => {
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },
  cartPage: async ({page},use) => { await use(new CartPage(page)); },
  checkoutPage: async ({page},use) => { await use(new CheckoutPage(page)); },
  seedFaker: [async ({},use,info) => {
    faker.seed(hash(info.titlePath.join(' > '))); await use();
  },{auto:true}],
  cartProducts: [['Sauce Labs Backpack','Sauce Labs Bike Light'],{option:true}],
  preparedCart: async ({inventoryPage,cartPage,cartProducts},use) => {
    for (const name of cartProducts) await inventoryPage.product(name).addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.items).toHaveCount(cartProducts.length);
    await use(cartPage);
  }
});
export { expect };
