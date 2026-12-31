/*
 * Builds the templates and puts the result in modern/<slug>. Usage: npm run build -- [slug ...]
 * The addresses that start with a slash are rewritten to relative ones, so an output folder works
 * under any address and also when it is copied alone.
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, posix, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const workspace = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(workspace, '..', 'modern');
const templates = join(workspace, 'templates');
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(templates).filter((name) => existsSync(join(templates, name, 'package.json')));

const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(folder, entry.name)) : [join(folder, entry.name)]));

const toRelative = (from, address) => {
  const [, path, rest] = address.match(/^\/([^?#]*)(.*)$/);
  const target = path === '' ? 'index.html' : path;
  const result = posix.relative(posix.dirname(from), target) || posix.basename(target);
  return (result.startsWith('.') ? result : `./${result}`) + rest;
};

const rewrite = (file, text) => {
  const relativeAddress = (address) => toRelative(file, address);
  if (extname(file) === '.css') return text.replace(/url\((["']?)(\/[^/"')][^"')]*)\1\)/g, (_, quote, address) => `url(${quote}${relativeAddress(address)}${quote})`);
  return text
    .replace(/(\s(?:href|src|poster|action|component-url|renderer-url|before-hydration-url|data-src)=)(["'])(\/(?!\/)[^"']*)\2/g, (_, name, quote, address) => `${name}${quote}${relativeAddress(address)}${quote}`)
    .replace(/(\ssrcset=)(["'])([^"']*)\2/g, (_, name, quote, list) => `${name}${quote}${list.split(',').map((part) => part.trim().replace(/^\/(?!\/)\S*/, relativeAddress)).join(', ')}${quote}`)
    .replace(/url\((["']?)(\/[^/"')][^"')]*)\1\)/g, (_, quote, address) => `url(${quote}${relativeAddress(address)}${quote})`);
};

let failed = 0;
for (const slug of slugs) {
  const folder = join(templates, slug);
  const started = Date.now();
  rmSync(join(folder, 'dist'), { recursive: true, force: true });
  const run = spawnSync(join(workspace, 'node_modules', '.bin', 'astro'), ['build', '--silent'], { cwd: folder, encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
  if (run.status !== 0) {
    failed += 1;
    console.error(`FAILED ${slug}\n${run.stdout}\n${run.stderr}`);
    continue;
  }
  const dist = join(folder, 'dist');
  for (const path of walk(dist)) {
    if (!['.html', '.css'].includes(extname(path))) continue;
    writeFileSync(path, rewrite(relative(dist, path), readFileSync(path, 'utf8')));
  }
  const target = join(output, slug);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(dist, target, { recursive: true });
  rmSync(dist, { recursive: true, force: true });
  const { dependencies = {} } = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8'));
  for (const name of Object.keys(dependencies).filter((dependency) => dependency.startsWith('@fontsource'))) {
    mkdirSync(join(target, 'licenses'), { recursive: true });
    cpSync(join(workspace, 'node_modules', name, 'LICENSE'), join(target, 'licenses', `${name.split('/')[1]}.txt`));
  }
  const files = walk(target);
  console.log(`${slug}: ${files.length} files, ${Math.round(files.reduce((sum, path) => sum + statSync(path).size, 0) / 1024)} kB, ${((Date.now() - started) / 1000).toFixed(1)} s`);
}
process.exit(failed ? 1 : 0);
