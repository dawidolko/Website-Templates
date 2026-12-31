/*
 * Writes two parts of README.md from _data/templates.json: the new versions near the top and the
 * full list below. Usage: node tools/readme.mjs. With --check it changes nothing and fails when
 * the file is out of date.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { categories, covered, newFor, planned, renewed, templates } from './list.mjs';
import { root } from './server.mjs';

const live = 'https://templateswebsite.dawidolko.pl';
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

const pairs = Array.from({ length: Math.ceil(renewed.length / 2) }, (_, index) => renewed.slice(index * 2, index * 2 + 2));
const row = (template) => {
  const fresh = newFor(template);
  const first = `| ${String(template.n).padStart(2, '0')} | **${template.name}**<br>${template.slug} | [open the old one](${oldLink(template)}) |`;
  if (!fresh) return `${first} planned | | |`;
  return `${first} [open the new one](${newLink(fresh)})${fresh === template ? '' : `<br>shared with ${fresh.name}`} | ${fresh.modern.stack} | <a href="${newLink(fresh)}"><img src="${picture(fresh)}" alt="" width="160"></a> |`;
};

const parts = {
  new: [
    `**${renewed.length < planned ? `${renewed.length} of ${planned}` : `All ${planned}`} new versions are ready.** They stand for ${covered === templates.length ? `all ${templates.length}` : `${covered} of the ${templates.length}`} old templates, because templates of the same kind share one.`,
    '',
    '<table>',
    ...pairs.map((pair) => `<tr>\n${pair.map(card).join('\n')}\n</tr>`),
    '</table>',
  ],
  templates: [
    'The old templates stay as they were made. Where the new version is ready, both are live, so open the two and take the one you like.',
    '',
    ...categories.flatMap(({ id, name }) => {
      const inside = templates.filter((template) => template.category === id).sort((a, b) => Boolean(newFor(b)) - Boolean(newFor(a)) || a.n - b.n);
      return [`### ${name}`, '', '| No. | Template | Old version | New version | Built with | Preview |', '| --- | --- | --- | --- | --- | --- |', ...inside.map(row), ''];
    }),
  ],
};

const file = join(root, 'README.md');
const text = readFileSync(file, 'utf8');
let next = text;
for (const [name, lines] of Object.entries(parts)) {
  const [start, end] = [`<!-- ${name}:start -->`, `<!-- ${name}:end -->`];
  if (!next.includes(start) || !next.includes(end)) throw new Error(`README.md needs the marks ${start} and ${end}.`);
  next = `${next.slice(0, next.indexOf(start))}${[start, '', ...lines].join('\n').trimEnd()}\n\n${next.slice(next.indexOf(end))}`;
}
if (process.argv.includes('--check')) {
  if (next !== text) {
    console.error('The lists in README.md are out of date. Run: npm run readme');
    process.exit(1);
  }
  console.log('The lists in README.md are up to date');
} else {
  writeFileSync(file, next);
  console.log(`README.md: ${templates.length} templates, ${renewed.length} of ${planned} new versions`);
}
