/* Dream Night Trains: a conflict on the line, the wake-ups after it, a guest who moves. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await is('two trains want one track', async () => (await page.locator('.ask').count()) === 1);
  await page.getByRole('button', { name: /^Hold .* minutes$/ }).click();
  await is('a held train clears the conflict', async () => (await page.locator('.ask').count()) === 0 && (await page.getByText('Every train has its track for itself.').count()) === 1);
  await shot(page, 'held');
  await page.getByRole('button', { name: 'Undo' }).click();
  await is('the hold can be taken back', async () => (await page.locator('.ask').count()) === 1);
  await page.getByRole('button', { name: /^Hold .* minutes$/ }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await is('an empty note is refused', async () => (await page.locator('#note-error').textContent()).length > 0);
  await page.goto(page.url().replace('index.html', 'wake.html'));
  await page.locator('#only').selectOption('401');
  await is('the wake-ups follow the held train', async () => (await page.locator('.wake small').count()) > 0);
  await page.locator('#who').fill('nobody at all');
  await is('an empty list says what to do', async () => page.locator('.empty').isVisible());
  await page.goto(page.url().replace('wake.html', 'beds.html'));
  const guest = page.locator('button.bed').first();
  const name = await guest.locator('span').textContent();
  await guest.click();
  await page.getByRole('button', { name: 'Move to another bed' }).click();
  await shot(page, 'move');
  await page.locator('.bed--aim').last().click();
  await is('a guest moves to an empty bed', async () => (await page.locator('.toast').textContent()).includes(`${name} moves to coach`));
};
