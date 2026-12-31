/* Add Life: loading the bar, twelve weeks, a week of classes with its price and the form. */
export const alone = true;

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.locator('[data-step="5"]').click();
  await page.locator('[data-step="5"]').click();
  await is('ten kilos go on', async () => (await page.locator('[data-kilos]').textContent()) === '110');
  await is('the plates match the load', async () => (await page.locator('[data-each]').textContent()) === 'On each side: 25, 20');
  await page.locator('input[name=step][value="5"]').check({ force: true });
  await is('twelve weeks add up', async () => (await page.locator('.weeks__load').last().textContent()) === '165');
  await shot(page, 'bar');
  const week = await open('timetable.html');
  await week.locator('input[name=kind][value=loose]').check({ force: true });
  await is('the filter leaves the loose classes', async () => (await week.locator('.class:visible').count()) === 5);
  await week.locator('.class:visible').nth(0).click();
  await week.locator('.class:visible').nth(1).click();
  await is('two classes are in the week', async () => /^2 classes/.test(await week.locator('[data-count]').textContent()));
  await shot(week, 'week');
  await week.locator('[data-price]').click();
  await week.waitForURL(/visits=2/);
  await is('the price knows the visits', async () => (await week.locator('[data-visits]').textContent()) === '2');
  await week.locator('input[value=student]').check({ force: true });
  await is('students pay less', async () => (await week.locator('.cost__price output').textContent()) !== '€42');
  const visit = await open('visit.html');
  await visit.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await visit.locator('.field__error:visible').count()) > 0);
};
