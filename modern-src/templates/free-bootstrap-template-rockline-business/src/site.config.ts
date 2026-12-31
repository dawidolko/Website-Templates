/*
 * The one file to edit first: name, texts, prices, stones, course days, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (sky -> --sky).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'april',
    name: 'April',
    light: { bg: '#dcebf3', ink: '#17242b', muted: '#3f525c', line: '#9fb7c3', brand: '#17242b', 'on-brand': '#ffffff', hill: '#7fa650', far: '#a9c58d', field: '#557a33', stone: '#8b979c', gap: '#29343a', wool: '#fbfaf3', pick: '#d8452c', surface: '#f5fafc', error: '#a3200f' },
    dark: { bg: '#111d25', ink: '#e8f1f5', muted: '#a9bcc6', line: '#3a4f5b', brand: '#dcebf3', 'on-brand': '#111d25', hill: '#2f4a25', far: '#223628', field: '#223a1b', stone: '#69767c', gap: '#0a1013', wool: '#d9dcd5', pick: '#ff8a70', surface: '#192832', error: '#ffb0a2' },
  },
  {
    id: 'heather',
    name: 'Heather',
    light: { bg: '#f3e9ee', ink: '#2c1a26', muted: '#604a58', line: '#cbb0be', brand: '#5a2447', 'on-brand': '#ffffff', hill: '#a05e8c', far: '#c79dba', field: '#7c4169', stone: '#b9a184', gap: '#3b2c25', wool: '#fffdf7', pick: '#0f7a5c', surface: '#fcf8fa', error: '#a3200f' },
    dark: { bg: '#21141d', ink: '#f7ebf2', muted: '#c9afbd', line: '#543c4a', brand: '#f0bfdb', 'on-brand': '#2c1023', hill: '#54304a', far: '#3d2436', field: '#40223a', stone: '#8a765f', gap: '#130b0c', wool: '#e2dcd4', pick: '#6fd9b6', surface: '#2d1d28', error: '#ffb0a2' },
  },
  {
    id: 'snow',
    name: 'First snow',
    light: { bg: '#f4f5f6', ink: '#14181c', muted: '#4b545c', line: '#c0c7cd', brand: '#0d4fa0', 'on-brand': '#ffffff', hill: '#ffffff', far: '#dde3e8', field: '#d9e1e8', stone: '#5a646c', gap: '#14181c', wool: '#efe6d2', pick: '#0d4fa0', surface: '#ffffff', error: '#a3200f' },
    dark: { bg: '#0d1319', ink: '#eef2f5', muted: '#aab6c0', line: '#36434e', brand: '#9cc7ff', 'on-brand': '#0a1a2e', hill: '#8fa1b0', far: '#3a4956', field: '#22303b', stone: '#424d56', gap: '#070a0d', wool: '#e9e0cc', pick: '#9cc7ff', surface: '#17212a', error: '#ffb0a2' },
  },
];

export const site = {
  name: 'Rockline',
  title: 'Rockline: dry stone wall builder website template',
  description: 'A free one-page website template for a dry stone waller: put the missing stones back, look inside a wall and work out tonnes, days and price for your own.',
  lang: 'en',
  key: 'rockline-look',
  palette: 'april',
  palettes,
  swatch: ['bg', 'hill', 'stone'],
  nav: [
    { href: '#yours', label: 'Your wall' },
    { href: '#inside', label: 'Inside a wall' },
    { href: '#stone', label: 'Stone' },
    { href: '#learn', label: 'Learn it' },
    { href: '#people', label: 'People' },
    { href: '#write', label: 'Write' },
  ],
  /* The sums of the calculator. Thickness in metres, density of the stone in tonnes per cubic metre. */
  sums: { foot: 0.7, top: 0.36, density: 2.6, filled: 0.8, face: 3.5, day: 420, tonne: 95 },
  kinds: [
    { id: 'field', name: 'A new wall', stone: 1, work: 1, text: 'Two faces, open on both sides.' },
    { id: 'hold', name: 'A wall that holds a slope', stone: 1.25, work: 1.2, text: 'One face, leaning into the hill, with gravel behind it for the water.' },
    { id: 'mend', name: 'Mending a gap', stone: 0.1, work: 1.15, text: 'Your old stone goes back in. We bring a little for what broke.' },
  ],
  parts: [
    { id: 'foot', name: 'Footings', text: 'The biggest stones lie in a trench a hand deep, on firm ground. Everything else stands on them.' },
    { id: 'face', name: 'Two faces', text: 'Each stone lies with its long side into the wall and sits on two others. The faces lean towards each other, one hand on five.' },
    { id: 'heart', name: 'Hearting', text: 'Small stones fill the middle, placed by hand and never shovelled. Without them the faces fall inwards.' },
    { id: 'through', name: 'Throughs', text: 'Long stones reach from one face to the other and tie them together, one every metre.' },
    { id: 'cope', name: 'Cope', text: 'Heavy slabs on edge press the wall down. If sheep jump on it, they jump on these.' },
  ],
  stones: [
    { id: 'slate', name: 'Slate', wall: 'Orchard at Tarn End, 64 m', text: 'Thin and flat. Slow to build, because a metre of height takes twenty layers. It rings when you tap it.', courses: 15, wide: [40, 110], round: 2, tone: '#5e6d7a' },
    { id: 'lime', name: 'Limestone', wall: 'Sheepfold on Cold Rigg, 48 m', text: 'Rough, bright and full of shells. The weather eats it slowly, and ferns move in within three years.', courses: 8, wide: [28, 62], round: 7, tone: '#b3b5ac' },
    { id: 'sand', name: 'Sandstone', wall: 'Terraces in Mill Garden, 31 m', text: 'Splits into blocks that nearly fit by themselves. The kindest stone for beginners.', courses: 7, wide: [46, 96], round: 3, tone: '#c09a72' },
    { id: 'whin', name: 'River boulders', wall: 'Lane to Otter Farm, 112 m', text: 'Round as loaves. Nobody likes to build with them, and the walls look best of all.', courses: 6, wide: [44, 76], round: 20, tone: '#7d7f86' },
  ],
  days: [
    { date: '2027-04-10', name: 'First stones', place: 'Cold Rigg', price: 95, left: 4, text: 'You strip a fallen gap, sort the stone and lay the footings again.' },
    { date: '2027-05-22', name: 'A gap in a weekend', place: 'Tarn End', price: 170, left: 2, text: 'Two days, four people, three metres. You go home when the cope is on.' },
    { date: '2027-06-19', name: 'Corners and ends', place: 'Mill Garden', price: 180, left: 7, text: 'For people who have built a little. How a wall stops without falling over.' },
    { date: '2027-09-11', name: 'Steps through a wall', place: 'Otter Farm', price: 180, left: 5, text: 'Stiles, sheep creeps and a seat out of the wind.' },
  ],
  people: [
    { name: 'Morwenna Pike', role: 'builds', text: 'Has never thrown a stone away. “It has a place. You have not found it yet.”' },
    { name: 'Dougal Pike', role: 'builds, drives the digger', text: 'Her brother. Finds the line of an old wall under a metre of brambles.' },
    { name: 'Hana Birk', role: 'teaches', text: 'Used to teach maths. Will explain the angle of the faces with a pint glass.' },
  ],
  phone: '+00 000 000 031',
  email: 'wall@example.com',
  address: ['Rockline Walls', 'The Old Fold, Cold Rigg', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
