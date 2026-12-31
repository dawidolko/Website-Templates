/* Touch Hospital: the lift, the search for a word, the answer about a visit, the bag and the wards. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByLabel('What is it about?').fill('knee');
  await is('the panel points at the floor', async () => (await page.locator('.panel button[data-hint=true]').count()) === 1);
  await page.getByRole('button', { name: /Heart and lungs/ }).click();
  await page.locator('.lift__here h2', { hasText: 'Heart and lungs' }).waitFor();
  await is('the lift arrives at the whale', async () => /Floor 4, Whale/.test(await page.locator('.panel [role=status]').textContent()));
  await shot(page, 'lift');
  const visit = await open('visiting.html?ward=whale');
  await is('the whale is open at three', async () => (await visit.locator('.can__word').textContent()) === 'Yes');
  await visit.getByLabel('A child under 12 is coming').check();
  await is('children wait downstairs', async () => (await visit.locator('.can__word').textContent()) === 'No');
  await shot(visit, 'visit');
  const bag = await open('stay.html');
  await bag.getByLabel('Towel').check();
  await bag.locator('#own').fill('Red scarf');
  await bag.locator('#own').press('Enter');
  await bag.reload();
  await is('the bag remembers', async () => (await bag.getByLabel('Towel').isChecked()) && (await bag.getByText('Red scarf').isVisible()));
  const wards = await open('wards.html');
  await wards.locator('#word').fill('coffee');
  await is('coffee is with the frog', async () => (await wards.locator('[data-floor]:visible').count()) === 1 && (await wards.locator('#frog').isVisible()));
  const contact = await open('contact.html');
  await contact.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await contact.locator('.field__error:visible').count()) > 0);
};
