/*
 * The one file to edit first: names, texts, work, prices and colours. room, room-new and floor are the colours of the drawn rooms.
 * The things in the rooms are in src/lib/things.ts.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'air',
    name: 'Air',
    light: { bg: '#e8eef6', surface: '#ffffff', ink: '#1d2f4a', muted: '#50617a', line: '#1d2f4a', brand: '#1d2f4a', 'on-brand': '#ffffff', accent: '#e2583e', 'on-accent': '#1a0500', error: '#b3122e', room: '#f0d9a0', 'room-new': '#d3dfee', floor: '#b98d62' },
    dark: { bg: '#111c2d', surface: '#1e2d45', ink: '#e8eff9', muted: '#a8b8cf', line: '#e8eff9', brand: '#e8eff9', 'on-brand': '#111c2d', accent: '#ff8a70', 'on-accent': '#2e0800', error: '#ffb0b8', room: '#8f7a4c', 'room-new': '#33475f', floor: '#5f4732' },
  },
  {
    id: 'pistachio',
    name: 'Pistachio',
    light: { bg: '#e3efd9', surface: '#fbfff7', ink: '#22331b', muted: '#52644a', line: '#22331b', brand: '#22331b', 'on-brand': '#ffffff', accent: '#e9803a', 'on-accent': '#2b1100', error: '#b3122e', room: '#efc9b4', 'room-new': '#cfe0c2', floor: '#a98a63' },
    dark: { bg: '#141f10', surface: '#24331e', ink: '#eaf6e2', muted: '#adc2a2', line: '#eaf6e2', brand: '#eaf6e2', 'on-brand': '#141f10', accent: '#ffa56b', 'on-accent': '#2b1100', error: '#ffb0b8', room: '#8a6355', 'room-new': '#3e5434', floor: '#59452f' },
  },
  {
    id: 'peach',
    name: 'Peach',
    light: { bg: '#ffe2d6', surface: '#fffaf8', ink: '#43161f', muted: '#7a4a4f', line: '#43161f', brand: '#43161f', 'on-brand': '#ffffff', accent: '#1d7f79', 'on-accent': '#ffffff', error: '#a80f2c', room: '#c9d6a0', 'room-new': '#fbcdbb', floor: '#a47a5b' },
    dark: { bg: '#280c12', surface: '#431a22', ink: '#ffeae4', muted: '#dcaaa8', line: '#ffeae4', brand: '#ffeae4', 'on-brand': '#280c12', accent: '#6fd3cb', 'on-accent': '#032925', error: '#ffb3bd', room: '#6e7748', 'room-new': '#6e3f3b', floor: '#553726' },
  },
];

export const work = [
  { id: 'living', name: 'The living room', place: 'Second floor, two adults, one cat', before: 18, after: 5, days: 4, text: 'They asked for a larger flat. We moved a bookshelf and gave them eleven square metres they already paid for.', new: 'One lamp, bought second hand' },
  { id: 'bedroom', name: 'The bedroom', place: 'Under the roof, one person, forty cushions', before: 61, after: 9, days: 3, text: 'A bed, a light, a plant. The wardrobe became a wall. It closes.', new: 'Cupboard doors, a blanket' },
  { id: 'hall', name: 'The hall', place: 'Ground floor, family of five', before: 74, after: 12, days: 2, text: 'Five people, five hooks, five pairs of shoes. The bicycle has a shed now and seems happy.', new: 'A bench, a mirror' },
];

export const ways = [
  { id: 'hour', name: 'An afternoon', price: 240, unit: 'four hours, one room', text: 'You hold a thing up. We say yes, no or ask why. By evening there is a floor again.' },
  { id: 'room', name: 'A room', price: 1350, unit: 'about four days', text: 'We empty it, look at it empty for one day, and bring back what the room asks for. Paint is included.' },
  { id: 'home', name: 'A home', price: 980, unit: 'a room, from three rooms', text: 'Room after room, with a week of rest between. Most people stop us before the last one.' },
];
export const leaves = [
  ['Sold', 'The money is yours. We keep nothing of it.'],
  ['Given', 'To people we know by name. You get a postcard, if you like.'],
  ['Kept for you', 'Thirty days in our shed. If you miss it, we drive it back.'],
  ['Thrown away', 'The rest, sorted. It is less than you fear.'],
];

export const site = {
  name: 'Ideal Interior',
  title: 'Ideal Interior: we take things away',
  description: 'An interior studio that begins by carrying things out. Empty the drawn room yourself, see before and after, and find out where your things go.',
  lang: 'en',
  key: 'ideal-interior-look',
  palette: 'air',
  palettes,
  swatch: ['bg', 'room-new', 'accent'],
  currency: '€',
  nav: [
    { href: '/work.html', label: 'Before, after' },
    { href: '/prices.html', label: 'Prices' },
    { href: '/contact.html', label: 'Contact' },
  ],
  address: ['5 Sample Yard, the empty shop', '00-000 Sample Town'],
  email: 'less@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
export const money = (value: number) => site.currency + value.toLocaleString('en').replaceAll(',', ' ');
