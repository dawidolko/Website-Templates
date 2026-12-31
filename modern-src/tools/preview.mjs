/*
 * Takes the small pictures of the new versions for README.md and the home page and puts them in
 * assets/modern. Usage: node tools/preview.mjs [slug ...]
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { renewed } from './list.mjs';
import { root, serve } from './server.mjs';

const wanted = process.argv.slice(2);
const slugs = renewed.filter((template) => !wanted.length || wanted.includes(template.slug)).map((template) => template.slug);
const folder = join(root, 'assets', 'modern');
mkdirSync(folder, { recursive: true });

const { address, close } = await serve(join(root, 'modern'));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce', colorScheme: 'light' });
for (const slug of slugs) {
  await page.goto(`${address}/${slug}/index.html`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const { size } = await sharp(await page.screenshot()).resize(960).webp({ quality: 80 }).toFile(join(folder, `${slug}.webp`));
  console.log(`${slug}.webp ${Math.round(size / 1024)} kB`);
}
await browser.close();
close();
