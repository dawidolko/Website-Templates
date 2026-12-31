/*
 * Starts a new template from the starter. Usage: node tools/new.mjs <slug of the old template>
 */
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const workspace = join(dirname(fileURLToPath(import.meta.url)), '..');
const [slug] = process.argv.slice(2);
const { templates } = JSON.parse(readFileSync(join(workspace, '..', '_data', 'templates.json'), 'utf8'));
const target = join(workspace, 'templates', slug ?? '');

if (!templates.some((template) => template.slug === slug)) {
  console.error(`"${slug ?? ''}" is not in _data/templates.json. Use the folder name of the old template.`);
  process.exit(1);
}
if (existsSync(target)) {
  console.error(`${target} exists already.`);
  process.exit(1);
}
cpSync(join(workspace, 'starter'), target, { recursive: true });
const file = join(target, 'package.json');
writeFileSync(file, readFileSync(file, 'utf8').replace(/"name": "[^"]*"/, `"name": "${slug.replaceAll('.', '-')}-modern"`));
console.log(`Created ${target}\nNext: npm install, then npm run dev --workspace templates/${slug}`);
