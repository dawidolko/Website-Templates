/*
 * Walks through what a visitor does in each new template: menus, filters, calendars and forms.
 * Usage: npm run flows -- [slug ...] [--shots folder]. Every step that fails is printed with its name.
 * The walk of a new template goes into its own file, flows/<slug>.mjs: it exports walk, and alone = true
 * when the template must also work after a double click on index.html.
 */
import { mkdirSync, readdirSync } from 'node:fs';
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
  'html5-responsive-coming-soon-page': async ({ open, is, shot }) => {
    const page = await open('index.html');
    await is('the time left is there for a screen reader', async () => /open in \d+ days/.test(await page.locator('[data-spoken]').textContent()));
    await is('the pool is drawn', async () => page.locator('[data-water]').evaluate((canvas) => canvas.getContext('2d').getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data[3] === 255));
    await page.locator('input[name=day][value="6"]').check({ force: true });
    await page.locator('input[name=use][value=lessons]').check({ force: true });
    await is('no lessons on Sunday leads to the next day', async () => (await page.locator('[data-answer]').textContent()).includes('next chance is Monday'));
    await page.locator('input[name=day][value="5"]').check({ force: true });
    await is('the lanes for lessons are marked', async () => (await page.locator('.slot--on:visible').count()) === 1);
    await shot(page, 'lanes');
    await page.locator('#tall').fill('100');
    await is('a small child is sent to the small pool', async () => (await page.locator('[data-stand]').textContent()).includes('small pool'));
    await page.locator('#letter .btn').click();
    await is('an empty address is refused', async () => (await page.locator('#email-error').textContent()).length > 0);
  },
  'light-coming-soon-html-responsive-template': async ({ open, is, shot }) => {
    const page = await open('index.html');
    const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
    const cord = page.locator('[data-cord]');
    const box = await cord.boundingBox();
    await page.mouse.move(box.x + 22, box.y + 50);
    await page.mouse.down();
    await page.mouse.move(box.x + 22, box.y + 100, { steps: 4 });
    await page.mouse.up();
    await is('pulling the cord turns the lamp off', async () => (await theme()) === 'dark');
    await shot(page, 'dark');
    await page.reload();
    await is('the lamp is still off after a reload', async () => (await theme()) === 'dark');
    await cord.focus();
    await page.keyboard.press('Enter');
    await is('the cord works by keyboard', async () => (await theme()) === 'light');
    await page.locator('[data-lamp="3"]').click();
    await is('a lamp on the shelf can be switched on', async () => (await page.locator('[data-lamp="3"]').getAttribute('aria-pressed')) === 'true');
    await page.locator('input[name=fault][value=plug]').check({ force: true });
    await is('a warm plug has its own advice', async () => (await page.locator('[data-answer]:visible').textContent()).includes('Pull it out now'));
  },
  'indus-free-coming-soon-bootstrap-responsive-template': async ({ open, is, shot }) => {
    const page = await open('index.html');
    const left = Number(await page.locator('[data-left]').textContent());
    await is('as many pieces are missing as days are left', async () => (await page.locator('.piece:not(.piece--on)').count()) === left);
    await page.locator('#day').focus();
    await page.keyboard.press('End');
    await is('on the last day the bridge is whole', async () => (await page.locator('.piece:not(.piece--on)').count()) === 0);
    await page.getByRole('button', { name: 'Back to today' }).click();
    await is('the way back to today works', async () => (await page.locator('.piece:not(.piece--on)').count()) === left);
    await page.locator('#words').fill('For the ferry crew');
    await is('the words stand on the plate', async () => (await page.locator('[data-plate-words]').textContent()) === 'For the ferry crew');
    await page.locator('#number').fill('2');
    await page.locator('#plate .btn').click();
    await is('a piece that hangs already is refused', async () => (await page.locator('#number-error').textContent()).includes('Choose a value'));
    await shot(page, 'plate');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.reload();
    await is('the ferry starts on the water', async () => page.locator('[data-boat]').evaluate((boat) => new DOMMatrix(getComputedStyle(boat).transform).f > 600));
  },
  'mentor-free-html5-bootstrap-coming-soon-template': async ({ open, is, shot }) => {
    const page = await open('index.html');
    await page.locator('select[name=situation]').selectOption('4');
    await page.locator('select[name=time]').selectOption('1');
    await is('the sentence finds another mentor', async () => (await page.locator('[data-name]').textContent()) === 'Petra');
    await is('the letter follows the sentence', async () => (await page.locator('#letter').inputValue()).includes('about to retire'));
    await shot(page, 'match');
    await page.getByRole('button', { name: 'Somebody else' }).click();
    await is('there is somebody else', async () => (await page.locator('[data-name]').textContent()) !== 'Petra');
    await page.locator('#letter').fill('My own words.');
    await page.locator('select[name=how]').selectOption('2');
    await is('own words are not overwritten', async () => (await page.locator('#letter').inputValue()) === 'My own words.');
    const phone = await open('index.html', 320);
    await is('the longest choice fits on a small phone', async () => {
      await phone.locator('select[name=situation]').selectOption('3');
      return phone.locator('select[name=situation]').evaluate((select) => select.getBoundingClientRect().right <= innerWidth);
    });
  },
  'next-responsive-coming-soon-bootstrap-template': async ({ open, is, shot }) => {
    const page = await open('index.html');
    await page.locator('input[value=bread]').check({ force: true });
    await is('the stamp is on the envelope', async () => page.locator('[data-envelope] [data-stamp=bread]').isVisible());
    await is('the letter belongs to the stamp', async () => page.getByRole('heading', { name: 'A loaf that waited two days' }).isVisible());
    await page.locator('.envelope .btn').click();
    await is('without an address it is not posted', async () => (await page.locator('.envelope--posted').count()) === 0 && (await page.locator('#email-error').textContent()).length > 0);
    await page.locator('#email').fill('name@example.com');
    await page.locator('.envelope .btn').click();
    await is('the postmark lands on the stamp', async () => (await page.locator('.envelope--posted').count()) === 1);
    await page.waitForTimeout(300);
    await shot(page, 'posted');
  },
  'thin-green-line': async ({ open, is, shot }) => {
    const page = await open('walks.html?season=Summer');
    await is('a link from the start page sets the season', async () => (await page.locator('[data-walk]:visible').count()) === 3);
    await page.locator('input[name=train]').check();
    await is('the filters work together', async () => (await page.locator('[data-count]').textContent()) === '1 walk');
    await page.locator('#words').fill('zeppelin');
    await page.locator('[data-reset]').click();
    await is('there is a way back to all walks', async () => (await page.locator('[data-walk]:visible').count()) === 7);
    await page.locator('#order').selectOption('km');
    await is('the shortest walk is first', async () => (await page.locator('[data-walk]').first().getAttribute('data-km')) === '7');
    const walk = await open('walks/cloud-farm.html');
    await walk.locator('.follow a').nth(2).click();
    await is('the line follows the text', async () => Number.parseFloat(await walk.locator('[data-km]').textContent()) > 6);
    await walk.waitForTimeout(300);
    await shot(walk, 'follow');
    const about = await open('about.html');
    await about.getByText('Flask of tea').click();
    await is('the bag gets heavier', async () => (await about.locator('[data-sum]').textContent()).startsWith('2.6'));
  },
};
const alone = ['coffee-shop-free-html5-template', 'moon-free-bootstrap-coming-soon-template', 'startbootstrap-clean-blog-1.0.2', 'html5-responsive-coming-soon-page', 'light-coming-soon-html-responsive-template', 'indus-free-coming-soon-bootstrap-responsive-template', 'mentor-free-html5-bootstrap-coming-soon-template', 'next-responsive-coming-soon-bootstrap-template', 'thin-green-line'];
for (const file of readdirSync(join(root, 'modern-src', 'tools', 'flows'))) {
  const slug = file.replace('.mjs', '');
  const module = await import(`./flows/${file}`);
  flows[slug] = module.walk;
  if (module.alone) alone.push(slug);
}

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
