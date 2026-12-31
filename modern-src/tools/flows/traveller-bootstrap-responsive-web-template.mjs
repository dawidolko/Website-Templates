/* Traveller: the planner, the trip filter, the packing list and the question form. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.locator('.planner__trips input').nth(2).check({ force: true });
  await is('the planner takes the length of the trip', async () => (await page.locator('.planner__days strong').textContent()) === '7');
  await page.locator('#days').focus();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await is('fewer days end at an earlier control', async () => page.locator('.planner__card').getByText('Refuge').isVisible());
  await shot(page, 'planner');
  await page.locator('.notch', { hasText: 'Easy' }).locator('input').check({ force: true });
  await is('the filter leaves the easy trips', async () => (await page.locator('.trips li:visible').count()) === 2);
  await page.locator('.planner__card .btn').click();
  await page.waitForURL(/trips\/ice\.html/);
  await page.locator('.pack input').first().check();
  await page.reload();
  await is('the packing list remembers', async () => page.locator('.pack input').first().isChecked());
  await page.locator('.next .btn').click();
  await is('the form knows the trip', async () => (await page.locator('#trip').inputValue()) === 'Along the ice');
  await page.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await page.locator('.field__error:visible').count()) > 0);
};
