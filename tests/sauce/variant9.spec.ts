import { test, expect } from '../fixtures';
import { makeCustomer } from '../data/factories';
test('variant 9: purchase two products',async ({preparedCart,checkoutPage:x}) => {
  await preparedCart.checkout(); await x.fillCustomer(makeCustomer());
  await expect(x.overviewItems).toHaveCount(2);
  await expect(x.subtotal).toHaveText('Item total: $39.98');
  await x.finish();
  await expect(x.completeHeader).toHaveText('Thank you for your order!');
});
test('variant 9: missing first name',async ({preparedCart,checkoutPage:x}) => {
  await preparedCart.checkout();
  await x.fillCustomer(makeCustomer({firstName:''}));
  await expect(x.error).toContainText('First Name is required');
});
test.describe('variant 9: custom cart',()=>{
  test.use({cartProducts:['Sauce Labs Onesie','Sauce Labs Bike Light']});
  test('remove one item and finish',async ({preparedCart,checkoutPage:x}) => {
    await preparedCart.remove('Sauce Labs Onesie');
    await expect(preparedCart.items).toHaveCount(1);
    await preparedCart.checkout(); await x.fillCustomer(makeCustomer());
    await expect(x.overviewItems).toHaveCount(1);
    await expect(x.subtotal).toHaveText('Item total: $9.99');
    await x.finish();
    await expect(x.completeHeader).toHaveText('Thank you for your order!');
  });
});
