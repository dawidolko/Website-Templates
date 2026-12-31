/* The Extent: a paper for one minute and for six, topics left out, a story and a headline that is too long. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const full = page.locator('[data-story][data-level=full]:visible');
  const set = (minutes) => page.locator('#minutes').fill(String(minutes));
  await set(1);
  await is('one minute has no room for a long story', async () => (await full.count()) === 0);
  await shot(page, 'one-minute');
  const few = await full.count();
  await set(6);
  await is('more time gives more to read', async () => (await full.count()) > few);
  const stories = page.locator('[data-story]:visible');
  const all = await stories.count();
  await page.locator('[name=topic]').first().uncheck({ force: true });
  await is('a topic can be left out', async () => (await stories.count()) < all);
  await page.locator('[data-story]:visible h2 a').first().click();
  await is('a headline opens its story', async () => page.url().includes('/stories/') && page.locator('h1').isVisible());
  const write = await open('write.html');
  await write.locator('#line').fill('One two three four five six seven eight nine ten eleven');
  await is('a long headline is cut', async () => (await write.locator('#line-hint').textContent()).includes('We would cut 2'));
  await write.getByRole('button', { name: 'Send it to the desk' }).click();
  await is('the story is asked for', async () => write.locator('#what').evaluate((field) => field === document.activeElement));
};
