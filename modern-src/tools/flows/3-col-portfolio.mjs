/* Three Rolls: the rail changes, a wall is papered and counted, and the order knows all of it. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('button', { name: 'Animals' }).click();
  await is('three animals hang on the rail', async () => (await page.locator('[data-roll=Animals]:visible').count()) === 3 && (await page.getByRole('button', { name: 'Animals' }).getAttribute('aria-pressed')) === 'true');
  await shot(page, 'animals');
  await page.getByRole('button', { name: 'Next roll in column 2' }).click();
  await is('one column changes alone', async () => (await page.locator('[data-roll=Shapes]:visible').count()) === 1);
  await page.getByRole('link', { name: 'Try Heron, Waiting on a wall' }).click();
  await page.waitForLoadState();
  await is('a wall of 3.8 by 2.6 m takes 8 strips and 3 rolls', async () => (await page.locator('[data-rolls]').textContent()) === '3 rolls' && (await page.locator('[data-sum]').textContent()).includes('8 strips of 3.20 m, 3 from each roll'));
  await page.locator('#wide').fill('600');
  await is('a wider wall needs more', async () => (await page.locator('[data-rolls]').textContent()) === '4 rolls');
  await page.getByLabel('Dusk').check({ force: true });
  await shot(page, 'dusk');
  await page.getByRole('link', { name: 'Order this paper' }).click();
  await page.waitForLoadState();
  await is('the order is filled in', async () => (await page.locator('#paper').inputValue()) === 'Heron, Waiting' && (await page.locator('#way').inputValue()) === 'Dusk' && (await page.locator('#rolls').inputValue()) === '4');
};
