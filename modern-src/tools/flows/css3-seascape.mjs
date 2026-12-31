/* Watch House: the sea at force 0 and 10, a forecast in knots, who stays in, the log with its filter and the form. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const say = (name) => page.locator(`[data-say="${name}"]`).first().textContent();
  await page.locator('#force').fill('10');
  await is('force 10 is a storm', async () => /storm/i.test(await say('name')) && (await say('force')) === '10');
  await is('the column of the table moves along', async () => (await page.locator('.who [data-now]').textContent()) === '10');
  await shot(page, 'storm');
  await page.locator('#unit').selectOption({ label: 'knots' });
  await page.locator('#speed').fill('5');
  await is('five knots are force 2', async () => (await say('converted')).includes('force 2'));
  const log = await open('log.html');
  const entries = log.locator('[data-force]:visible');
  await log.locator('#least').fill('8');
  await is('three entries with force 8 or more', async () => (await entries.count()) === 3);
  await log.locator('[name=kind][value=Animals]').check({ force: true });
  await is('no animals in a gale', async () => log.getByRole('button', { name: 'Show everything' }).isVisible());
  await log.getByRole('button', { name: 'Show everything' }).click();
  await is('the whole log is back', async () => (await entries.count()) === 10);
  const join = await open('join.html');
  await join.getByRole('button', { name: 'Ask for a watch' }).click();
  await is('the name is asked for', async () => join.locator('#name').evaluate((field) => field === document.activeElement));
};
