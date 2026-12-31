/* Treehut: the metres while climbing down, the seasons and the choice of a nest. */
export const alone = true;

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const top = await page.locator('[data-metres]').textContent();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await is('the metres count down', async () => Number(await page.locator('[data-metres]').textContent()) < Number(top));
  const menu = await open('menu.html');
  await menu.locator('.season__pick button').last().click();
  await is('a season changes the dishes and the colours', async () => {
    const wanted = await menu.locator('.season__pick button').last().getAttribute('value');
    return (await menu.locator(`[data-menu="${wanted}"]`).isVisible()) && (await menu.locator('[data-menu]:visible').count()) === 1 && (await menu.locator('html').getAttribute('data-palette')) === wanted;
  });
  const nests = await open('nests.html');
  await nests.locator('input[name=nest]').last().check({ force: true });
  await is('the nest is described', async () => /Up to \d+ people/.test(await nests.locator('[data-say]').textContent()));
  await shot(nests, 'nest');
  await nests.locator('#people').fill('60');
  await nests.locator('form .btn[type=submit]').click();
  await is('a nest does not take sixty people', async () => (await nests.locator('#people-error').textContent()).includes('Choose a value'));
};
