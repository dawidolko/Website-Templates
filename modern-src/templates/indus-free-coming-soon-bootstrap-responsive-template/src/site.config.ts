/*
 * The one file to edit first: name, texts, the opening day, the ferry timetable and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (steel -> --steel).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'primer',
    name: 'Red primer',
    light: { bg: '#e4ebed', surface: '#f7fafa', ink: '#14242b', muted: '#48606a', line: '#b4c4ca', brand: '#c4281a', 'on-brand': '#ffffff', error: '#a1121c', steel: '#c4281a', water: '#a9c3cb', deep: '#8fb0ba', far: '#d3dfe3', near: '#bccdd3', bank: '#14242b', plate: '#14242b', 'on-plate': '#f7fafa' },
    dark: { bg: '#10222a', surface: '#1a313b', ink: '#eaf3f5', muted: '#a3bcc5', line: '#34525e', brand: '#ff8877', 'on-brand': '#2b0b06', error: '#ffb3ab', steel: '#f0523f', water: '#1c3f4c', deep: '#15313c', far: '#173039', near: '#1d3b46', bank: '#07141a', plate: '#c4281a', 'on-plate': '#ffffff' },
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    light: { bg: '#f0eef4', surface: '#ffffff', ink: '#1b1a33', muted: '#5a5873', line: '#cbc7d8', brand: '#2340c4', 'on-brand': '#ffffff', error: '#a1121c', steel: '#2340c4', water: '#f0b4a8', deep: '#e79b8d', far: '#e4dfea', near: '#d5cddd', bank: '#1b1a33', plate: '#2340c4', 'on-plate': '#ffffff' },
    dark: { bg: '#171633', surface: '#24234a', ink: '#f1eff9', muted: '#b7b3d3', line: '#454275', brand: '#b0beff', 'on-brand': '#14153a', error: '#ffb3ab', steel: '#7f97ff', water: '#5a3a58', deep: '#47304d', far: '#201e42', near: '#2b2952', bank: '#0c0b1f', plate: '#3c57dc', 'on-plate': '#ffffff' },
  },
  {
    id: 'verdigris',
    name: 'Green copper',
    light: { bg: '#eef3df', surface: '#fbfdf4', ink: '#1a2b20', muted: '#4f6354', line: '#c2cfae', brand: '#0b6b4b', 'on-brand': '#ffffff', error: '#a1121c', steel: '#0b7d57', water: '#e6cf52', deep: '#d6bb35', far: '#dfe8c9', near: '#cbd8b0', bank: '#1a2b20', plate: '#0b6b4b', 'on-plate': '#ffffff' },
    dark: { bg: '#13241c', surface: '#1f362b', ink: '#edf6ea', muted: '#adc6b4', line: '#3a5647', brand: '#8fe0bc', 'on-brand': '#0b2318', error: '#ffb3ab', steel: '#3dbd8c', water: '#5c5a22', deep: '#4a491b', far: '#1a3025', near: '#23402f', bank: '#0a150f', plate: '#0b7d57', 'on-plate': '#ffffff' },
  },
];

export const site = {
  name: 'Indus Street Bridge',
  title: 'Indus Street Bridge: launch page template',
  description: 'A free launch page template for something that is being built: one piece of the bridge for every day until the opening, a ferry timetable that knows the time and a name plate to order.',
  lang: 'en',
  key: 'indus-bridge-look',
  palette: 'primer',
  palettes,
  swatch: ['bg', 'steel', 'water'],
  /* One piece a day. Opening: the first Saturday at least this many days away, or a date such as '2027-05-08'. */
  pieces: 96,
  opening: { weekday: 6, wait: 38 } as string | { weekday: number; wait: number },
  nav: [
    { href: '/index.html#ferry', label: 'Ferry' },
    { href: '/index.html#deck', label: 'The deck' },
    { href: '/index.html#plate', label: 'Your piece' },
  ],
  hero: { text: 'A footbridge over the river at Indus Street. The deck is hung one piece a day, from both banks to the middle.' },
  /* What is written on some of the pieces, by number. */
  names: { 1: 'For everyone who swam it', 9: 'Class 4b', 14: 'Ada hated the ferry', 23: 'Two sisters, two banks', 31: 'To the bakery and back', 38: 'Bus 12, retired', 44: 'We met halfway', 52: 'Mind the wind', 63: 'For grandpa, who measured', 77: 'Left bank, best bank', 88: 'Right bank, better bank', 96: 'The last one' } as Record<number, string>,
  /* The ferry: first and last hour, minutes between two boats, minutes for a crossing. */
  ferry: { first: 6, last: 22, every: 20, takes: 6, west: 'Mill Quay', east: 'Rope Quay', later: 10 },
  loud: [
    { before: 30, title: 'Drilling on Mill Quay', text: '8:00 to 15:00. The dogs next door have been told.' },
    { before: 16, title: 'The river is closed for boats', text: 'One morning, for the long pieces.' },
    { before: 6, title: 'Load test at night', text: 'Forty lorries stand on the bridge and nobody sleeps.' },
  ],
  address: ['Site office, Mill Quay 2', '00-000 Sample Port'],
  email: 'bridge@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
