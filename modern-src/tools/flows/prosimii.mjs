/* Night House: the key down to one animal, the white light, the table in another order, twenty minutes and the class form. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const answer = () => page.locator('[data-answer]').textContent();
  await page.locator('[name=tail][value=stump]').check({ force: true });
  await is('three have a stump', async () => (await answer()) === 'Three pairs of eyes left');
  await is('an answer that fits nobody is closed', async () => page.locator('[name=skin][value=scales]').isDisabled());
  await page.locator('[name=size][value=light]').check({ force: true });
  await is('the key ends at one animal', async () => /Red slender loris/.test(await answer()));
  await shot(page, 'found');
  await page.getByRole('button', { name: 'Start again' }).click();
  await is('all nine are back', async () => (await answer()) === 'Nine pairs of eyes');
  await is('every cage still has its animal', async () => (await page.locator('[data-cage] svg').count()) === 9);
  await page.getByRole('button', { name: 'White light' }).click();
  await is('white light closes the eyes', async () => /closed their eyes/.test(await answer()));
  await page.locator('[data-sort=grams]').click();
  await page.locator('[data-sort=grams]').click();
  await is('the heaviest is first', async () => (await page.locator('[data-sort-table] tbody th').first().textContent()).includes('Aye-aye'));
  await page.locator('[data-cage] a').nth(1).click();
  await is('a cage leads to its page', async () => page.url().includes('/animals/') && page.locator('h1').isVisible());
  const house = await open('house.html');
  await house.locator('#wait').fill('1');
  await is('after one minute', async () => (await house.locator('[data-minutes]').textContent()) === '1 minute');
  await house.locator('#who').fill('Class 4b');
  await house.locator('#many').fill('30');
  await house.getByRole('button', { name: 'Ask for two dates' }).click();
  await is('thirty are too many', async () => (await house.locator('#many').getAttribute('aria-invalid')) === 'true');
};
