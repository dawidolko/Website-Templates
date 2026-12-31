/*
 * The one file to edit first: names, texts, oils, treatments, rooms and colours.
 * An oil says how it smells and nothing about what it might do for anybody.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'lilac',
    name: 'Lilac and plum',
    light: { bg: '#e6dcf5', surface: '#f8f4fe', ink: '#2a1040', muted: '#574069', line: '#b7a1d4', brand: '#7a1f6b', 'on-brand': '#ffffff', accent: '#ff8364', 'on-accent': '#2a1040', error: '#a3123f', blend: 'multiply', ring: '.78' },
    dark: { bg: '#1e0b30', surface: '#321a49', ink: '#f6edff', muted: '#cbb3e2', line: '#5d4179', brand: '#f3a5e4', 'on-brand': '#3b0634', accent: '#ff9a80', 'on-accent': '#3d0f03', error: '#ffb1c4', blend: 'screen', ring: '.72' },
  },
  {
    id: 'pool',
    name: 'Pool and coral',
    light: { bg: '#c3e9e6', surface: '#ecfaf8', ink: '#06303a', muted: '#2d5660', line: '#83bdba', brand: '#08505c', 'on-brand': '#ffffff', accent: '#ff6f73', 'on-accent': '#2c0508', error: '#a01235', blend: 'multiply', ring: '.78' },
    dark: { bg: '#04252c', surface: '#0d3a43', ink: '#e8fbf9', muted: '#a5cfd0', line: '#2f6670', brand: '#8ee9de', 'on-brand': '#04302c', accent: '#ff8d8f', 'on-accent': '#3a0508', error: '#ffb3bd', blend: 'screen', ring: '.72' },
  },
  {
    id: 'petal',
    name: 'Petal and moss',
    light: { bg: '#ffd3d8', surface: '#fff1f2', ink: '#3d0a20', muted: '#6d3048', line: '#e29aa8', brand: '#14573c', 'on-brand': '#ffffff', accent: '#14573c', 'on-accent': '#ffffff', error: '#9c0d30', blend: 'multiply', ring: '.78' },
    dark: { bg: '#33071a', surface: '#4c1530', ink: '#ffeaee', muted: '#e6b0c0', line: '#803a56', brand: '#9fe3b9', 'on-brand': '#06301c', accent: '#9fe3b9', 'on-accent': '#06301c', error: '#ffc0ca', blend: 'screen', ring: '.72' },
  },
];

/* The three notes of a blend. A light note has many thin rings, a heavy one has few and wide ones. */
export const notes = [
  { id: 'top', title: 'The first ten minutes', rings: 11, wide: 7 },
  { id: 'heart', title: 'The hour itself', rings: 7, wide: 17 },
  { id: 'base', title: 'On your scarf tomorrow', rings: 4, wide: 38 },
];

export const oils = [
  { id: 'bergamot', note: 'top', name: 'Bergamot', color: '#7fb51e', word: 'Green', text: 'Peel under a thumbnail' },
  { id: 'grapefruit', note: 'top', name: 'Grapefruit', color: '#ff6d57', word: 'Pink', text: 'Breakfast by an open window' },
  { id: 'mint', note: 'top', name: 'Mint', color: '#14b394', word: 'Cold', text: 'A glass that has just been rinsed' },
  { id: 'juniper', note: 'top', name: 'Juniper', color: '#3f73e0', word: 'Blue', text: 'A hill in the wind' },
  { id: 'rose', note: 'heart', name: 'Rose', color: '#e23a78', word: 'rose', text: 'Not the shop kind, the garden kind' },
  { id: 'lavender', note: 'heart', name: 'Lavender', color: '#8763e6', word: 'lavender', text: 'A drawer of clean sheets' },
  { id: 'blossom', note: 'heart', name: 'Orange blossom', color: '#ff9d2e', word: 'blossom', text: 'A street in April, after dark' },
  { id: 'clary', note: 'heart', name: 'Clary sage', color: '#4b9a86', word: 'sage', text: 'Warm hay with some tea in it' },
  { id: 'cedar', note: 'base', name: 'Cedar', color: '#b9502d', word: 'Pencil', text: 'A pencil case, first day of school' },
  { id: 'vetiver', note: 'base', name: 'Vetiver', color: '#6b8a2a', word: 'Meadow', text: 'Roots, soil, a little smoke' },
  { id: 'vanilla', note: 'base', name: 'Vanilla', color: '#e3a92f', word: 'Sunday', text: 'Somebody is baking next door' },
  { id: 'patchouli', note: 'base', name: 'Patchouli', color: '#8a2c78', word: 'Velvet', text: 'Theatre curtain, second row' },
];

