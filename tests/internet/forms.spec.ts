import { test, expect } from '../fixtures/internet';
test('Dropdown',async ({forms:p})=>{
  await p.openDropdown(); await p.select('2');
  await expect(p.dropdown).toHaveValue('2');
  await expect(p.selectedOption).toHaveText('Option 2');
});
test('Checkboxes',async ({forms:p})=>{
  await p.openCheckboxes(); await expect(p.boxes).toHaveCount(2);
  await p.setCheckboxes(); await expect(p.boxes.nth(0)).toBeChecked();
  await expect(p.boxes.nth(1)).not.toBeChecked();
});
test('Slider',async ({forms:p})=>{
  await p.openSlider(); await p.setSlider(3);
  await expect(p.range).toHaveText('1.5');
});
