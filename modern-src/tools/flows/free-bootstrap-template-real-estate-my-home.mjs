/* My Home: doors that open, the sun in the plan, a door of your own and the form behind it. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const doors = page.locator('[data-door]');
  await is('six doors', async () => (await doors.count()) === 6);
  await doors.nth(3).click();
  await is('one door is open', async () => (await page.locator('[data-door][aria-pressed=true]').count()) === 1 && (await doors.nth(3).getAttribute('aria-pressed')) === 'true');
  await is('one home is shown', async () => (await page.locator('.inside:visible').count()) === 1);
  await shot(page, 'door');
  const home = await open('door-7.html');
  const sun = home.locator('.light input[type=range]').first();
  const light = () => home.locator('.light svg').first().innerHTML();
  const noon = await light();
  await sun.focus();
  for (let step = 0; step < 4; step += 1) await home.keyboard.press('ArrowRight');
  await is('the light moves with the hour', async () => (await light()) !== noon);
  const shop = await open('paint.html');
  const say = await shop.locator('.shop__say').textContent();
  await shop.locator('input[name=glass]').first().check({ force: true });
  await shop.locator('#dice').click();
  await is('the painted door is described', async () => Boolean(say) && Boolean(await shop.locator('.shop__say').textContent()));
  await shot(shop, 'paint');
  await shop.locator('#keep').click();
  await is('the form knows the painted door', async () => (await shop.locator('#home').inputValue()) === 'One I painted myself');
  await shop.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await shop.locator('.field__error:visible').count()) > 0);
};
