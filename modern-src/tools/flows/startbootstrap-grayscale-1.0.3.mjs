/* Kaja Grey: scroll down, lose red, flash, change the water, take a colour down. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const text = (name) => page.locator(`[data-${name}]`).textContent();
  await is('the dive starts at nought', async () => (await text('m')) === '0');
  await page.locator('[data-stop="12"]').evaluate((stop) => scrollTo({ top: stop.offsetTop + stop.offsetHeight / 2 - innerHeight / 2, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await is('twelve metres and red is gone', async () => Math.abs(Number(await text('m')) - 12) <= 1 && (await text('gone')).includes('red'));
  await shot(page, 'twelve');
  const flash = page.getByRole('button', { name: 'Flash at 12 metres' });
  await flash.click();
  await is('the flash brings the colours back', async () => (await flash.getAttribute('aria-pressed')) === 'true' && (await page.locator('[data-stop="12"] [data-pic]').getAttribute('class')).includes('is-flash'));
  const car = page.locator('[data-stop="30"] [data-pic]');
  await car.scrollIntoViewIfNeeded();
  const box = await car.boundingBox();
  await page.mouse.move(box.x + box.width * 0.42, box.y + box.height * 0.55);
  await page.waitForTimeout(700);
  await is('the torch follows the pointer', async () => (await car.getAttribute('class')).includes('is-lit'));
  await shot(page, 'torch');
  const before = await text('verdict');
  await page.getByRole('button', { name: 'Mask' }).click();
  await is('blue comes further than red', async () => /all the way/.test(await text('verdict')) || Number((await text('verdict')).match(/\d+/)) > Number(before.match(/\d+/)));
  await page.getByRole('button', { name: 'Colours and theme' }).evaluate((button) => button.click());
  await page.getByRole('radio', { name: 'Lake' }).check();
  await is('another water, another loss', async () => (await text('place')) === 'a green lake');
};
