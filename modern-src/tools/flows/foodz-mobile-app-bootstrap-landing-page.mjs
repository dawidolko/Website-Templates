/* Last Egg: food leaves the shelves and the note says what to cook. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const dish = () => page.locator('[data-dish]').textContent();
  await page.getByRole('button', { name: 'Put it all back' }).click();
  await is('an empty table asks for something', async () => (await dish()) === 'Take something out');
  for (const food of ['mushrooms', 'bread']) await page.locator(`[data-food=${food}]`).click();
  await is('the note says what to cook', async () => (await dish()) === 'Mushrooms on toast');
  await page.locator('[data-more]').click();
  await is('the missing things come along', async () => (await page.locator('[data-food=mustard]').getAttribute('aria-pressed')) === 'true' && (await dish()) === 'Mushrooms on toast' && page.locator('[data-more]').isHidden());
  await shot(page, 'toast');
  await page.locator('[data-others] button').first().click();
  await is('another dish can be chosen', async () => (await dish()) !== 'Mushrooms on toast');
  await page.getByRole('button', { name: 'What goes off first' }).click();
  await is('the oldest things are on the table', async () => (await page.locator('[data-table]').textContent()).includes('spinach'));
};
