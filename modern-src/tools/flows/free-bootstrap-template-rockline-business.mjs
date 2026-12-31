/* Rockline: the five loose stones, the sums for a wall and the parts of the cut. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const text = (query) => page.locator(query).textContent();
  await page.locator('[data-stone]').first().focus();
  for (let index = 0; index < 5; index += 1) await page.keyboard.press('Enter');
  await is('five stones go in with the keyboard', async () => /^It holds/.test(await text('[data-say]')));
  const price = await text('[data-price]');
  await page.locator('#long').fill('60');
  await is('a longer wall costs more', async () => (await text('[data-price]')) !== price && (await text('[data-long]')) === '60 m');
  await page.getByText('Mending a gap').click();
  await is('a mended wall needs little stone', async () => parseFloat(await text('[data-tonnes]')) < 15);
  await is('the form knows the wall', async () => (await page.locator('#note').inputValue()).startsWith('Mending a gap, 60 m'));
  await page.getByRole('button', { name: /^Throughs/ }).click();
  await is('the cut shows the throughs', async () => (await page.locator('[data-cut]').getAttribute('data-cut')) === 'through');
  await shot(page, 'cut');
  await page.getByRole('button', { name: 'Ask us to come' }).click();
  await is('the name is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement));
};
