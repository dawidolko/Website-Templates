/* Recto: another sheet dyes the page, a sheet that stays, the envelope, a shadow with its CSS and the spine of a book. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const say = (name) => page.locator(`[data-say="${name}"]`).first().textContent();
  const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const before = await paper();
  await page.getByRole('radio', { name: 'Lemon' }).press('Space');
  await is('the page takes the colour of the sheet', async () => (await paper()) !== before);
  await is('the ink is easy to read on it', async () => parseFloat(await say('ink')) >= 7);
  await shot(page, 'dyed');
  const dyed = await paper();
  await page.getByRole('button', { name: 'Keep this sheet' }).click();
  await page.reload();
  await is('a kept sheet is there after a reload', async () => (await paper()) === dyed);
  await page.getByRole('button', { name: 'Forget this sheet' }).click();
  await page.getByRole('button', { name: 'Put it in the envelope' }).click();
  await is('four sheets are in the envelope', async () => (await page.locator('[data-envelope] i').count()) === 4);
  await page.locator('[name=lie][value=curled]').check({ force: true });
  await page.locator('#high').fill('40');
  await is('the CSS belongs to the chosen shadow', async () => /border-end-end-radius/.test(await page.locator('[data-code]').textContent()));
  const spine = await say('spine');
  await page.locator('#pages').fill('800');
  await is('more pages make a thicker spine', async () => parseFloat(await say('spine')) > parseFloat(spine));
  await page.getByRole('button', { name: 'Send me the envelope' }).click();
  await is('the name is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement));
};
