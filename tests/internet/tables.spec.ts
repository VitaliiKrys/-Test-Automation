import { test, expect } from '../fixtures/internet';
test.beforeEach(async ({tables:p})=>{await p.open();});
test('Row count',async ({tables:p})=>{await expect(p.rows).toHaveCount(4);});
test('Find Conway',async ({tables:p})=>{
  await expect(p.email('Conway')).toHaveText('tconway@earthlink.net');
  await expect(p.due('Conway')).toHaveText('$50.00');
});
test('Sort last names',async ({tables:p})=>{
  await expect(p.names).toHaveCount(4);
  const expected=(await p.names.allTextContents()).sort();
  await p.sortLastName(); await expect(p.names).toHaveText(expected);
});
test('Sum due',async ({tables:p})=>{
  await expect(p.amounts).toHaveCount(4);
  await expect.poll(()=>p.sum()).toBeCloseTo(251,2);
});
