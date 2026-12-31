/* Eat: the stop of the day, the tray and the form for hiring the van. */
export const alone = true;

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.locator('.days button').nth(3).click();
  await is('another day has another stop', async () => (await page.locator('.days [aria-pressed=true]').count()) === 1 && (await page.locator('.stops li:visible').count()) === 1);
  await shot(page, 'street');
  const food = await open('food.html');
  await food.locator('[data-more]').first().click();
  await food.locator('[data-more]').nth(2).click();
  await food.locator('[data-more]').nth(2).click();
  await is('the tray holds two lines and a sum', async () => (await food.locator('[data-lines] li').count()) === 2 && /\d\.\d\d/.test(await food.locator('[data-sum]').textContent()));
  await shot(food, 'tray');
  await food.locator('[data-clear]').click();
  await is('the tray can be cleared', async () => food.locator('[data-empty]').isVisible());
  await food.locator('input[name=plants]').check();
  await is('the filter leaves fewer dishes', async () => (await food.locator('[data-dish]:visible').count()) < (await food.locator('[data-dish]').count()));
  const hire = await open('hire.html');
  await hire.locator('#guests').fill('12');
  await hire.locator('form .btn[type=submit]').click();
  await is('a party that is too small is told so', async () => (await hire.locator('#guests-error').textContent()).includes('from 40 to 400'));
};
