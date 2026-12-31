/*
 * The one file to edit first: name, texts, drawers and the paint of the cabinet. The seeds are in lib/seeds.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (paint -> --paint).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'beet',
    name: 'Beetroot',
    light: { bg: '#f1f7e6', surface: '#ffffff', ink: '#2c0d1c', muted: '#5d4a53', line: '#c6d2b4', paint: '#8a1550', edge: '#5e0a34', plate: '#ffffff', 'on-plate': '#2c0d1c', brand: '#8a1550', 'on-brand': '#ffffff', under: '#7fb0ea', out: '#3f8f36', pick: '#f08a24', error: '#a3102a' },
    dark: { bg: '#1c1118', surface: '#2b1b25', ink: '#f8ecf2', muted: '#cdb3c1', line: '#573f4c', paint: '#75124a', edge: '#470727', plate: '#f8ecf2', 'on-plate': '#2c0d1c', brand: '#ff9cc8', 'on-brand': '#3a0520', under: '#7fb0ea', out: '#6cc45f', pick: '#ff9f45', error: '#ffb0b8' },
  },
  {
    id: 'shed',
    name: 'Blue shed',
    light: { bg: '#e9f1fb', surface: '#ffffff', ink: '#10233f', muted: '#4b5b73', line: '#bccbe0', paint: '#1f5aa6', edge: '#123a70', plate: '#ffe98a', 'on-plate': '#10233f', brand: '#1f5aa6', 'on-brand': '#ffffff', under: '#5fa9d8', out: '#3f8f36', pick: '#e2662c', error: '#a3102a' },
    dark: { bg: '#0f1a2a', surface: '#1b2a40', ink: '#eaf2ff', muted: '#aebfd8', line: '#3a4f6e', paint: '#1a4a8a', edge: '#0c2a54', plate: '#ffe98a', 'on-plate': '#10233f', brand: '#9cc7ff', 'on-brand': '#0b2344', under: '#7cc0ec', out: '#6cc45f', pick: '#ff9360', error: '#ffb0b8' },
  },
  {
    id: 'carrot',
    name: 'Carrot',
    light: { bg: '#eaf4f7', surface: '#ffffff', ink: '#13312c', muted: '#48605b', line: '#bfd3d6', paint: '#c14c0c', edge: '#8a3204', plate: '#ffffff', 'on-plate': '#13312c', brand: '#0f6154', 'on-brand': '#ffffff', under: '#7da2e0', out: '#2f8f5b', pick: '#e2611c', error: '#a3102a' },
    dark: { bg: '#0f1f1d', surface: '#1a2f2c', ink: '#e8f6f3', muted: '#a8c2bc', line: '#36524d', paint: '#a9420c', edge: '#6b2703', plate: '#e8f6f3', 'on-plate': '#13312c', brand: '#8be0cd', 'on-brand': '#06302a', under: '#8db1ee', out: '#5fc98c', pick: '#ff9450', error: '#ffb0b8' },
  },
];

export const site = {
  name: 'Seed Library',
  title: 'Seed Library: borrow seeds, bring seeds back',
  description: 'A free website template with a sidebar that is a cabinet: six drawers of seeds, sowing dates that follow the last frost in your garden, and a box for five packets.',
  lang: 'en',
  key: 'seed-library-look',
  palette: 'beet',
  palettes,
  swatch: ['paint', 'bg', 'pick'],
  /* The usual day of the last frost, month and day. Visitors set their own. */
  frost: '05-15',
  most: 5,
  drawers: [
    { id: 'beans', name: 'Beans', text: 'Large seeds, small mistakes. If you have never sown anything, open this drawer first.' },
    { id: 'roots', name: 'Roots', text: 'They go straight into the ground, because roots do not like to move house.' },
    { id: 'leaves', name: 'Leaves', text: 'Quick, thankful and happy with half a day of sun.' },
    { id: 'fruit', name: 'Fruit', text: 'They come from warm countries. Start them on the window sill and keep them in until the frost is over.' },
    { id: 'herbs', name: 'Herbs', text: 'A pot by the kitchen door is enough.' },
    { id: 'flowers', name: 'Flowers', text: 'For the bees, for the table and for the neighbour who says that you only grow cabbage.' },
  ],
  rules: [
    { title: 'Take', text: 'Up to five packets a year. No card, no fee. You write your name in the book.' },
    { title: 'Grow', text: 'Leave the best plant standing until its seeds are ripe. The best one, not the last one.' },
    { title: 'Bring back', text: 'Dry seeds in a paper bag with the name and the year. If the slugs were faster, bring the story.' },
  ],
  back: [
    { id: 'easy', title: 'Easy to bring back', text: 'They look after themselves, and the seeds grow into what you had.' },
    { id: 'care', title: 'With some care', text: 'Bees or wind mix them with others. Grow only one kind, or tell us that you had two.' },
    { id: 'long', title: 'Only in the second year', text: 'They make seeds after their first winter. Bring them if you have patience and room.' },
  ],
  address: ['Seed Library', 'In the old post office', '00-000 Sample Town'],
  email: 'drawers@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
