/*
 * The one file to edit first: name, texts, the bag and colours. The walks are Markdown files in
 * src/content/walks. A palette has a light and a dark set; every name in it becomes a CSS variable.
 * The line is green in every palette, that is the idea of the blog.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'paper',
    name: 'White paper',
    light: { bg: '#ffffff', surface: '#eef6f0', ink: '#14211a', muted: '#4f6057', line: '#cbdad0', brand: '#087a43', 'on-brand': '#ffffff', green: '#0a9c55', error: '#a8123a' },
    dark: { bg: '#101a15', surface: '#1a2921', ink: '#edf4ef', muted: '#a8bbb0', line: '#30463a', brand: '#74e2a5', 'on-brand': '#0b2617', green: '#35d784', error: '#ffb3c0' },
  },
  {
    id: 'mist',
    name: 'Morning mist',
    light: { bg: '#dfe7ec', surface: '#f3f7f9', ink: '#15222b', muted: '#465965', line: '#b5c4cd', brand: '#066b3c', 'on-brand': '#ffffff', green: '#08874a', error: '#a8123a' },
    dark: { bg: '#1c2830', surface: '#28373f', ink: '#ebf2f5', muted: '#afc0ca', line: '#41545f', brand: '#86e8b2', 'on-brand': '#0b2617', green: '#4be093', error: '#ffb3c0' },
  },
  {
    id: 'heath',
    name: 'Heath in August',
    light: { bg: '#f1dfea', surface: '#fbf3f8', ink: '#33152a', muted: '#684a5e', line: '#d8b9cc', brand: '#0a6b41', 'on-brand': '#ffffff', green: '#0b8a50', error: '#a8123a' },
    dark: { bg: '#2c1626', surface: '#3d2236', ink: '#faebf4', muted: '#d2b2c6', line: '#5e3a53', brand: '#84e6b0', 'on-brand': '#0b2617', green: '#4be093', error: '#ffd0d6' },
  },
];

export const site = {
  name: 'Thin Green Line',
  title: 'Thin Green Line: walking blog template',
  description: 'A free blog template for walks: every walk is a piece of one green line, with photos under it, a line that follows the reading and an archive with filters.',
  lang: 'en',
  key: 'thin-green-line-look',
  palette: 'paper',
  palettes,
  swatch: ['bg', 'green', 'ink'],
  nav: [
    { href: '/index.html', label: 'The line' },
    { href: '/walks.html', label: 'All walks' },
    { href: '/about.html', label: 'About and bag' },
  ],
  hero: { title: 'All my walks are one line', text: 'I go out once every few weeks, by train if there is one, and draw how high and how far. Then I join the ends.' },
  bag: [
    { name: 'Water, one litre', grams: 1050, always: true },
    { name: 'Bread, cheese, an apple', grams: 420, always: true },
    { name: 'Paper map', grams: 90, always: true },
    { name: 'Plasters and a safety pin', grams: 40, always: true },
    { name: 'Rain jacket', grams: 310, always: true },
    { name: 'Second litre of water', grams: 1050, always: false },
    { name: 'Flask of tea', grams: 740, always: false },
    { name: 'Wool jumper', grams: 480, always: false },
    { name: 'Dry socks', grams: 80, always: false },
    { name: 'Head torch', grams: 95, always: false },
    { name: 'Binoculars', grams: 560, always: false },
    { name: 'The good book you will not read', grams: 330, always: false },
  ],
  email: 'walks@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
