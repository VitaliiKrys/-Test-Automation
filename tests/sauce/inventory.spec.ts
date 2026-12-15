import { test, expect } from '../fixtures';
test('six products',async ({inventoryPage:p}) => {
  await expect(p.cards).toHaveCount(6);
});
test('add product',async ({inventoryPage:p}) => {
  await expect(p.header.cartBadge).toHaveCount(0);
  await p.product('Sauce Labs Backpack').addToCart();
  await expect(p.header.cartBadge).toHaveText('1');
});
test('remove product',async ({inventoryPage:p}) => {
  const product=p.product('Sauce Labs Bike Light');
  await product.addToCart(); await product.remove();
  await expect(p.header.cartBadge).toHaveCount(0);
  await expect(product.addButton).toBeVisible();
});
test('price sort ascending',async ({inventoryPage:p}) => {
  await expect(p.cards).toHaveCount(6); await p.sortBy('lohi');
  await expect.poll(async () => {
    const a=await p.prices();
    return a.length===6 && a.every((v,i)=>i===0 || v>=a[i-1]);
  }).toBe(true);
});
test('find product after sort',async ({inventoryPage:p}) => {
  await p.sortBy('za');
  const product=p.product('Sauce Labs Backpack');
  await expect(product.root).toHaveCount(1);
  await expect(product.name).toHaveText('Sauce Labs Backpack');
});
