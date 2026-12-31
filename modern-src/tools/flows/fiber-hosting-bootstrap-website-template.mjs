/* Fiber Twelve: a city, the plan finder and the search in the help. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('button', { name: /^Sydney/ }).click();
  await is('a city tells its distance and its time', async () => /^Sydney is 15,\d{3} km .* 154 ms/.test(await page.locator('[data-say]').first().textContent()));
  const plans = await open('plans.html?plan=half');
  await is('a link from the start page chooses the plan', async () => (await plans.locator('[data-name]').textContent()) === 'Half a cable');
  await plans.locator('input[name=pay][value=year]').check({ force: true });
  await is('the year is ten months long', async () => (await plans.locator('[data-price]').textContent()) === '€220 a year');
  for (const key of ['sites', 'space', 'mail']) await plans.locator(`#${key}`).fill('0');
  await is('the smallest plan is enough for little', async () => (await plans.locator('[data-name]').textContent()) === 'One thread');
  await plans.locator('#mail').fill('90');
  await shot(plans, 'finder');
  const help = await open('help.html');
  await help.locator('#words').fill('spam');
  await is('the search opens the one answer', async () => (await help.locator('[data-count]').textContent()).startsWith('1 of') && (await help.locator('[data-question][open]').count()) === 1);
  await help.locator('#words').fill('zeppelin');
  await is('no answer leads to the desk', async () => help.locator('[data-none]').isVisible());
};
