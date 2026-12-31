/* SkyTouch: the windows get clean on the way down, the sums follow, the wind stops the work. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const high = async () => parseInt(await page.locator('[data-metres]').textContent(), 10);
  const top = await high();
  await page.locator('#crew').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await is('the climber comes down with the page', async () => (await high()) < top / 2);
  await is('the windows above are clean', async () => (await page.locator('[data-pane]').first().evaluate((pane) => pane.style.getPropertyValue('--clean'))) === '100.0%');
  await shot(page, 'down');
  await page.locator('#floors').fill('40');
  await is('forty floors need more than two climbers', async () => parseInt(await page.locator('[data-people]').textContent(), 10) > 2);
  const glass = await page.locator('[data-days]').textContent();
  await page.getByLabel('Mostly wall').check();
  await is('a wall takes longer than glass', async () => Number(await page.locator('[data-days]').textContent()) >= Number(glass));
  await is('the form knows the building', async () => (await page.locator('#note').inputValue()).startsWith('40 floors'));
  await page.locator('#gusts').fill('60');
  await is('a storm keeps everybody below', async () => /stay below/.test(await page.locator('[data-verdict]').textContent()));
};
