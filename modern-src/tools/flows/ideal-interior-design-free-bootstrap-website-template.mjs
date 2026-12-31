/* Ideal Interior: things leave the room, the cat stays, the halves move and the hours are counted. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const count = async () => Number(await page.locator('.empty__count b').textContent());
  const all = await count();
  await page.locator('.empty__list input:not([aria-disabled=true])').first().click({ force: true });
  await is('one thing is gone', async () => (await count()) === all - 1);
  await page.locator('.empty__list input[aria-disabled=true]').first().click({ force: true });
  await is('the cat stays', async () => (await count()) === all - 1);
  await page.getByRole('button', { name: 'What would you leave?' }).click();
  await is('our choice is much emptier', async () => (await count()) < 9);
  await shot(page, 'calm');
  await page.getByRole('button', { name: 'Bring it all back' }).click();
  await is('everything comes back', async () => (await count()) === all);
  const work = await open('work.html');
  const half = work.locator('input[type=range]').first();
  await half.focus();
  await work.keyboard.press('End');
  await is('the halves move by keyboard', async () => (await half.inputValue()) === (await half.getAttribute('max')));
  const prices = await open('prices.html');
  const money = await prices.locator('.tally__money').textContent();
  await prices.locator('input[name=room]').first().check({ force: true });
  await is('a second room costs more', async () => (await prices.locator('.tally__money').textContent()) !== money);
  const talk = await open('contact.html');
  await talk.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await talk.locator('.field__error:visible').count()) > 0);
};
