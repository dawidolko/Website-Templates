/* Freely Signs: find free days for each kind of work, go on to a later gap, book them. The clock stands on 1 January 2027. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.clock.setFixedTime(new Date('2027-01-01T10:00:00Z'));
  await page.reload();
  await is('a window fits into March, over a weekend', async () => (await page.locator('[data-when]').textContent()) === 'Thursday 4 March to Monday 8 March');
  await page.getByLabel('A whole wall').check({ force: true });
  await is('a wall needs a longer gap', async () => (await page.locator('[data-when]').textContent()) === 'Friday 14 May to Tuesday 25 May');
  await is('the tape lies on the planner', async () => (await page.locator('.found').count()) >= 1);
  await shot(page, 'wall');
  const first = await page.locator('[data-when]').textContent();
  await page.getByRole('button', { name: 'Something later' }).click();
  await is('there is a later gap', async () => (await page.locator('[data-when]').textContent()) !== first);
  await page.locator('#after').fill('2027-12-20');
  await is('a full year is said', async () => (await page.locator('[data-when]').textContent()) === 'Nothing left this year' && !(await page.locator('[data-do]').isVisible()));
  await page.locator('#after').fill('2027-08-01');
  await page.getByRole('link', { name: 'Pencil it in' }).click();
  await page.waitForLoadState();
  await is('the booking has the days', async () => (await page.locator('#from').inputValue()) === '2027-08-12' && (await page.locator('#kind').inputValue()) === 'A whole wall');
};
