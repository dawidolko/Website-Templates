/* Cloud House: the sliders choose a room, the bell board knows taken names. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const room = () => page.locator('[data-name]').textContent();
  await page.locator('#visits').fill('75');
  await is('more visitors need a bigger room', async () => (await room()) !== 'Single room' && (await page.locator('.room--on').count()) > 0);
  await page.locator('#visits').fill('0');
  await page.locator('#luggage').fill('0');
  await is('a small site gets the attic', async () => (await room()) === 'Attic room');
  await page.getByRole('button', { name: 'Look at it: Shop on the ground floor' }).click();
  await is('a room of the list lights up in the house', async () => (await room()) === 'Shop on the ground floor' && (await page.locator('#room').inputValue()) === 'Shop on the ground floor');
  await shot(page, 'shop');
  await page.locator('#plate').fill('Café');
  await is('a taken name is not free', async () => (await page.locator('[data-ends] li').first().textContent()).includes('somebody lives there'));
  await page.getByRole('button', { name: 'Ask for the room' }).click();
  await is('the address is asked for', async () => (await page.locator('.field__error:visible').count()) > 0);
};
