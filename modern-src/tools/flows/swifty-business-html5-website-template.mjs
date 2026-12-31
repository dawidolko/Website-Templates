/* Swifty: load the van, take the list along to the form, and turn a moving day into dates. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const text = (query) => page.locator(query).textContent();
  await is('two rooms go into the Heron', async () => (await text('[data-name]')) === 'Heron');
  await page.getByRole('button', { name: 'A house' }).click();
  await is('a house needs the Ox', async () => (await text('[data-name]')) === 'Ox' && (await page.locator('.thing').count()) > 80);
  await shot(page, 'house');
  for (let index = 0; index < 8; index += 1) await page.getByRole('button', { name: 'More: Boxes' }).click();
  for (let index = 0; index < 9; index += 1) await page.getByRole('button', { name: 'More: Double beds' }).click();
  await is('too much for one van means more trips', async () => /times$/.test(await text('[data-name]')));
  await page.getByRole('button', { name: 'Empty it' }).click();
  await is('an empty van costs nothing', async () => (await text('[data-price]')) === '€0');
  await page.getByRole('button', { name: 'More: Pianos' }).click();
  await is('a piano fits into the small van', async () => (await text('[data-name]')) === 'Minnow' && (await page.locator('.thing').count()) === 1);
  await page.getByRole('link', { name: 'Book this van' }).click();
  await is('the list comes along', async () => /1 pianos/.test(await text('[data-list]')) && /Minnow/.test(await text('[data-sum]')));
  await page.getByRole('button', { name: 'Ask for this day' }).click();
  await is('the day is asked for first', async () => page.locator('#date').evaluate((field) => field === document.activeElement));
  const weeks = await open('weeks.html');
  await is('there are twelve dates', async () => (await weeks.locator('time[datetime^="20"]').count()) === 12);
  const next = weeks.locator('[data-state="next"] input');
  const name = await weeks.locator('[data-state="next"] strong').textContent();
  await next.check();
  await is('a tick moves the next thing on', async () => (await weeks.locator('[data-state="next"] strong').textContent()) !== name);
  await weeks.reload();
  await is('the tick is still there', async () => (await weeks.locator('[data-state="done"]').count()) === 1);
};
