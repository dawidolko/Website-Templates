/*
 * The one file to edit first: names, texts, rules and colours. The wind scale is in lib/scale.ts, the log in lib/log.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (ink -> --ink).
 * Paper and ink are all there is, as in a woodcut.
 */
import type { Palette, Tokens } from './lib/look';

const print = (paper: string, ink: string, tint: string, muted: string): Tokens => ({ bg: paper, surface: paper, paper, ink, tint, muted, line: ink, brand: ink, 'on-brand': paper, error: ink });

const palettes: Palette[] = [
  { id: 'black', name: 'Black ink', light: print('#ffffff', '#0a0a0a', '#ececec', '#4d4d4d'), dark: print('#0a0a0a', '#ffffff', '#242424', '#bdbdbd') },
  { id: 'blue', name: 'Blue ink', light: print('#ffffff', '#0b2f8f', '#e2eafb', '#3f5488'), dark: print('#071c57', '#eef3ff', '#133080', '#b3c3ee') },
  { id: 'red', name: 'Red ink', light: print('#ffffff', '#b00f1c', '#fbe4e4', '#7d3a3f'), dark: print('#3b0509', '#ffe3df', '#5d1016', '#e3b0ac') },
];

export const site = {
  name: 'Watch House',
  title: 'Watch House: what does force 6 look like?',
  description: 'A free website template for a club by the sea: a woodcut sea that follows the thirteen steps of the Beaufort scale, a converter for your forecast, rules for boats and a log to filter.',
  lang: 'en',
  key: 'watch-house-look',
  palette: 'black',
  palettes,
  swatch: ['paper', 'ink'],
  nav: [
    { href: '/index.html', label: 'The scale' },
    { href: '/log.html', label: 'Log' },
    { href: '/join.html', label: 'Keep watch' },
  ],
  start: 6,
  /* From which force to which: g = go, c = with care, and nothing for no. */
  crafts: [
    { name: 'Swimmers', go: [0, 2], care: [3, 3], why: 'Between the two posts only' },
    { name: 'Rowing boats', go: [0, 3], care: [4, 4], why: 'Never alone from 4' },
    { name: 'Dinghies', go: [2, 4], care: [5, 5], why: 'Below 2 you will paddle home' },
    { name: 'Kites', go: [4, 5], care: [6, 6], why: 'Not with wind off the land' },
    { name: 'The island ferry', go: [0, 7], care: [8, 8], why: 'At 8 the captain decides' },
    { name: 'Us, on the bench', go: [0, 9], care: [10, 10], why: 'Then we watch through the window' },
  ],
  address: ['Watch House', 'Black Point', '00-000 Sample Town'],
  email: 'watch@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
