/*
 * The one file to edit first: name, texts, mouldings, mounts, glass, prices and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (wall -> --wall).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'cobalt',
    name: 'Cobalt wall',
    light: { bg: '#1b3fb5', ink: '#ffffff', muted: '#d5defb', line: '#6d87de', brand: '#ffffff', 'on-brand': '#142f8a', wood: '#c58a56', 'wood-dark': '#8e5b32', shade: '#0c2170', surface: '#ffffff', 'surface-ink': '#101935', 'surface-muted': '#4d5672', 'surface-line': '#cdd3e4', error: '#ffd0c8' },
    dark: { bg: '#0b1536', ink: '#eef2ff', muted: '#aebce6', line: '#354987', brand: '#c9d6ff', 'on-brand': '#0b1536', wood: '#8b6140', 'wood-dark': '#5b3c24', shade: '#040919', surface: '#13204a', 'surface-ink': '#eef2ff', 'surface-muted': '#b3c0e8', 'surface-line': '#3a4d8b', error: '#ffb8ac' },
  },
  {
    id: 'rose',
    name: 'Rose room',
    light: { bg: '#edb8b4', ink: '#3b0d17', muted: '#642c36', line: '#c98a88', brand: '#3b0d17', 'on-brand': '#ffffff', wood: '#7b4c33', 'wood-dark': '#532f1d', shade: '#b8787a', surface: '#fff9f8', 'surface-ink': '#3b0d17', 'surface-muted': '#70434b', 'surface-line': '#e6cbc9', error: '#8d0f12' },
    dark: { bg: '#331019', ink: '#ffeeec', muted: '#dbaeb0', line: '#6d3a45', brand: '#f4c0bb', 'on-brand': '#331019', wood: '#7b4c33', 'wood-dark': '#4c2a19', shade: '#19060b', surface: '#451a25', 'surface-ink': '#ffeeec', 'surface-muted': '#dfb6b8', 'surface-line': '#74424d', error: '#ffb8ac' },
  },
  {
    id: 'white',
    name: 'White room',
    light: { bg: '#f2f2ef', ink: '#141414', muted: '#50504d', line: '#c4c4be', brand: '#141414', 'on-brand': '#ffffff', wood: '#d6ab7b', 'wood-dark': '#a87b4c', shade: '#c4c4be', surface: '#ffffff', 'surface-ink': '#141414', 'surface-muted': '#555551', 'surface-line': '#d5d5d0', error: '#96180f' },
    dark: { bg: '#1b1b1a', ink: '#f4f4f1', muted: '#b9b9b3', line: '#4b4b47', brand: '#f4f4f1', 'on-brand': '#1b1b1a', wood: '#8b6140', 'wood-dark': '#5b3c24', shade: '#0b0b0a', surface: '#262624', 'surface-ink': '#f4f4f1', 'surface-muted': '#bdbdb7', 'surface-line': '#52524e', error: '#ffb8ac' },
  },
];

export const site = {
  name: 'Frames',
  title: 'Frames: picture framing workshop website template',
  description: 'A free one-page website template for a picture framer: frame your own picture in the browser, see it on the wall in its real size, and get the price.',
  lang: 'en',
  key: 'frames-look',
  palette: 'cobalt',
  palettes,
  swatch: ['bg', 'surface', 'wood'],
  nav: [
    { href: '#yours', label: 'Frame yours' },
    { href: '#things', label: 'Not only pictures' },
    { href: '#light', label: 'Light' },
    { href: '#people', label: 'Workshop' },
    { href: '#order', label: 'Order' },
  ],
  /* wide in centimetres; bands from the outside to the inside: share of the width and colour. */
  mouldings: [
    { id: 'oak', name: 'Oak', wide: 2.2, metre: 19, bands: [[1, '#cfa36c']] },
    { id: 'black', name: 'Thin black', wide: 1.2, metre: 14, bands: [[0.8, '#1b1a1a'], [0.2, '#3d3b3a']] },
    { id: 'gold', name: 'Gold, stepped', wide: 5.2, metre: 58, bands: [[0.16, '#a67a24'], [0.2, '#e3bd58'], [0.1, '#8e661b'], [0.36, '#d2a73e'], [0.18, '#f3dc92']] },
    { id: 'walnut', name: 'Walnut, gold lip', wide: 3.6, metre: 36, bands: [[0.82, '#5a3823'], [0.18, '#d8b252']] },
    { id: 'white', name: 'White, limed', wide: 2.8, metre: 22, bands: [[0.7, '#f4f2ec'], [0.3, '#dcd9cf']] },
    { id: 'red', name: 'Red lacquer', wide: 1.8, metre: 27, bands: [[0.75, '#c1281f'], [0.25, '#8d1812']] },
  ] as { id: string; name: string; wide: number; metre: number; bands: [number, string][] }[],
  mounts: [
    { id: 'white', name: 'White', colour: '#fbfaf6' },
    { id: 'cream', name: 'Ivory', colour: '#f1e8d2' },
    { id: 'grey', name: 'Grey', colour: '#a9adb0' },
    { id: 'ink', name: 'Ink blue', colour: '#1f2c4c' },
    { id: 'moss', name: 'Moss', colour: '#5f6d4b' },
  ],
  glasses: [
    { id: 'plain', name: 'Plain glass', square: 45, text: 'Mirrors the window a little.' },
    { id: 'clear', name: 'Museum glass', square: 210, text: 'You do not see it, and it keeps the ultraviolet light out.' },
  ],
  work: 32,
  mountSquare: 38,
  things: [
    { name: 'A football shirt', price: 'from €140', text: 'Sewn to linen with eighty stitches that all come out again.' },
    { name: 'A letter with writing on both sides', price: 'from €85', text: 'Between two panes, so that you can turn it round.' },
    { name: 'Embroidery', price: 'from €95', text: 'Stretched over a padded board. Never glued, whatever somebody told you.' },
    { name: 'Medals, keys, a baby shoe', price: 'from €120', text: 'In a deep box with a door at the back.' },
    { name: 'An old frame', price: 'from €60', text: 'New corners, new gold where it is missing, old gold where it is not.' },
    { name: 'An oil painting that hangs like a sail', price: 'from €110', text: 'New wedges, new tension. We ring a restorer when it needs more than that.' },
  ],
  people: [
    { name: 'Ottilie Brandt', text: 'Cuts the mounts. By hand, with one blade for each picture.' },
    { name: 'Kasimir Boone', text: 'Gilds. Holds his breath for a living, because gold leaf flies away when you do not.' },
    { name: 'Wren', text: 'Dog. Sleeps under the glass table and is not for sale, people have asked.' },
  ],
  facts: [['2 weeks', 'from the first look to the nail'], ['312', 'mouldings on the wall to try'], ['45°', 'in every corner, four times']],
  hours: 'Tuesday to Friday 11 to 18, Saturday 10 to 14',
  phone: '+00 000 000 034',
  email: 'corner@example.com',
  address: ['Frames', '3 Gilder’s Yard', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
