/* Mira and Oskar: the calendar file, the gift list and the answer card with more than one guest. */
export const alone = true;

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator('[data-calendar]').click()]);
  await is('the day can be saved to a calendar', async () => file.suggestedFilename() === 'wedding.ics');
  const guide = await open('guide.html');
  await guide.locator('[data-gifts] button').nth(1).click();
  await guide.reload();
  await is('a chosen gift is remembered', async () => (await guide.locator('[data-gifts] [aria-pressed=true]').count()) === 1);
  const card = await open('rsvp.html');
  await card.locator('[data-add]').click();
  await is('a second guest gets the focus', async () => card.locator('#name-2').evaluate((field) => field === document.activeElement));
  await card.locator('#name-2').fill('Sample Guest');
  await card.locator('form .btn[type=submit]').click();
  await is('the first name is asked for', async () => (await card.locator('#name-1-error').textContent()).length > 0);
  await shot(card, 'guests');
  await card.locator('input[value=no]').check({ force: true });
  await card.locator('#email').fill('name@example.com');
  await card.locator('form .btn[type=submit]').click();
  await is('a no needs no names', async () => (await card.locator('.form__done').textContent()).includes('nothing was sent'));
};
