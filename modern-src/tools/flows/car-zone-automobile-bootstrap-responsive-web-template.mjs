/* Car Zone: people and things decide which car fits, the price and the comparison follow. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const best = () => page.locator('[data-best]').textContent();
  await page.getByLabel('A sofa').check();
  await is('a sofa needs the van', async () => (await best()) === 'Aubergine');
  await is('the small car says why not', async () => (await page.locator('.bay', { hasText: 'Radish' }).locator('[data-cost]').textContent()) === 'too short');
  await shot(page, 'sofa');
  for (let more = 0; more < 6; more++) await page.getByRole('button', { name: 'One person more' }).click();
  await is('eight people and a sofa fit nowhere', async () => (await best()) === 'Nothing fits' && !(await page.locator('[data-book]').isVisible()));
  await page.getByLabel('A sofa').uncheck();
  await is('without it the minibus drives', async () => (await best()) === 'Pumpkin');
  await is('the form gets the trip', async () => /^Pumpkin for .* 8 people/.test(await page.locator('#note').inputValue()));
  await page.locator('#days').fill('30');
  await page.locator('#cost').fill('60');
  await is('sometimes your own car is cheaper', async () => /Keep your own car/.test(await page.locator('[data-verdict]').textContent()));
  await page.getByLabel('Harbour').check();
  await is('three cars stand at the harbour', async () => (await page.locator('[data-there] li').count()) === 3);
};
