/* Shady Side: the sun, the shadows and the two ways through town. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const advice = () => page.locator('[data-advice]').textContent();
  await is('the shady way is compared with the short one', async () => /metres more|the shady one as well/.test(await advice()));
  const way = await page.locator('[data-dark]').getAttribute('d');
  await page.locator('#time').fill('9');
  await is('the shadows move with the sun', async () => /^0?9:00$/.test(await page.locator('[data-clock]').first().textContent()) && (await page.locator('[data-dark]').getAttribute('d')) !== way);
  await shot(page, 'morning');
  const high = await page.locator('[data-high]').textContent();
  await page.locator('input[name=place]').last().check({ force: true });
  await is('another place has another sun', async () => (await page.locator('[data-high]').textContent()) !== high);
  await page.getByRole('button', { name: 'Put my town on the list' }).click();
  await is('the town is asked for', async () => (await page.locator('#town-error').textContent()).length > 0);
};
