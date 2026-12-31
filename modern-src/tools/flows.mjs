/*
 * Walks through what a visitor does in each new template: menus, filters, calendars and forms.
 * Usage: npm run flows -- [slug ...] [--shots folder]. Every step that fails is printed with its name.
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { root, serve } from './server.mjs';

const at = process.argv.indexOf('--shots');
const shots = at > 0 ? process.argv.splice(at, 2)[1] : '';
if (shots) mkdirSync(shots, { recursive: true });
const wanted = process.argv.slice(2);
const { address, close } = await serve();
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failed = 0;
let passed = 0;

const flows = {
  'coffee-shop-free-html5-template': async ({ open, is, shot }) => {
    const page = await open('menu.html');
    const before = await page.locator('[data-diet]:visible').count();
    await page.locator('[data-menu] form input, [data-menu] fieldset input').last().check({ force: true });
    await is('the menu filter leaves fewer things', async () => (await page.locator('[data-diet]:visible').count()) < before);
    const visit = await open('visit.html');
    await visit.locator('form .btn[type=submit]').click();
    await is('an empty form shows an error', async () => (await visit.locator('.field__error:visible').count()) > 0);
    await is('the first wrong field has the focus', async () => (await visit.locator('[aria-invalid=true]').first().evaluate((field) => field === document.activeElement)));
    await shot(visit, 'form');
  },
  'golden-hotel-free-html5-bootstrap-web-template': async ({ open, is, shot }) => {
    const page = await open('book.html');
    await page.getByRole('button', { name: 'Later' }).click();
    const free = page.locator('.cal button:not(:disabled)');
    const pair = await free.evaluateAll((buttons) => {
      const days = buttons.map((button) => new Date(button.dataset.day.split('-')[0], button.dataset.day.split('-')[1] - 1, button.dataset.day.split('-')[2]).getTime());
      const first = days.findIndex((day, index) => index > 2 && Math.round((days[index + 2] - day) / 86400000) === 2);
      return [buttons[first].dataset.day, buttons[first + 2].dataset.day];
    });
    for (const day of pair) await page.locator(`[data-day="${day}"]`).click();
    await is('two nights are counted', async () => (await page.getByText('2 nights').count()) > 0);
    await shot(page, 'dates');
    await page.getByRole('button', { name: 'Go on to your details' }).click();
    await page.getByRole('button', { name: 'Finish the booking' }).click();
    await is('the name is asked for', async () => (await page.locator('#b-name-error').textContent()).length > 0);
    await page.locator('#b-name').fill('Sample Guest');
    await page.locator('#b-email').fill('guest@example.com');
    await page.getByRole('button', { name: 'Finish the booking' }).click();
    await is('the end says that nothing was sent', async () => (await page.getByText('nothing was sent').count()) > 0);
    const rooms = await open('rooms.html');
    await rooms.locator('select').first().selectOption({ index: 2 });
    await is('the room filter hides small rooms', async () => /^[1-3] /.test((await rooms.locator('[role=status], [aria-live]').first().textContent()).trim()));
    const phone = await open('index.html', 390);
    await phone.getByRole('button', { name: 'Menu' }).click();
    await is('the phone menu opens', async () => phone.getByRole('link', { name: 'The house' }).first().isVisible());
    await shot(phone, 'menu-390');
  },
  'getdoctor-free-bootstrap-responsive-website-template': async ({ open, is, shot }) => {
    const start = await open('index.html');
    await start.locator('#about').fill('knee');
    await is('the search points to a door', async () => /bones/i.test(await start.locator('#about-result').textContent()));
    await shot(start, 'finder');
    const page = await open('book.html');
    await page.locator('form button[type=submit]').click();
    await is('a department is asked for', async () => (await page.getByRole('alert').textContent()).length > 0);
    await page.locator('input[name=department]').first().check({ force: true });
    await page.locator('form button[type=submit]').click();
    await page.locator('input[name=doctor]').first().check({ force: true });
    await page.locator('form button[type=submit]').click();
    for (let tries = 0; tries < 3 && !(await page.locator('input[name=time]').count()); tries += 1) await page.getByRole('button', { name: 'Later days' }).click();
    await page.locator('input[name=time]').first().check({ force: true });
    await shot(page, 'hours');
    await page.locator('form button[type=submit]').click();
    await page.locator('#a-name').fill('Sample Patient');
    await page.locator('#a-phone').fill('000 000 000');
    await page.locator('input[name=first]').first().check({ force: true });
    await page.locator('form button[type=submit]').click();
    await is('the end says that nothing was sent', async () => (await page.getByText('nothing was sent').count()) > 0);
    const doctors = await open('doctors.html');
    await doctors.locator('#department').selectOption({ index: 2 });
    await is('the doctor filter works', async () => (await doctors.locator('[data-department]:visible').count()) === 2);
  },
  'startbootstrap-clean-blog-1.0.2': async ({ open, is, shot }) => {
    const page = await open('archive.html');
    await page.locator('#words').fill('vinegar');
    await is('the archive search finds one note', async () => (await page.locator('[data-words]:visible').count()) === 1);
    await page.locator('#words').fill('zeppelin');
    await is('nothing found has a way back', async () => page.locator('[data-reset]').isVisible());
    await shot(page, 'nothing');
  },
  'moon-free-bootstrap-coming-soon-template': async ({ open, is, shot }) => {
    const page = await open('index.html');
    const before = await page.locator('[data-moon-text]').textContent();
    await page.locator('.night[aria-pressed=true]').focus();
    for (let step = 0; step < 6; step += 1) await page.keyboard.press('ArrowRight');
    await is('arrow keys change the night', async () => (await page.locator('[data-moon-text]').textContent()) !== before);
    await shot(page, 'night');
    await page.locator('#email').fill('wrong');
    await page.locator('#news .btn').click();
    await is('a wrong address is refused', async () => (await page.locator('#email-error').textContent()).includes('full address'));
    await page.locator('#email').fill('name@example.com');
    await page.locator('#news .btn').click();
    await is('the end says that nothing was saved', async () => (await page.locator('.form__done').textContent()).includes('not saved'));
  },
  'sb-admin-2': async ({ open, is, shot }) => {
    const page = await open('orders.html');
    await page.locator('.table--orders .link').first().click();
    await is('the order sheet opens', async () => page.locator('.sheet[open]').isVisible());
    await shot(page, 'sheet');
    await page.locator('.sheet .btn').click();
    await is('a message with a way back appears', async () => page.getByRole('button', { name: 'Undo' }).isVisible());
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Undo' }).click();
    await page.locator('.cell-check input').nth(1).check();
    await page.locator('.cell-check input').nth(2).check();
    await is('many rows can be chosen', async () => page.getByText('2 chosen').isVisible());
    await shot(page, 'bulk');
    await page.locator('.bulk .btn').nth(1).click();
    const id = (await page.locator('.table--orders .link').first().textContent()).trim();
    await page.goto(`${address}/modern/sb-admin-2/packing.html`);
    await is('the change is there on the next page', async () => page.locator(`section[aria-labelledby="lane-packed"] [data-slip="${id}"]`).isVisible());
    await page.locator(`[data-slip="${id}"] .slip__open`).focus();
    await page.keyboard.press('Alt+ArrowRight');
    await is('a slip moves by keyboard', async () => page.locator(`section[aria-labelledby="lane-sent"] [data-slip="${id}"]`).isVisible());
    await page.keyboard.press('Control+k');
    await page.keyboard.type('patch kit');
    await is('the search finds a product', async () => page.getByRole('option', { name: /Patch kit/ }).isVisible());
    await shot(page, 'search');
    await page.keyboard.press('Enter');
    await page.waitForURL(/stock\.html/);
    await is('the product is open on the stock page', async () => page.locator('.bincard h3', { hasText: 'Patch kit' }).isVisible());
    await page.locator('.counter button').last().click();
    await is('the count can be changed', async () => (await page.locator('.counter input').inputValue()) === '1');
    const report = await open('reports.html');
    await report.locator('.bars__plot').focus();
    await report.keyboard.press('ArrowRight');
    await is('the chart is read by keyboard', async () => /Before/.test(await report.locator('.bars__read').textContent()));
    await report.getByRole('button', { name: 'Show as a table' }).click();
    await is('the chart has a table', async () => report.locator('.bars table').isVisible());
    const phone = await open('index.html', 390);
    await phone.locator('[data-menu]').click();
    await is('the phone menu opens', async () => phone.getByRole('link', { name: 'Packing' }).first().isVisible());
    await shot(phone, 'menu-390');
    await phone.keyboard.press('Escape');
    await is('Escape closes the phone menu', async () => phone.locator('.side a').first().isHidden());
  },
};
const alone = ['coffee-shop-free-html5-template', 'moon-free-bootstrap-coming-soon-template', 'startbootstrap-clean-blog-1.0.2'];

for (const slug of Object.keys(flows).filter((name) => !wanted.length || wanted.includes(name))) {
  const context = await browser.newContext({ deviceScaleFactor: 2, reducedMotion: 'reduce', colorScheme: 'light' });
  context.setDefaultTimeout(6000);
  const report = (text) => {
    failed += 1;
    console.log(`${slug}: ${text}`);
  };
  const open = async (file, width = 1440) => {
    const page = await context.newPage();
    page.on('pageerror', (error) => report(`error on ${file}: ${error.message}`));
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${address}/modern/${slug}/${file}`, { waitUntil: 'networkidle' });
    return page;
  };
  const is = async (name, test) => {
    for (let tries = 0; tries < 10; tries += 1) {
      if (await test().catch(() => false)) return (passed += 1);
      await new Promise((done) => setTimeout(done, 100));
    }
    return report(`NOT TRUE: ${name}`);
  };
  const shot = async (page, name) => shots && page.screenshot({ path: join(shots, `${slug}-${name}.jpg`), type: 'jpeg', quality: 80 });
  await flows[slug]({ open, is, shot }).catch((error) => report(error.message.split('\n').slice(0, 4).join(' ')));
  if (alone.includes(slug)) {
    const page = await context.newPage();
    page.on('console', (message) => message.type() === 'error' && report(`opened by a double click: ${message.text()}`));
    await page.goto(pathToFileURL(join(root, 'modern', slug, 'index.html')).href);
    await is('it works when opened by a double click', async () => page.evaluate(() => document.fonts.ready.then(() => [...document.fonts].some((font) => font.status === 'loaded'))));
  }
  await context.close();
}
await browser.close();
close();
console.log(`${passed} steps passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
