/* Aroma: blending the oils, putting an hour together, the filter and the form that knows both. */

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.locator('input[value=mint]').check({ force: true });
  await page.locator('input[value=vanilla]').check({ force: true });
  await is('the blend gets its name', async () => (await page.locator('[data-title]').textContent()) === 'Cold Sunday');
  await is('the drops carry the new oils', async () => (await page.locator('[data-drop=top] [data-name]').textContent()) === 'Mint');
  await shot(page, 'blend');
  await page.locator('[data-take]').click();
  await page.waitForURL(/book\.html\?oil=mint,/);
  await is('the slip knows the oils', async () => /Mint.*Vanilla/.test(await page.locator('[data-oils]').textContent()));
  await page.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await page.locator('.field__error:visible').count()) > 0);
  const list = await open('treatments.html');
  await list.locator('[data-add=bath]').click();
  await is('the hour grows over the hour', async () => (await list.locator('[data-minutes]').textContent()) === '1 h 20 min');
  await is('the dial has a second ring', async () => (await list.locator('[data-arcs] circle').count()) === 4);
  await list.locator('input[value=water]').check({ force: true });
  await is('the filter leaves the water', async () => (await list.locator('[data-cure]:visible').count()) === 2);
  await shot(list, 'hour');
  await list.locator('[data-take]').click();
  await is('the slip knows the treatments', async () => /A deep bath/.test(await list.locator('[data-do]').textContent()));
};
