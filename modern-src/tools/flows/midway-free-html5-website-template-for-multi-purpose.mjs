/* The Midway: rides on and off the strip, the last tokens, the nights that fit, the wheel and the gap in the field. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const say = (name) => page.locator(`[data-say="${name}"]`).textContent();
  await page.getByRole('button', { name: 'Start again' }).click();
  await is('an empty evening costs nothing', async () => (await say('price')) === '€0');
  for (const ride of ['wheel', 'waltzer', 'chips']) await page.locator(`[data-ride=${ride}]`).click();
  await is('nine tokens are gone', async () => (await say('left')).startsWith('15 of 24'));
  await is('food comes after spinning, the wheel last', async () => (await page.locator('[data-order] b').allTextContents()).join() === 'Waltzer,Hot Chips,Big Wheel');
  for (const ride of ['dodgems', 'ghost', 'chairs', 'helter', 'pigs', 'ducks']) await page.locator(`[data-ride=${ride}]`).click();
  await is('a ride that costs too much is closed', async () => page.locator('[data-ride=coconuts]').isDisabled());
  await shot(page, 'strip');
  const nights = page.locator('.calendar li[data-tags]:visible');
  const all = await nights.count();
  await page.locator('[name=night]').nth(1).check({ force: true });
  await is('the filter leaves fewer nights', async () => (await nights.count()) > 0 && (await nights.count()) < all);
  await page.locator('#front').fill('12');
  await is('the gap is measured', async () => !(await page.locator('[data-gap-say]').textContent()).startsWith('18'));
  await page.getByRole('button', { name: 'Ask for a place' }).click();
  await is('the ride is asked for', async () => page.locator('#ride').evaluate((field) => field === document.activeElement));
};