export const start = ['grapefruit', 'lavender', 'patchouli'];

/* part: which part of the body. who: 1 for one person, 2 when two people can share a room. */
export const parts = [
  { id: 'all', name: 'Everything' },
  { id: 'back', name: 'Back' },
  { id: 'face', name: 'Face and head' },
  { id: 'ends', name: 'Hands and feet' },
  { id: 'water', name: 'Water' },
];
export const treatments = [
  { id: 'long', part: 'back', name: 'Long strokes', text: 'Slow, warm oil, from the neck to the heels.', minutes: 40, price: 58, two: true },
  { id: 'knots', part: 'back', name: 'Between the shoulders', text: 'Thumbs, a lot of patience. Say when it is too much.', minutes: 25, price: 39, two: true },
  { id: 'stones', part: 'back', name: 'Warm stones', text: 'Six flat stones that have been in the bath longer than you.', minutes: 30, price: 48, two: false },
  { id: 'cloth', part: 'face', name: 'Hot cloth', text: 'A towel, steam and your oil. You will hear yourself breathe out.', minutes: 10, price: 14, two: true },
  { id: 'face', part: 'face', name: 'The quiet face', text: 'Cleansing, cream and fingertips. No mirrors, no advice.', minutes: 35, price: 49, two: false },
  { id: 'head', part: 'face', name: 'Head and ears', text: 'Ten fingers. Do not plan your hair for the evening.', minutes: 15, price: 22, two: true },
  { id: 'feet', part: 'ends', name: 'Feet, at last', text: 'A bowl of warm water, salt, then a massage.', minutes: 25, price: 34, two: true },
  { id: 'hands', part: 'ends', name: 'Hands that type', text: 'From the elbow down, one finger at a time.', minutes: 15, price: 21, two: true },
  { id: 'nails', part: 'ends', name: 'Nails, short and neat', text: 'File, oil, polish if you like. Nine colours, none with glitter.', minutes: 30, price: 28, two: false },
  { id: 'bath', part: 'water', name: 'A deep bath', text: 'Your oil in a tub you can lie down in. The door locks from inside.', minutes: 30, price: 36, two: true },
  { id: 'steam', part: 'water', name: 'Steam', text: 'A small tiled room with a bench. Come out whenever you want.', minutes: 15, price: 16, two: true },
];
export const begin = ['cloth', 'long'];

export const rooms = [
  { id: 'orchid', name: 'Orchid', alt: 'A white orchid with dark red patches and three closed buds', people: 'For one', text: 'The smallest room, with the thickest door. One table, one lamp, a hook for everything you came in with.' },
  { id: 'violet', name: 'Violet', alt: 'A purple orchid with a fine net pattern on its petals', people: 'For two', text: 'Two tables an arm apart. Friends book it, and mothers with daughters, and couples who do not have to talk.' },
  { id: 'hydrangea', name: 'Hydrangea', alt: 'A blue hydrangea in full bloom', people: 'Bath, for one or two', text: 'The tub stands under the window. The glass is frosted, the light comes in all the same.' },
  { id: 'stone', name: 'Stonecrop', alt: 'A pink and grey stonecrop in the shape of a rose', people: 'Steam, up to four', text: 'Tiled from floor to ceiling, with a bench that is never cold and a bucket that always is.' },
];

export const site = {
  name: 'Aroma',
  title: 'Aroma: a small spa where you choose the smell first',
  description: 'Blend three oils on the water, put your own hour together from eleven treatments and ask for a time.',
  lang: 'en',
  key: 'aroma-look',
  palette: 'lilac',
  palettes,
  swatch: ['bg', 'brand', 'accent'],
  currency: '€',
  nav: [
    { href: '/treatments.html', label: 'Treatments' },
    { href: '/rooms.html', label: 'Rooms' },
    { href: '/book.html', label: 'Book' },
  ],
  hours: [
    ['Tuesday to Friday', '10:00 to 20:00'],
    ['Saturday', '9:00 to 18:00'],
    ['Sunday and Monday', 'closed, airing'],
  ],
  address: ['7 Sample Passage, second yard', '00-000 Sample Town'],
  email: 'hello@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
