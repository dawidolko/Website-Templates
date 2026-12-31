/* Bestro: laying the table, the menu filter, the party calculator, the gallery and the form. */
export const alone = true;

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const before = await page.locator('[data-sum]').textContent();
  await page.locator('[data-order] fieldset').nth(1).locator('input').last().check({ force: true });
  await is('the bill changes with the dish', async () => (await page.locator('[data-sum]').textContent()) !== before);
  await is('the plates show one dish for each course', async () => (await page.locator('.dish--on').count()) === (await page.locator('[data-order] input:checked').count()));
  await shot(page, 'table');
  await page.locator('[data-book]').click();
  await page.waitForURL(/book\.html\?dishes=/);
  await is('the form knows the dishes', async () => /On your table/.test(await page.locator('[data-chosen]').textContent()));
  await page.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await page.locator('.field__error:visible').count()) > 0);
  const menu = await open('menu.html');
  const all = await menu.locator('[data-tags]:visible').count();
  await menu.locator('input[value=v]').check();
  await is('the menu filter leaves fewer dishes', async () => (await menu.locator('[data-tags]:visible').count()) < all);
  const party = await open('parties.html');
  await party.locator('#guests').focus();
  await party.keyboard.press('End');
  await is('forty guests have forty chairs', async () => (await party.locator('[data-taken]').count()) === 40);
  const house = await open('house.html');
  await house.locator('[data-gallery] button').first().click();
  await house.keyboard.press('ArrowRight');
  await is('the gallery goes on by keyboard', async () => /\(2 of/.test(await house.locator('[data-caption]').textContent()));
  await shot(house, 'gallery');
};
