/* Agile: the ceiling decides who fits, an evening is put together and goes into the form. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const fits = async () => parseInt(await page.locator('[data-count]').textContent(), 10);
  const before = await fits();
  await page.locator('#high').fill('250');
  await is('a low ceiling sends acts home', async () => (await fits()) < before);
  await is('the first act says what is missing', async () => /lacks 240 cm/.test(await page.locator('[data-need]').textContent()));
  await is('and cannot be taken', async () => page.locator('[data-add]').isDisabled());
  await shot(page, 'low');
  await page.locator('#high').fill('860');
  await page.getByLabel('Silk').check();
  await page.locator('[data-add]').click();
  await is('silk is in the evening', async () => /Silk/.test(await page.locator('[data-list]').textContent()));
  await is('the form gets both acts', async () => /Folded, Silk/.test(await page.locator('#note').inputValue()));
  await page.getByRole('button', { name: 'Take out Folded' }).click();
  await is('an act can go again', async () => (await page.locator('[data-list] li').count()) === 1);
};
