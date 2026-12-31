/* Seed Library: a drawer, a later frost, a week in spring, five packets and no sixth, the narrow cabinet and the form. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('link', { name: 'Fruit' }).click();
  await is('the drawer with the tomatoes is open', async () => page.getByRole('heading', { name: 'Tomato' }).isVisible());
  const dates = () => page.locator('[data-dates=tomato]').textContent();
  const before = await dates();
  const frost = page.locator('#frost');
  await frost.fill((await frost.inputValue()).replace(/-\d\d-\d\d$/, '-06-05'));
  await frost.dispatchEvent('change');
  await is('a later frost moves the dates', async () => (await dates()) !== before);
  await page.locator('#week').fill('22');
  await is('a week in June has work outside', async () => /Straight into the ground/.test(await page.locator('[data-now]').textContent()));
  for (const id of ['tomato', 'pepper', 'courgette']) {
    await page.locator(`[data-packet=${id}]`).click();
    await page.locator(`[data-take=${id}]`).click();
  }
  await page.getByRole('link', { name: 'Herbs' }).click();
  for (const id of ['basil', 'dill']) {
    await page.locator(`[data-packet=${id}]`).click();
    await page.locator(`[data-take=${id}]`).click();
  }
  await page.locator('[data-packet=parsley]').click();
  await is('there is no sixth packet', async () => page.locator('[data-take=parsley]').isDisabled());
  await page.reload();
  await is('the box is still full after a reload', async () => (await page.locator('#packets').inputValue()) === 'Tomato, Pepper, Courgette, Basil and Dill');
  await page.getByRole('button', { name: 'Names on the drawers' }).click();
  await is('the cabinet gets narrow', async () => (await page.locator('.cabinet').boundingBox()).width < 130);
  await shot(page, 'narrow');
  await page.getByRole('button', { name: 'Put them aside for me' }).click();
  await is('the name is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement));
};
