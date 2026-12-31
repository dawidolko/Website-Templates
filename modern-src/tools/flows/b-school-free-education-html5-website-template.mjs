/* B-School: pulling out books, the pile with its collision, the catalogue, the gallery and the form. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('button', { name: 'Proof' }).click();
  await is('the book lies open', async () => (await page.locator('.open h2').textContent()) === 'Proof');
  await page.getByRole('button', { name: 'Put it on my pile' }).click();
  await page.getByRole('button', { name: 'Small languages' }).click();
  await page.getByRole('button', { name: 'Put it on my pile' }).click();
  await is('fourteen credits', async () => /14 of 30/.test(await page.locator('.open__do').textContent()));
  await shot(page, 'shelf');
  await page.locator('input[value=town]').check({ force: true });
  await is('other faculties turn round', async () => (await page.locator('.spine--turned').count()) === 12);
  const pile = await open('pile.html');
  await is('the week shows the collision', async () => /Proof and Small languages/.test(await pile.locator('.pile__hits').textContent()));
  await pile.getByRole('button', { name: 'Put back: Proof' }).click();
  await is('without Proof it is gone', async () => (await pile.locator('.pile__hits').count()) === 0);
  await shot(pile, 'pile');
  const list = await open('courses.html');
  await list.locator('#word').fill('clouds');
  await is('clouds lead to the weather', async () => (await list.locator('[data-book]:visible').count()) === 1);
  const campus = await open('campus.html');
  await campus.locator('[data-view]').first().click();
  await campus.keyboard.press('ArrowRight');
  await is('the gallery goes on by keyboard', async () => /\(2 of 3\)/.test(await campus.locator('[data-caption]').textContent()));
  const apply = await open('apply.html');
  await is('the application knows the pile', async () => /Small languages/.test(await apply.locator('[data-pile]').textContent()));
  await apply.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await apply.locator('.field__error:visible').count()) > 0);
};
