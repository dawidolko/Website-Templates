/*
 * Writes the list of templates in README.md from _data/templates.json. Usage: node tools/readme.mjs
 * With --check it changes nothing and fails when the list in the file is out of date.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const live = 'https://templateswebsite.dawidolko.pl';
const start = '<!-- templates:start -->';
const end = '<!-- templates:end -->';

const { categories, templates } = JSON.parse(readFileSync(join(root, '_data', 'templates.json'), 'utf8'));
const modern = templates.filter((template) => template.modern);
/* Near-duplicates have the same family and share one new version. */
const shared = (template) => template.family && modern.find((other) => other.family === template.family);
const covered = templates.filter((template) => template.modern || shared(template));
const oldLink = ({ slug }) => `${live}/${slug}/`;
const newLink = ({ slug }) => `${live}/modern/${slug}/`;
const picture = ({ slug }) => `assets/modern/${slug}.webp`;
const source = ({ slug }) => `https://github.com/dawidolko/Website-Templates/tree/master/modern-src/templates/${slug}`;

const card = (template) => `<td width="50%" valign="top">
<a href="${newLink(template)}"><img src="${picture(template)}" alt="Start page of ${template.modern.name}" width="100%"></a><br>
<b>${template.modern.name}</b> (${template.modern.stack})<br>
${template.modern.text}<br>
<a href="${newLink(template)}">New version</a> | <a href="${oldLink(template)}">Old version</a> | <a href="${source(template)}">Source</a>
</td>`;

const pairs = Array.from({ length: Math.ceil(modern.length / 2) }, (_, index) => modern.slice(index * 2, index * 2 + 2));
const row = (template) =>
  template.modern
    ? `| ${String(template.n).padStart(2, '0')} | **${template.name}**<br>${template.slug} | [open the old one](${oldLink(template)}) | [open the new one](${newLink(template)}) | ${template.modern.stack} | <a href="${newLink(template)}"><img src="${picture(template)}" alt="" width="160"></a> |`
    : `| ${String(template.n).padStart(2, '0')} | **${template.name}**<br>${template.slug} | [open the old one](${oldLink(template)}) | ${shared(template) ? `[${shared(template).modern.name}](${newLink(shared(template))}), shared with ${shared(template).name} | ${shared(template).modern.stack}` : 'planned |'} | |`;

const rank = (template) => (template.modern ? 0 : shared(template) ? 1 : 2);

const list = [
  start,
  '',
  `The old templates stay as they were made. Next to them grows a second set: the same kinds of site, designed again and written with Astro, Tailwind CSS 4 and TypeScript. There are ${modern.length} new versions so far, and because near-duplicates share one, they stand for ${covered.length} of the ${templates.length} old templates. Both are live, so open the two and take the one you like.`,
  '',
  '### New versions',
  '',
  '<table>',
  ...pairs.map((pair) => `<tr>\n${pair.map(card).join('\n')}\n</tr>`),
  '</table>',
  '',
  ...categories.flatMap(({ id, name }) => {
    const inside = templates.filter((template) => template.category === id).sort((a, b) => rank(a) - rank(b) || a.n - b.n);
    return [`### ${name}`, '', '| No. | Template | Old version | New version | Built with | Preview |', '| --- | --- | --- | --- | --- | --- |', ...inside.map(row), ''];
  }),
  end,
].join('\n');

const file = join(root, 'README.md');
const text = readFileSync(file, 'utf8');
if (!text.includes(start) || !text.includes(end)) throw new Error(`README.md needs the marks ${start} and ${end}.`);
const next = text.slice(0, text.indexOf(start)) + list + text.slice(text.indexOf(end) + end.length);
if (process.argv.includes('--check')) {
  if (next !== text) {
    console.error('The list in README.md is out of date. Run: npm run readme');
    process.exit(1);
  }
  console.log('The list in README.md is up to date');
} else {
  writeFileSync(file, next);
  console.log(`README.md: ${templates.length} templates, ${modern.length} with a new version`);
}
