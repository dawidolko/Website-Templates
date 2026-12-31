/* Droll: windows that move, change size and close, and the five programs in them. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const at = (name) => page.locator(`[data-at="${name}"]`).textContent();
  const left = () => page.locator('[data-win=split]').evaluate((win) => win.offsetLeft);
  const before = await left();
  await page.getByRole('button', { name: 'Move Split with the arrow keys' }).focus();
  await page.keyboard.press('ArrowRight');
  await is('a window moves with the arrow keys', async () => (await left()) === before + 24);
  await page.locator('#split-sum').fill('10');
  await page.locator('#split-people').fill('3');
  await page.locator('#split-tip').fill('0');
  await is('ten euros for three do not come out even', async () => (await at('split')) === '€3.33' && (await at('split-note')).startsWith('One person pays'));
  await page.locator('#either-list').fill('Soup');
  await page.getByRole('button', { name: 'Decide' }).click();
  await is('one thing is no choice', async () => (await at('either')) === 'That is easy');
  await page.locator('#cats-number').fill('0.46');
  await is('46 centimetres are one cat', async () => (await at('cats')) === '1 cat');
  await page.locator('#enough-goal').fill('3');
  await is('three words are enough', async () => (await at('enough')) === 'Enough.');
  await page.getByRole('button', { name: 'Close Nap' }).click();
  await is('a closed window is gone and its icon has the focus', async () => (await page.locator('[data-win=nap]').isHidden()) && page.locator('.icons [data-open=nap]').evaluate((icon) => icon === document.activeElement));
  await page.locator('.icons [data-open=nap]').click();
  await is('the icon opens it again', async () => page.locator('[data-win=nap]').isVisible());
  await shot(page, 'used');
  await page.locator('[data-win=complain] button[type=submit]').click();
  await is('a complaint needs an address', async () => page.locator('#email').evaluate((field) => field === document.activeElement));
};
