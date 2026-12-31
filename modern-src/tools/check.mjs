/*
 * Checks the list and the built templates without a browser. Usage: node tools/check.mjs [--live]
 * Every row must lead to a folder, every address in the output must be relative and exist, nothing
 * may come from another server, and no visible text may have an em dash. With --live the old
 * addresses are also asked for on the published site.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { categories, covered, planned, renewed, templates } from './list.mjs';
import { root } from './server.mjs';

const live = 'https://templateswebsite.dawidolko.pl';
const limit = 3 * 1024 * 1024;
const problems = [];
const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(folder, entry.name)) : [join(folder, entry.name)]));

const seen = new Set();
for (const template of templates) {
  if (seen.has(template.slug)) problems.push(`${template.slug}: listed twice`);
  seen.add(template.slug);
  if (!categories.some((category) => category.id === template.category)) problems.push(`${template.slug}: unknown category ${template.category}`);
  if (!existsSync(join(root, template.slug, 'index.html'))) problems.push(`${template.slug}: the old version has no index.html`);
  if (template.modern && !existsSync(join(root, 'modern', template.slug, 'index.html'))) problems.push(`${template.slug}: the new version is not built`);
  if (template.modern && !existsSync(join(root, 'assets', 'modern', `${template.slug}.webp`))) problems.push(`${template.slug}: the preview is missing`);
}

for (const template of renewed) if (renewed.some((other) => other !== template && template.family && other.family === template.family)) problems.push(`${template.slug}: its family has two new versions`);

const pages = new Map();
const read = (file) => pages.get(file) ?? pages.set(file, readFileSync(file, 'utf8')).get(file);
const ids = (file) => new Set([...read(file).matchAll(/\sid=["']?([^"'\s>]+)/g)].map((match) => match[1]));
let links = 0;
for (const slug of existsSync(join(root, 'modern')) ? readdirSync(join(root, 'modern')) : []) {
  const folder = join(root, 'modern', slug);
  if (!statSync(folder).isDirectory()) continue;
  if (!templates.some((template) => template.slug === slug && template.modern)) problems.push(`modern/${slug}: not in the list`);
  if (!existsSync(join(folder, 'CREDITS.txt'))) problems.push(`modern/${slug}: CREDITS.txt is missing`);
  const files = walk(folder);
  const size = files.reduce((sum, file) => sum + statSync(file).size, 0);
  if (size > limit) problems.push(`modern/${slug}: ${Math.round(size / 1024)} kB, the limit is ${limit / 1024} kB`);
  for (const file of files) {
    const name = relative(root, file);
    if (name.split('/').some((part) => part.startsWith('_'))) problems.push(`${name}: a name with an underscore in front is left out by Jekyll`);
    if (!/\.(html|css)$/.test(file)) continue;
    const text = read(file);
    const target = (address) => {
      links += 1;
      if (/^(https?:)?\/\//.test(address) || /^(data|mailto|tel):/.test(address)) return;
      if (address.startsWith('/')) return problems.push(`${name}: ${address} is not relative`);
      const [path, anchor] = address.split('#');
      const goal = path.split('?')[0] ? join(dirname(file), decodeURIComponent(path.split('?')[0])) : file;
      if (!existsSync(goal)) problems.push(`${name}: ${address} does not exist`);
      else if (!relative(folder, goal) || relative(folder, goal).startsWith('..')) problems.push(`${name}: ${address} leaves the folder of the template`);
      else if (anchor && goal.endsWith('.html') && !ids(goal).has(anchor)) problems.push(`${name}: there is no #${anchor} in ${relative(folder, goal)}`);
    };
    for (const [, address] of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      /* `${...}` is a template string in a script, not an address. */
      if (address.startsWith('#') || address.startsWith('data:') || address.includes('${')) continue;
      if (/^(https?:)?\/\//.test(address)) problems.push(`${name}: loads ${address}`);
      target(address);
    }
    if (file.endsWith('.css')) continue;
    for (const [, attribute, , address] of text.matchAll(/\s(href|src|poster|component-url|renderer-url|data-src)=(["'])(.*?)\2/g)) {
      if (attribute !== 'href' && /^(https?:)?\/\//.test(address)) problems.push(`${name}: loads ${address}`);
      target(address.replaceAll('&amp;', '&'));
    }
    for (const [, , list] of text.matchAll(/\ssrcset=(["'])(.*?)\1/g)) for (const part of list.split(',')) target(part.trim().split(/\s+/)[0]);
    const visible = text.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
    if (/\u2014|&mdash;/.test(visible)) problems.push(`${name}: an em dash in the text, near "${visible.slice(visible.search(/\u2014|&mdash;/) - 30).trim().slice(0, 60)}"`);
  }
}

if (process.argv.includes('--live')) {
  const queue = templates.map((template) => `${live}/${template.slug}/`);
  const work = async () => {
    for (let address = queue.shift(); address; address = queue.shift()) {
      const response = await fetch(address, { method: 'HEAD' }).catch((error) => ({ ok: false, status: error.message }));
      if (!response.ok) problems.push(`${address}: ${response.status}`);
    }
  };
  await Promise.all(Array.from({ length: 6 }, work));
}

for (const problem of problems) console.log(problem);
console.log(`${templates.length} rows, ${renewed.length} of ${planned} new versions for ${covered} old templates, ${links} addresses, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
