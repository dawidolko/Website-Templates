/*
 * The one file to edit first: name, texts, the opening day, the lanes of the week and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (water -> --water).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'lido',
    name: 'Open-air lido',
    light: { bg: '#ffdf57', surface: '#fff6cf', ink: '#07305a', muted: '#3c4d5c', line: '#d8b521', brand: '#07305a', 'on-brand': '#ffffff', accent: '#e3341f', 'on-accent': '#ffffff', error: '#a1121c', water: '#23b2cc', tile: '#07305a', rope: '#e3341f', 'rope-2': '#ffffff', lengths: '#23b2cc', lessons: '#ffffff', quiet: '#07305a', family: '#e3341f' },
    dark: { bg: '#0a2036', surface: '#133150', ink: '#f3f8ff', muted: '#abc2d8', line: '#2d5073', brand: '#ffdf57', 'on-brand': '#07305a', accent: '#ff7b66', 'on-accent': '#0a2036', error: '#ffb3ab', water: '#158ca6', tile: '#e9fbff', rope: '#ff5c45', 'rope-2': '#ffdf57', lengths: '#23b2cc', lessons: '#f3f8ff', quiet: '#54749a', family: '#ff7b66' },
  },
  {
    id: 'hall',
    name: 'Tiled hall',
    light: { bg: '#e4f1e6', surface: '#ffffff', ink: '#0d3a30', muted: '#46655c', line: '#b3d1bb', brand: '#0d3a30', 'on-brand': '#ffffff', accent: '#b4325f', 'on-accent': '#ffffff', error: '#a1121c', water: '#58b79a', tile: '#0b3a35', rope: '#d64576', 'rope-2': '#ffffff', lengths: '#58b79a', lessons: '#ffffff', quiet: '#0d3a30', family: '#f0a3bd' },
    dark: { bg: '#0c2621', surface: '#163b33', ink: '#eafaf1', muted: '#a5c9bb', line: '#2c5a4e', brand: '#a8ecd0', 'on-brand': '#0c2621', accent: '#ff9dbd', 'on-accent': '#0c2621', error: '#ffb3ab', water: '#227a64', tile: '#e2fff3', rope: '#ff7ba6', 'rope-2': '#e2fff3', lengths: '#58b79a', lessons: '#eafaf1', quiet: '#4b7d70', family: '#ff9dbd' },
  },
  {
    id: 'evening',
    name: 'Evening swim',
    light: { bg: '#ffcfd2', surface: '#fff0f0', ink: '#1c1f5c', muted: '#514f7d', line: '#e8a3ab', brand: '#1c1f5c', 'on-brand': '#ffffff', accent: '#b3173f', 'on-accent': '#ffffff', error: '#97102a', water: '#4f6fe0', tile: '#ffffff', rope: '#ffd24a', 'rope-2': '#ffffff', lengths: '#8fa4f2', lessons: '#ffffff', quiet: '#1c1f5c', family: '#ffd24a' },
    dark: { bg: '#15153a', surface: '#232358', ink: '#fff1f1', muted: '#c1bee3', line: '#45438a', brand: '#ffcfd2', 'on-brand': '#1c1f5c', accent: '#ffd24a', 'on-accent': '#15153a', error: '#ffb3ab', water: '#3550bd', tile: '#ffe3e4', rope: '#ffd24a', 'rope-2': '#ff9aa6', lengths: '#8fa4f2', lessons: '#fff1f1', quiet: '#5f5fae', family: '#ffd24a' },
  },
];

export type Use = 'lengths' | 'lessons' | 'quiet' | 'family';
/* Which lanes are used for what: [from hour, to hour, first lane, last lane, use]. */
export type Slot = [number, number, number, number, Use];

const weekday = (evening: Slot[]): Slot[] => [[7, 10, 1, 6, 'lengths'], [10, 12, 1, 2, 'lengths'], [10, 12, 3, 6, 'quiet'], [12, 15, 1, 4, 'lengths'], [12, 15, 5, 6, 'quiet'], [15, 18, 1, 2, 'lengths'], [15, 18, 3, 6, 'lessons'], ...evening];
const calm: Slot[] = [[18, 22, 1, 4, 'lengths'], [18, 20, 5, 6, 'lessons'], [20, 22, 5, 6, 'quiet']];
const busy: Slot[] = [[18, 20, 1, 3, 'lengths'], [18, 20, 4, 6, 'family'], [20, 22, 1, 6, 'lengths']];

export const site = {
  name: 'Tile Street Baths',
  title: 'Tile Street Baths: coming soon page template',
  description: 'A free coming soon template for a public pool: a countdown laid in tiles, one lane for each unit, a lane plan for the week and a section that shows where you can stand.',
  lang: 'en',
  key: 'tile-street-look',
  palette: 'lido',
  palettes,
  swatch: ['bg', 'water', 'rope'],
  /* The next time this day comes round. Write a year as well to fix the date. */
  opening: { month: 6, day: 1, hour: 7, year: undefined as number | undefined },
  nav: [
    { href: '/index.html#lanes', label: 'Lanes' },
    { href: '/index.html#depth', label: 'Depth' },
    { href: '/index.html#letter', label: 'News' },
  ],
  hero: { title: 'The water goes in on 1 June', text: 'Forty-one years after the last swim, the pool on Tile Street is getting new pipes, old tiles and a door that opens at seven.' },
  uses: [
    { id: 'lengths', name: 'Swim lengths', short: 'Lengths' },
    { id: 'lessons', name: 'Learn to swim', short: 'Lessons' },
    { id: 'quiet', name: 'Float in peace', short: 'Quiet water' },
    { id: 'family', name: 'Bring children', short: 'Families' },
  ] as { id: Use; name: string; short: string }[],
  hours: [7, 22],
  week: [
    { day: 'Monday', slots: weekday(calm) },
    { day: 'Tuesday', slots: weekday(busy) },
    { day: 'Wednesday', slots: weekday(calm) },
    { day: 'Thursday', slots: weekday(busy) },
    { day: 'Friday', slots: weekday([[18, 22, 1, 6, 'family']]) },
    { day: 'Saturday', slots: [[8, 10, 1, 6, 'lengths'], [10, 13, 1, 2, 'lengths'], [10, 13, 3, 6, 'lessons'], [13, 18, 1, 6, 'family'], [18, 21, 1, 3, 'lengths'], [18, 21, 4, 6, 'quiet']] },
    { day: 'Sunday', slots: [[8, 11, 1, 3, 'lengths'], [8, 11, 4, 6, 'quiet'], [11, 17, 1, 6, 'family'], [17, 20, 1, 6, 'quiet']] },
  ] as { day: string; slots: Slot[] }[],
  /* The floor of the long pool: [metres from the shallow end, depth in metres]. */
  floor: [[0, 0.9], [9, 1.3], [16, 1.8], [19, 3.4], [25, 3.4]] as [number, number][],
  water: [
    { name: 'The long pool', warm: '27°', text: 'Twenty-five metres, six lanes, a lift chair at the shallow end.' },
    { name: 'The small pool', warm: '32°', text: 'Knee-deep to chest-deep, steps all the way along one side.' },
    { name: 'The cold tub', warm: '12°', text: 'Room for four. Nobody stays long.' },
  ],
  address: ['Tile Street 8', '00-000 Sample Town'],
  email: 'water@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
