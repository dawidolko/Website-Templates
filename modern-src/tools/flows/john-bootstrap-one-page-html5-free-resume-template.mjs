/* John Quill: change the set, the light and the seat, then the programme and the letter. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('radio', { name: 'The Wood Moves' }).check({ force: true });
  await is('the wood is on the stage', async () => (await page.locator('[data-set=wood][data-on]').count()) === 1 && (await page.locator('.set[data-on]').count()) === 1);
  await is('the light comes with the play', async () => (await page.locator('[data-stage]').getAttribute('data-light')) === 'night');
  await is('the bill tells the play', async () => page.locator('[data-for=wood]').isVisible());
  await page.locator('#seat').fill('10');
  await is('the flats slide with the seat', async () => (await page.locator('[data-set=wood] .flat').first().evaluate((flat) => new DOMMatrix(getComputedStyle(flat).transform).e)) < -100);
  await page.getByRole('radio', { name: 'Circle' }).check({ force: true });
  await shot(page, 'wood');
  const link = await open('index.html?play=roofs');
  await is('a link opens one play', async () => (await link.locator('[data-set=roofs][data-on]').count()) === 1);
  await shot(link, 'roofs');
  const chairs = await open('index.html?play=chairs', 390);
  await shot(chairs, 'chairs-phone');
  const hire = await open('hire.html');
  await hire.locator('#deep').fill('10');
  await is('a deep stage takes six rows', async () => (await hire.locator('[data-verdict]').textContent()).startsWith('Room for 6 rows'));
  await hire.getByRole('button', { name: /stage door/ }).click();
  await is('no letter without a date', async () => (await hire.locator('#premiere-error').textContent()).length > 0);
};
