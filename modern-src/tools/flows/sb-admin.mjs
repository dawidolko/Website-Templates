/* Small Boat Admin: a boat that would touch the ground, one that comes in, the register and the dues. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const care = page.locator('.row--care', { hasText: 'Dipper' });
  await is('a boat that will touch the ground is named', async () => care.isVisible());
  await page.getByRole('button', { name: /to Dipper$/ }).first().click();
  await is('a deeper berth ends the warning', async () => (await care.count()) === 0);
  await shot(page, 'moved');
  await page.goto(page.url().replace('index.html', 'arrive.html'));
  await page.getByRole('button', { name: 'Put it on the list' }).click();
  await is('the name of the boat is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement && field.getAttribute('aria-invalid') === 'true'));
  await page.locator('#deep').fill('3.9');
  await is('a very deep boat fits nowhere', async () => (await page.getByRole('heading', { name: 'Fits in no empty berth' }).count()) === 1);
  await page.locator('#deep').fill('1.2');
  await page.locator('#name').fill('Test Tub');
  await page.locator('#skipper').fill('A. Sample');
  await page.getByRole('button', { name: 'Put it on the list' }).click();
  await page.goto(page.url().replace('arrive.html', 'index.html'));
  await is('the new boat waits at the desk', async () => page.locator('.row', { hasText: 'Test Tub' }).isVisible());
  await page.goto(page.url().replace('index.html', 'boats.html'));
  await page.getByRole('button', { name: 'Long' }).click();
  await page.getByRole('button', { name: 'Long' }).click();
  await is('the longest boat is first', async () => (await page.locator('.fleet tbody th').first().textContent()).startsWith('The Long Weekend'));
  await page.goto(page.url().replace('boats.html', 'dues.html'));
  const before = await page.locator('#open').textContent();
  await page.getByRole('button', { name: /^Take .* from / }).first().click();
  await is('a paid bill leaves the sum', async () => (await page.locator('#open').textContent()) !== before);
};
