/* Stina Lish: shape a pot by slider and by hand, take one from the shelf, order it. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.locator('#height').fill('50');
  await is('a tall pot is for umbrellas', async () => (await page.locator('[data-for]').textContent()).startsWith('Umbrellas'));
  const box = await page.locator('[data-grip=belly]').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 110, box.y + 10, { steps: 5 });
  await page.mouse.up();
  await is('the belly follows the hand', async () => Number(await page.locator('#belly').inputValue()) > 11);
  await shot(page, 'pulled');
  await page.getByRole('button', { name: 'Second helping' }).click();
  await is('a bowl is for soup', async () => (await page.locator('[data-for]').textContent()).startsWith('Soup') && (await page.locator('#height').inputValue()) === '9');
  await page.getByRole('radio', { name: 'Oxblood' }).check({ force: true });
  await page.getByRole('link', { name: 'Ask for this pot' }).click();
  await page.waitForLoadState();
  await is('the order knows the pot', async () => /^9 cm high, 22 cm wide, .* oxblood\.$/.test(await page.locator('[data-numbers]').textContent()));
  const shelf = await open('shelf.html');
  await shelf.getByLabel('Only what is for sale today').check();
  await shelf.getByLabel('House').uncheck();
  await is('the shelf can be sorted', async () => (await shelf.locator('[data-count]').textContent()) === '3 pots');
};
