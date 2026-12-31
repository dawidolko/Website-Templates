/* Street Life: find a door, walk on, open a picture, cross the road, choose a walk. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByLabel('Which number do you live at?').fill('23');
  await page.getByRole('button', { name: 'Take me there' }).click();
  await is('a number behind the end of the street', async () => (await page.locator('.find [role=status]').textContent()).startsWith('The street ends at 16'));
  await page.getByLabel('Which number do you live at?').fill('7');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(700);
  await is('No. 7 comes to you', async () => (await page.locator('[data-where]').textContent()) === 'No. 7, 12:40');
  await shot(page, 'seven');
  await page.getByRole('button', { name: 'Next door' }).click();
  await page.waitForTimeout(700);
  await is('one door on', async () => (await page.locator('[data-where]').textContent()).startsWith('No. 8,'));
  await page.getByRole('button', { name: 'Open No. 8, Closed for good' }).click();
  await page.keyboard.press('ArrowRight');
  await is('right stays on the even side', async () => (await page.locator('[data-name]').textContent()).startsWith('No. 10,'));
  await page.keyboard.press('ArrowUp');
  await is('up crosses the road', async () => (await page.locator('[data-name]').textContent()).startsWith('No. 9,'));
  await page.waitForTimeout(400);
  await shot(page, 'view');
  await page.keyboard.press('Escape');
  await is('the focus is at the door', async () => (await page.evaluate(() => document.activeElement.getAttribute('aria-label'))) === 'Open No. 9, The green house');
  const walks = await open('walks.html');
  await walks.getByRole('link', { name: 'Come to Hard light' }).click();
  await is('the form knows the walk', async () => (await walks.locator('#walk').inputValue()) === 'Hard light');
};
