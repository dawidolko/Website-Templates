/* Agency: another language, a button that gets too tight, a text that is counted. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const says = page.locator('[data-says]');
  const first = await says.textContent();
  await page.locator('[name="language"]').nth(3).check();
  await is('it rains in another language', async () => (await says.textContent()) !== first && (await says.getAttribute('lang')).length === 2);
  await shot(page, 'rain');
  await page.locator('#width').fill('80');
  await is('a narrow button is too tight', async () => /do not fit/.test(await page.locator('[data-bad]').textContent()));
  await page.locator('#width').fill('240');
  await is('a wide one fits', async () => /Every language fits/.test(await page.locator('[data-bad]').textContent()));
  await page.locator('#text').fill('one two three four');
  await is('four words are counted', async () => (await page.locator('[data-count]').textContent()) === '4');
  await page.locator('#text').fill('');
  await is('no words cost nothing', async () => (await page.locator('[data-price]').textContent()) === '€0');
};
