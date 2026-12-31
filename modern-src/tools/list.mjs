/*
 * The list of templates from _data/templates.json and the answers every tool needs: which new
 * version belongs to a row and how many are planned. Old templates of one family share one new version.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './server.mjs';

export const { categories, templates } = JSON.parse(readFileSync(join(root, '_data', 'templates.json'), 'utf8'));
export const renewed = templates.filter((template) => template.modern);

/** The row whose new version stands for this template: its own, or the one of its family. */
export const newFor = (template) => (template.modern ? template : renewed.find((other) => template.family && other.family === template.family));

export const planned = new Set(templates.map((template) => template.family ?? `alone ${template.slug}`)).size;
export const covered = templates.filter(newFor).length;
