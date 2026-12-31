/* Reveal: the wall is scraped by pointer and by button, the rooms change, the sum follows. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const box = await page.locator('[data-wall]').boundingBox();
  const at = (x, y) => page.locator('canvas[data-coat="0"]').evaluate((sheet, [px, py]) => sheet.getContext('2d').getImageData((px * sheet.width) / sheet.clientWidth, (py * sheet.height) / sheet.clientHeight, 1, 1).data[3], [x, y]);
  const [x, y] = [box.width * 0.3, box.height * 0.8];
  await is('the wall is painted here', async () => (await at(x, y)) === 255);
  await page.getByLabel('1974').check();
  await page.mouse.move(box.x + x - 60, box.y + y);
  await page.mouse.down();
  await page.mouse.move(box.x + x + 60, box.y + y, { steps: 12 });
  await page.mouse.up();
  await is('a scrape takes the paint off', async () => (await at(x, y)) === 0);
  await page.getByRole('button', { name: 'Open a patch' }).click();
  await is('a patch opens without a pointer', async () => /Patch 1 is open down to 1974/.test(await page.locator('[data-told]').textContent()));
  await shot(page, 'scraped');
  await page.getByRole('button', { name: 'Paint it over' }).click();
  await is('and is painted over', async () => (await at(x, y)) === 255);
  await page.getByRole('radio', { name: 'A kitchen at the mill' }).check();
  await page.locator('#line').fill('30');
  await is('the kitchen is there and the line moved', async () => (await page.locator('.pair [data-room="kitchen"]').isVisible()) && (await page.locator('[data-pair]').evaluate((pair) => pair.style.getPropertyValue('--cut'))) === '30%');
  const price = async () => Number((await page.locator('[data-price]').textContent()).replace(/\D/g, ''));
  const whole = await price();
  await page.getByLabel('Find out what is there').check();
  await is('a look costs less than the whole wall', async () => (await price()) < whole);
  await is('the form knows it', async () => (await page.locator('#note').inputValue()).startsWith('Find out'));
};
