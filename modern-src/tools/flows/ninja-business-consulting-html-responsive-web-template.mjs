/* Ninja: a softer room keeps the sentence closer, and the plan counts who can follow. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const listeners = async () => parseInt(await page.locator('[data-count]').textContent(), 10);
  const lost = () => page.locator('[data-metres="9"] i').count();
  const [before, dots] = [await listeners(), await lost()];
  for (const name of ['Ceiling panels', 'Carpet', 'Curtains', 'Screens at the desks']) await page.getByLabel(name).check();
  await is('fewer colleagues can follow', async () => (await listeners()) < before);
  await is('more letters get lost at 9 metres', async () => (await lost()) > dots);
  await is('at two metres every word arrives', async () => (await page.locator('[data-metres="2"] [data-words]').textContent()) === 'every word');
  await is('the choice has a price', async () => /^about €/.test(await page.locator('[data-cost]').textContent()));
  await shot(page, 'soft');
  await page.locator('#sentence').fill('Lunch is at one');
  await is('your own sentence is used', async () => (await page.locator('[data-metres="2"] [data-line]').textContent()) === 'Lunch is at one');
  await page.getByRole('button', { name: 'Clap in this room' }).click();
  const work = await open('work.html');
  await work.getByRole('button', { name: /Clap before: 3.4 s/ }).click();
  const visit = await open('visit.html');
  await visit.getByRole('button', { name: 'Ask for a day' }).click();
  await is('the email is asked for', async () => visit.locator('#email').evaluate((field) => field === document.activeElement));
};
