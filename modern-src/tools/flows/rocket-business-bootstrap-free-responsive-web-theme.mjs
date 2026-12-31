/* Rocket: a show is written, priced, loaded from another night and played. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const price = async () => Number((await page.locator('[data-price]').textContent()).replace(/\D/g, ''));
  await page.getByRole('button', { name: 'Empty the sky' }).click();
  await is('an empty sky is free and silent', async () => (await price()) === 0 && (await page.locator('[data-loud]').textContent()) === 'silent');
  await page.locator('[data-row="0"][data-cell="3"]').click();
  const one = await price();
  await page.locator('[data-row="1"][data-cell="6"]').click();
  await is('every effect costs', async () => one > 0 && (await price()) > one);
  await is('the form gets the score', async () => (await page.locator('#note').inputValue()).startsWith('2 effects'));
  await page.getByRole('button', { name: 'Put the quiet one into the score' }).click();
  await is('the quiet show only hisses', async () => (await page.locator('[data-loud]').textContent()) === 'a hiss');
  await page.locator('[data-play]').click();
  await page.waitForTimeout(2600);
  await is('the show plays', async () => (await page.locator('[data-play]').textContent()) === 'Stop');
  await shot(page, 'playing');
  await page.locator('[data-play]').click();
  await is('and stops', async () => (await page.locator('[data-play]').textContent()) === 'Play it');
};
