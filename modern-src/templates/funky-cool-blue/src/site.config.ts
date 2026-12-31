/*
 * The one file to edit first: the things to lay on the paper, the ready prints, sizes and colours.
 * A print is a list of things: name, x, y (on a sheet of 300 by 400), turn in degrees, size.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'sky',
    name: 'Sky and pink',
    light: { bg: '#b9e0ff', surface: '#f3faff', ink: '#0a1c56', muted: '#2f4480', line: '#7fb6e4', brand: '#0a2a8a', 'on-brand': '#ffffff', pop: '#ff7fb8', 'on-pop': '#0a1c56', s1: '#0a2a8a', s2: '#2f63d8', s3: '#ff7fb8', s4: '#f3faff', error: '#9b0018' },
    dark: { bg: '#081441', surface: '#12235f', ink: '#e6f2ff', muted: '#a9c1ee', line: '#3b52a0', brand: '#9dd0ff', 'on-brand': '#081441', pop: '#ff8cc0', 'on-pop': '#081441', s1: '#2f63d8', s2: '#9dd0ff', s3: '#ff8cc0', s4: '#12235f', error: '#ffb9c0' },
  },
  {
    id: 'lemon',
    name: 'Lemon and blue',
    light: { bg: '#ffec5c', surface: '#fffbd9', ink: '#0d1f58', muted: '#384677', line: '#d3bc1f', brand: '#1137a8', 'on-brand': '#ffffff', pop: '#5fd0f0', 'on-pop': '#0d1f58', s1: '#1137a8', s2: '#5fd0f0', s3: '#ffffff', s4: '#ff8a5c', error: '#9b0018' },
    dark: { bg: '#141a3c', surface: '#222a58', ink: '#fff9d2', muted: '#c9c7b4', line: '#535c92', brand: '#ffec5c', 'on-brand': '#141a3c', pop: '#5fd0f0', 'on-pop': '#0d1f58', s1: '#ffec5c', s2: '#5fd0f0', s3: '#3b5bd0', s4: '#ff8a5c', error: '#ffb9c0' },
  },
  {
    id: 'mint',
    name: 'Mint and plum',
    light: { bg: '#aef0cf', surface: '#effdf6', ink: '#2a0d4a', muted: '#543b70', line: '#66c79a', brand: '#4a1580', 'on-brand': '#ffffff', pop: '#ffb03b', 'on-pop': '#2a0d4a', s1: '#4a1580', s2: '#1e56c9', s3: '#ffb03b', s4: '#effdf6', error: '#9b0018' },
    dark: { bg: '#1c0a31', surface: '#301650', ink: '#eafff4', muted: '#bfb2d6', line: '#614690', brand: '#aef0cf', 'on-brand': '#1c0a31', pop: '#ffb03b', 'on-pop': '#2a0d4a', s1: '#7a3fc4', s2: '#aef0cf', s3: '#ffb03b', s4: '#3e74e6', error: '#ffb9c0' },
  },
];

export type Laid = [thing: string, x: number, y: number, turn: number, size: number];
export interface Print { id: string; name: string; kind: string; left: number; text: string; blue: string; white: string; things: Laid[] }

export const site = {
  name: 'Funky Cool Blue',
  title: 'Funky Cool Blue: print shop template',
  description: 'A shop for sun prints. Lay ferns, keys and feathers on the paper, leave it in the sun for a few minutes, and order the blue picture you made.',
  lang: 'en',
  key: 'cool-look',
  palette: 'sky',
  palettes,
  swatch: ['bg', 'brand', 'pop'],
  nav: [
    { href: '/index.html', label: 'Make one' },
    { href: '/prints.html', label: 'Ready prints' },
    { href: '/how.html', label: 'How it works' },
  ],
  things: [
    { id: 'fern', name: 'Fern', color: '#2f7a3b' },
    { id: 'feather', name: 'Feather', color: '#6d6f7c' },
    { id: 'ginkgo', name: 'Ginkgo leaf', color: '#d9a400' },
    { id: 'clock', name: 'Dandelion', color: '#8d8a78' },
    { id: 'key', name: 'Key', color: '#8a6a2a' },
    { id: 'scissors', name: 'Scissors', color: '#4a4f5c' },
    { id: 'doily', name: 'Doily', color: '#ffffff' },
    { id: 'specs', name: 'Glasses', color: '#2b2b33' },
  ],
  start: [['fern', 118, 205, -14, 1.5], ['key', 222, 292, 24, 0.95], ['clock', 226, 128, 10, 0.95]] as Laid[],
  sizes: [
    { id: 's', name: 'Postcard, 10 × 15 cm', price: 12 },
    { id: 'm', name: 'Book, 15 × 20 cm', price: 24 },
    { id: 'l', name: 'Window, 30 × 40 cm', price: 58 },
  ],
  baths: [
    { id: 'water', name: 'Water', text: 'stays blue', deep: '#0b2f8c', pale: '#dbe9f6' },
    { id: 'tea', name: 'Black tea', text: 'turns to ink', deep: '#231f3a', pale: '#eadcc6' },
    { id: 'soda', name: 'Washing soda', text: 'goes pale', deep: '#7a86b8', pale: '#f3efdc' },
  ],
  kinds: ['Plants', 'Drawers', 'Mixed'],
  prints: [
    { id: 'two-ferns', name: 'Two ferns, one quarrel', kind: 'Plants', left: 6, text: 'They were laid side by side. The wind had another idea.', blue: '#0b2f8c', white: '#e6f0fa', things: [['fern', 105, 215, -22, 1.5], ['fern', 200, 190, 160, 1.4]] },
    { id: 'lost-keys', name: 'Lost property', kind: 'Drawers', left: 3, text: 'Five keys. Nobody knows what they open.', blue: '#103a9e', white: '#dfeaf7', things: [['key', 70, 110, 20, 0.95], ['key', 170, 95, -35, 1.05], ['key', 235, 200, 70, 0.9], ['key', 105, 250, -10, 1.1], ['key', 200, 320, 40, 0.95]] },
    { id: 'wish', name: 'Three wishes', kind: 'Plants', left: 9, text: 'Do not breathe while laying this one.', blue: '#0a2a7e', white: '#e8f1fb', things: [['clock', 90, 170, -12, 1.2], ['clock', 205, 130, 14, 1], ['clock', 190, 290, 4, 1.25]] },
    { id: 'table', name: 'Sunday table', kind: 'Drawers', left: 2, text: 'A doily that three grandmothers refused to throw away.', blue: '#12409f', white: '#e2ecf8', things: [['doily', 150, 170, 0, 1.45], ['scissors', 150, 315, 88, 0.95]] },
    { id: 'feathers', name: 'Somebody flew off', kind: 'Mixed', left: 5, text: 'Picked up between the bus stop and the shop.', blue: '#0b2f8c', white: '#dce8f5', things: [['feather', 90, 180, -28, 1.45], ['feather', 170, 215, 4, 1.6], ['feather', 238, 170, 32, 1.2]] },
    { id: 'fans', name: 'Yellow in blue', kind: 'Plants', left: 0, text: 'Ginkgo, collected on the one day when they all fall.', blue: '#0e3795', white: '#e7f0fa', things: [['ginkgo', 85, 110, -30, 1], ['ginkgo', 205, 120, 20, 1.2], ['ginkgo', 110, 250, 150, 1.2], ['ginkgo', 220, 300, -70, 0.95]] },
    { id: 'reader', name: 'Where are my glasses', kind: 'Drawers', left: 4, text: 'On the paper. They were on the paper.', blue: '#0a2a7e', white: '#dbe7f5', things: [['specs', 150, 140, -8, 1.35], ['feather', 95, 290, 60, 1.1], ['key', 225, 290, -20, 0.85]] },
    { id: 'haircut', name: 'Haircut for a fern', kind: 'Mixed', left: 7, text: 'It asked for a little off the top.', blue: '#113c9c', white: '#e4eef9', things: [['fern', 125, 240, -8, 1.55], ['scissors', 205, 105, -128, 1.05]] },
  ] as Print[],
  post: 6,
  free: 80,
  address: ['Funky Cool Blue', 'Roof terrace, Laundry Street 9', '00-000 Sample Town'],
  email: 'sun@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
