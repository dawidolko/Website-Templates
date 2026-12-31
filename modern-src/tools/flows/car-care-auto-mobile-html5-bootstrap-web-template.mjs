/* Car Care: the ramp goes up for the job, the sheet goes along to the booking. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const text = (query) => page.locator(query).textContent();
  await page.getByLabel(/^Oil and filter/).check();
  await is('for the oil the ramp goes up', async () => (await text('[data-height]')) === '165 cm');
  await is('the sheet adds up', async () => (await text('[data-price]')) === '€333');
  await shot(page, 'up');
  await page.locator('[data-part="tyres"]').first().click({ position: { x: 5, y: 50 } });
  await is('a click on the wheel chooses the tyres', async () => page.getByLabel(/^Change of tyres/).isChecked());
  await page.getByRole('link', { name: 'Book the ramp' }).click();
  await is('the jobs come along', async () => /change of tyres, brakes, one axle, oil and filter/.test(await text('[data-chosen]')));
  await page.getByRole('button', { name: 'Book it' }).click();
  await is('a slot is asked for', async () => (await text('#slot-error')) === 'Choose a free time above.');
  await page.locator('[name="slot"]:not(:disabled)').first().check({ force: true });
  await is('the slot is written into the form', async () => /08:00|10:00|13:00|15:00/.test(await page.locator('#slot').inputValue()));
  const lights = await open('lights.html');
  await lights.getByRole('button', { name: 'Tyre pressure' }).click();
  await is('tyre pressure can wait for the next stop', async () => (await lights.locator('[data-when-text]').textContent()) === 'At the next filling station');
  await lights.getByRole('button', { name: 'Oil pressure' }).click();
  await is('oil pressure means stop', async () => (await lights.locator('[data-when-text]').textContent()) === 'Stop and switch off');
};
