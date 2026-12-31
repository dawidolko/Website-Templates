/* Frames: choices change the picture and the price, an own picture stays in the browser. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const price = async () => parseInt((await page.locator('[data-price]').textContent()).slice(1), 10);
  const gold = await price();
  await page.getByLabel('Thin black').check();
  await is('a thin frame costs less than gold', async () => (await price()) < gold);
  const small = await price();
  await page.locator('#size').fill('100');
  await is('a bigger picture costs more', async () => (await price()) > small && /^100/.test(await page.locator('[data-size]').textContent()));
  await page.locator('#mount').fill('0');
  await is('the mount can go', async () => (await page.locator('[data-mount]').textContent()) === 'none');
  await page.locator('#own').setInputFiles({ name: 'mine.svg', mimeType: 'image/svg+xml', buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><path d="M0 0h300v200H0z" fill="#c33"/></svg>') });
  await page.locator('[data-wall] image').waitFor({ state: 'attached' });
  await is('an own picture is in the frame', async () => (await page.locator('[data-mine]').isChecked()) && /not left this device/.test(await page.locator('[data-own]').textContent()));
  await shot(page, 'own');
  await is('the order knows the frame', async () => (await page.locator('#note').inputValue()).startsWith('Thin black, no mount'));
  await page.locator('#years').fill('0');
  await is('new prints have their full colour', async () => (await page.locator('[data-fade="1"]').getAttribute('style')).includes('saturate(1)'));
  await page.getByRole('button', { name: 'Send the order' }).click();
  await is('the name is asked for', async () => page.locator('#name').evaluate((field) => field === document.activeElement));
};
