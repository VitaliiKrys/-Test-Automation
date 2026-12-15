import { test, expect } from '../fixtures';
import { makeCustomer } from '../data/factories';
import { money, toCents } from '../data/money';
for (const products of [
  ['Sauce Labs Backpack'],
  ['Sauce Labs Bike Light','Sauce Labs Backpack','Sauce Labs Bolt T-Shirt']
]) {
  test.describe('Totals: '+products.length,()=>{
    test.use({cartProducts:products});
    test('subtotal and tax',async ({preparedCart,checkoutPage:x}) => {
      await preparedCart.checkout();
      await x.fillCustomer(makeCustomer());
      await expect(x.overviewItems).toHaveCount(products.length);
      for (const name of products) await expect(x.item(name)).toHaveCount(1);
      const prices=await x.prices();
      expect(prices).toHaveLength(products.length);
      const sum=prices.reduce((s,v)=>s+toCents(v),0);
      await expect(x.subtotal).toHaveText('Item total: $'+money(sum));
      await expect(x.tax).toHaveText(/^Tax: \$\d+\.\d{2}$/);
      await expect(x.total).toHaveText(/^Total: \$\d+\.\d{2}$/);
      await expect.poll(async () =>
        toCents(await x.total.innerText()) - sum -
        toCents(await x.tax.innerText())).toBe(0);
    });
  });
}
