/*
 * Opens every page of the new templates in a headless browser and checks what a reviewer would:
 * axe (WCAG 2.2 AA) in every palette and theme, sideways scroll at 320 px, errors in the console,
 * requests to other hosts. With --shots <folder> it also takes pictures at 390 and 1440 px, twice the size.
 * CHROMIUM may name a browser that is already on the disk; otherwise run npx playwright install chromium.
 * Usage: npm run review -- [slug ...] [--shots folder] [--only page] [--fast]
 */
import { mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { chromium } from 'playwright';
import { root, serve } from './server.mjs';

const argument = (name) => {
  const at = process.argv.indexOf(name);
  return at > 0 ? process.argv.splice(at, 2)[1] : undefined;
};
const shots = argument('--shots');
const only = argument('--only');
const fast = process.argv.includes('--fast');
const modern = join(root, 'modern');
const named = process.argv.slice(2).filter((value) => !value.startsWith('--'));
const slugs = named.length ? named : readdirSync(modern).filter((name) => statSync(join(modern, name)).isDirectory());
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(folder, entry.name)) : [join(folder, entry.name)]));

const { address, close } = await serve();
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let problems = 0;
const report = (text) => {
  problems += 1;
  console.log(text);
};

const seen = async (page) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 30));
    }
    scrollTo({ top: 0, behavior: 'instant' });
    await document.fonts.ready;
    await Promise.all([...document.images].filter((image) => !image.complete).map((image) => new Promise((done) => (image.onload = image.onerror = done))));
  });
  await page.waitForTimeout(250);
};

for (const slug of slugs) {
  const pages = walk(join(modern, slug)).filter((file) => file.endsWith('.html')).map((file) => relative(join(modern, slug), file)).filter((file) => !only || only.split(',').includes(file));
  if (shots) mkdirSync(join(shots, slug), { recursive: true });
  for (const file of pages) {
    const url = `${address}/modern/${slug}/${file}`;
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce', colorScheme: 'light' });
    const page = await context.newPage();
    page.on('console', (message) => message.type() === 'error' && report(`${slug}/${file}: console: ${message.text()}`));
    page.on('pageerror', (error) => report(`${slug}/${file}: error: ${error.message}`));
    page.on('request', (request) => !request.url().startsWith(address) && !request.url().startsWith('data:') && report(`${slug}/${file}: outside request ${request.url()}`));
    page.on('response', (response) => response.status() >= 400 && report(`${slug}/${file}: ${response.status()} ${response.url()}`));
    await page.goto(url);
    const palettes = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-look] input[name$="-palette"]')].map((radio) => radio.value))]);
    const looks = palettes.flatMap((palette) => [[palette, 'light'], [palette, 'dark']]);
    await page.addScriptTag({ content: axe });
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await seen(page);
      for (const [index, [palette, theme]] of looks.entries()) {
        await page.evaluate(([p, t]) => Object.assign(document.documentElement.dataset, { palette: p, theme: t }) && document.dispatchEvent(new CustomEvent('lookchange')), [palette, theme]);
        await page.waitForTimeout(80);
        if (!(fast && index > 1)) {
          const { violations } = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
          for (const violation of violations) report(`${slug}/${file} ${width} ${palette} ${theme}: ${violation.id} (${violation.nodes.length}) ${violation.nodes.slice(0, 3).map((node) => `${node.target.join(' ')} ${node.any[0]?.message ?? ''}`).join(' | ')}`);
        }
        if (shots && (index < 2 || (file === 'index.html' && !fast))) await page.screenshot({ path: join(shots, slug, `${file.replace('.html', '').replaceAll('/', '-')}-${width}-${palette}-${theme}.jpg`), type: 'jpeg', quality: 82, fullPage: true });
      }
    }
    await page.setViewportSize({ width: 320, height: 640 });
    const wide = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth;
      const offenders = [...document.body.querySelectorAll('*')].filter((element) => {
        const box = element.getBoundingClientRect();
        if (box.width === 0 || box.right <= limit + 1) return false;
        for (let up = element.parentElement; up && up !== document.body; up = up.parentElement) if (getComputedStyle(up).overflowX !== 'visible') return false;
        return true;
      });
      const cut = [...document.querySelectorAll('h1, h2, h3, p, a, button, label, li, dt, dd, th, td, strong, span')].filter((element) => {
        const texts = [...element.childNodes].filter((node) => node.nodeType === 3 && node.data.trim());
        if (!texts.length || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
        const past = texts.some((node) => {
          const range = document.createRange();
          range.selectNodeContents(node);
          const box = range.getBoundingClientRect();
          return box.width > 2 && (box.right > limit + 2 || box.left < -2);
        });
        if (!past) return false;
        for (let up = element; up && up !== document.body; up = up.parentElement) if (['auto', 'scroll'].includes(getComputedStyle(up).overflowX) || getComputedStyle(up).clipPath !== 'none') return false;
        return true;
      });
      return { cut: cut.slice(0, 3).map((element) => `${element.tagName}.${element.getAttribute('class')} "${element.textContent.trim().slice(0, 30)}"`), scroll: document.documentElement.scrollWidth > limit, offenders: offenders.slice(0, 3).map((element) => `${element.tagName}.${element.getAttribute('class')}`) };
    });
    if (wide.scroll || wide.offenders.length) report(`${slug}/${file}: wider than 320 px: ${wide.offenders.join(' | ')}`);
    if (wide.cut.length) report(`${slug}/${file}: text cut at the side at 320 px: ${wide.cut.join(' | ')}`);
    await context.close();
  }
  console.log(`${slug}: ${pages.length} pages looked at`);
}
await browser.close();
close();
console.log(problems ? `${problems} problems` : 'No problems');
process.exit(problems ? 1 : 0);
