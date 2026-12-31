/* Boxwright: a thing on the cutting table, a size of your own, the box folded, one from the shelf and the sample form. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const say = (name) => page.locator(`[data-say="${name}"]`).first().textContent();
  const sheet = await say('sheet');
  await page.locator('[name=thing][value=tuba]').check({ force: true });
  await is('a bigger thing needs a bigger sheet', async () => (await say('sheet')) !== sheet);
  await is('21 kg get the double board', async () => /BC/.test(await say('board')));
  await page.locator('#size-l').fill('200');
  await page.locator('#size-kg').fill('1');
  await is('the size goes into the wish for a sample', async () => (await page.locator('#size').inputValue()).startsWith('200 ×'));
  await is('more boxes cost less each', async () => Number((await say('p500')).slice(1)) < Number((await say('p1')).slice(1)));
  await page.getByRole('button', { name: 'Fold it' }).click();
  await is('the box is folded', async () => page.locator('[data-stage]').evaluate((stage) => stage.hasAttribute('data-folded')));
  await shot(page, 'folded');
  await page.locator('[data-load=wheel]').click();
  await is('a box from the shelf comes to the table', async () => (await page.locator('#size-l').inputValue()) === '690');
  await page.getByRole('button', { name: 'Ask for the sample' }).click();
  await is('the name is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement));
  await page.locator('#name').fill('Sample Person');
  await page.locator('#email').fill('sample@example.com');
  await page.getByRole('button', { name: 'Ask for the sample' }).click();
  await is('the end says that nothing was sent', async () => (await page.getByText('so nothing was sent').count()) > 0);
};
