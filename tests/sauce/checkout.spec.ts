import { test, expect } from '../fixtures';
import { makeCustomer } from '../data/factories';
test('complete order',async ({inventoryPage:p,cartPage:c,checkoutPage:x}) => {
  await p.product('Sauce Labs Bike Light').addToCart();
  await p.header.openCart(); await c.checkout();
  await x.fillCustomer(makeCustomer()); await x.finish();
  await expect(x.completeHeader).toHaveText('Thank you for your order!');
});
test('missing last name',async ({inventoryPage:p,cartPage:c,checkoutPage:x}) => {
  await p.product('Sauce Labs Onesie').addToCart();
  await p.header.openCart(); await c.checkout();
  await x.fillCustomer(makeCustomer({lastName:''}));
  await expect(x.error).toContainText('Last Name is required');
});
