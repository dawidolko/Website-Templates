/* Full Tray: turn the tray, compare, age the slide, count the price, send a box. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('button', { name: 'Slide before' }).click();
  await is('the tray goes round backwards', async () => (await page.locator('[data-note]').textContent()) === '12. Home. She sulked');
  await page.getByRole('button', { name: 'Slide 5, Our balcony' }).dispatchEvent('click');
  await page.waitForTimeout(900);
  await is('a slide straight from the tray', async () => (await page.locator('[data-new]').getAttribute('alt')).startsWith('A carved wooden house'));
  await is('the large picture has arrived', async () => page.locator('[data-new]').evaluate((image) => image.complete && image.naturalWidth > 1000));
  await page.getByLabel('Where today ends').fill('30');
  await is('the line moves', async () => (await page.locator('[data-screen]').evaluate((screen) => screen.style.getPropertyValue('--cut'))) === '30%');
  await shot(page, 'half');
  await page.locator('[data-age]').fill('60');
  await is('sixty years cost most of the blue-green', async () => parseInt(await page.locator('[data-left=cyan]').textContent(), 10) < 30);
  await page.getByRole('radio', { name: 'Full' }).check({ force: true });
  await is('full means no line', async () => page.locator('.screen__line').isHidden());
  await page.waitForTimeout(200);
  await shot(page, 'full');
  const cost = await open('cost.html');
  await cost.getByRole('button', { name: 'More: Round trays' }).click();
  await is('three trays and a box', async () => (await cost.locator('[data-slides]').textContent()) === '276' && (await cost.locator('[data-sum]').textContent()) === '€138');
  await cost.getByRole('link', { name: 'Send a box' }).last().click();
  await cost.waitForLoadState();
  await is('the form knows how many', async () => (await cost.locator('#slides').inputValue()) === '276');
};
