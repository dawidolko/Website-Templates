/* Delite: notes by keyboard and by pointer, playing, the tune in the form, the timetable and the price. */
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const first = page.locator('.beat').first();
  await first.focus();
  await page.keyboard.press('ArrowUp');
  await is('a note moves by keyboard', async () => (await first.getAttribute('aria-valuetext')) === 'A');
  await page.keyboard.press('Delete');
  await is('Delete makes a rest', async () => (await first.getAttribute('aria-valuetext')) === 'rest');
  const box = await first.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 6);
  await is('a click on the top line puts a high F', async () => (await first.getAttribute('aria-valuetext')) === 'high F');
  await page.locator('.player__play').click();
  await is('the tune plays', async () => (await page.locator('.beat--now').count()) === 1);
  await shot(page, 'playing');
  await page.locator('.player__play').click();
  await is('the tune stops', async () => (await page.locator('.beat--now').count()) === 0);
  await page.locator('.voices input').nth(2).check({ force: true });
  await page.locator('.player__desk a').click();
  await page.waitForURL(/tune=violin/);
  await is('the form knows tune and instrument', async () => (await page.locator('[data-brought]').isVisible()) && (await page.locator('#instrument').inputValue()) === 'Violin');
  const lessons = await open('lessons.html?for=guitar');
  await is('the link opens the right groups', async () => (await lessons.locator('#what').inputValue()) === 'guitar' && (await lessons.locator('.week li').count()) === 4);
  await lessons.locator('.cost').scrollIntoViewIfNeeded();
  await lessons.locator('.notches').nth(1).locator('input').last().check({ force: true });
  await is('a group is cheaper', async () => (await lessons.locator('.sum__total strong').textContent()) === '€60');
};
