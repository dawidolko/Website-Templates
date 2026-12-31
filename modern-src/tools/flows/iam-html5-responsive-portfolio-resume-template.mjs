/* I am Ida: the receipt grows with the time, prints alone, and the advert is read on the device. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const words = async () => Number.parseInt(await page.locator('[data-screen]').textContent(), 10);
  const half = await words();
  await page.getByRole('button', { name: 'all of it' }).click();
  await is('more time prints more words', async () => (await words()) > half * 1.8);
  await shot(page, 'all');
  await page.locator('#time').press('Home');
  await is('a glance hides the jobs', async () => (await words()) < half && !(await page.getByText('Worked', { exact: true }).isVisible()));
  await is('the address keeps the time', async () => page.url().endsWith('?time=1'));
  await page.emulateMedia({ media: 'print' });
  await is('only the paper is printed', async () => !(await page.locator('.till__case').isVisible()) && (await page.locator('[data-paper]').isVisible()));
  const match = await open('match.html');
  await match.getByRole('button', { name: 'Try an example' }).click();
  await is('the example finds seven of nine', async () => (await match.locator('[data-total]').textContent()) === '7 of 9');
  await is('what is missing is said', async () => (await match.locator('[data-none]').textContent()).includes('Java') && (await match.locator('[data-none] li').count()) === 2);
  await shot(match, 'match');
  await match.locator('#advert').fill('We need a gardener for roses.');
  await is('an advert for somebody else is answered', async () => (await match.locator('[data-total]').textContent()) === 'nothing I know');
};
