import { test, expect } from '../fixtures';
test('intentional diagnostic: 7 instead of 6',async ({inventoryPage:p})=>{
  await expect(p.cards).toHaveCount(7,{timeout:3000});
});
