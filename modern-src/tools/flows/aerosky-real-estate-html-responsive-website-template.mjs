/* Aerosky: the building slider, the choices with their price, the list of homes and the form that knows the house. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const sum = () => page.locator('.sum__total strong').textContent();
  const before = await sum();
  const month = page.locator('input[type=range]');
  await month.focus();
  await page.keyboard.press('Home');
  await is('month zero has no stage paid', async () => /€0/.test(await page.locator('.sum__paid').textContent()));
  await page.keyboard.press('End');
  await is('at the end you get the keys', async () => (await page.locator('.year__now h2').textContent()) === 'Here are the keys');
  await page.locator('input[name=floors][value="3"]').check({ force: true });
  await is('a third floor costs more', async () => (await sum()) !== before);
  await page.locator('.line__track li button').nth(2).click();
  await is('a stage can be opened by its name', async () => (await page.locator('.line__track .is-now').count()) === 1);
  await shot(page, 'frame');
  await page.locator('.sum .btn').click();
  await is('the form knows the house', async () => /3 floors/.test(await page.locator('#yours').textContent()));
  await page.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await page.locator('.field__error:visible').count()) > 0);
  const homes = await open('homes.html');
  await homes.locator('input[name=deal][value=rent]').check({ force: true });
  await is('only homes to rent stay', async () => (await homes.locator('[data-deal=buy]:visible').count()) === 0 && (await homes.locator('[data-deal=rent]:visible').count()) > 0);
  await homes.locator('.row:visible summary').first().click();
  await is('the floor plan opens', async () => homes.locator('.row:visible details svg').first().isVisible());
};
