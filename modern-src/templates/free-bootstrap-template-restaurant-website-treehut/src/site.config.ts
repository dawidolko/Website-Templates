/*
 * The one file to edit first: names, texts, the menu of each season, the nests and the colours.
 * A palette is a season. The start page and the menu show the dishes of the season that is chosen.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'summer',
    name: 'Summer',
    light: { bg: '#f1fadf', surface: '#ffffff', ink: '#17320f', muted: '#4a6340', line: '#c5dba9', brand: '#2f6b1c', 'on-brand': '#ffffff', accent: '#ffcf33', 'on-accent': '#2c2200', sky: '#bfe8f5', leaf1: '#a5d65f', leaf2: '#74b83a', leaf3: '#469327', leaf4: '#2f6b1c', bark: '#7a4a2a', bark2: '#5d361d', wood: '#d99a55', wood2: '#b97836', light: '#fff0a8', error: '#a3121f' },
    dark: { bg: '#0f2114', surface: '#1a3320', ink: '#effbe6', muted: '#b0cba4', line: '#38573a', brand: '#a9e070', 'on-brand': '#0f2408', accent: '#ffd95c', 'on-accent': '#2c2200', sky: '#122b45', leaf1: '#3f7a3a', leaf2: '#2d6230', leaf3: '#204b27', leaf4: '#16381e', bark: '#4b2f20', bark2: '#352014', wood: '#8a5a33', wood2: '#6d4424', light: '#ffd766', error: '#ffb4ae' },
  },
  {
    id: 'autumn',
    name: 'Autumn',
    light: { bg: '#fdf3e4', surface: '#ffffff', ink: '#40180d', muted: '#75493a', line: '#eccdb0', brand: '#a5330f', 'on-brand': '#ffffff', accent: '#ffb31f', 'on-accent': '#2e1a00', sky: '#d5e3ef', leaf1: '#ffc545', leaf2: '#f5902a', leaf3: '#dc5a1e', leaf4: '#a5330f', bark: '#6c4430', bark2: '#4d2e20', wood: '#d39a63', wood2: '#ad7240', light: '#fff0b0', error: '#9c0f2b' },
    dark: { bg: '#2a110d', surface: '#401d16', ink: '#fff2e8', muted: '#e0b8a4', line: '#6b3a2c', brand: '#ffad6b', 'on-brand': '#331203', accent: '#ffc64d', 'on-accent': '#2e1a00', sky: '#2b2145', leaf1: '#b3611f', leaf2: '#97441b', leaf3: '#74301a', leaf4: '#532015', bark: '#472a20', bark2: '#321c14', wood: '#86563a', wood2: '#694028', light: '#ffd766', error: '#ffb4c0' },
  },
  {
    id: 'winter',
    name: 'Winter',
    light: { bg: '#eef5fa', surface: '#ffffff', ink: '#13293d', muted: '#466075', line: '#c3d6e3', brand: '#1c5474', 'on-brand': '#ffffff', accent: '#ff8f7a', 'on-accent': '#3a0c04', sky: '#c5dcec', leaf1: '#ffffff', leaf2: '#dceaf3', leaf3: '#a9c7d9', leaf4: '#5d8ba6', bark: '#6d5a52', bark2: '#4f403a', wood: '#c08e6a', wood2: '#9b6c4b', light: '#ffe9a3', error: '#a3121f' },
    dark: { bg: '#0d1d2c', surface: '#172e43', ink: '#edf6fc', muted: '#abc4d6', line: '#32506a', brand: '#9fd6f2', 'on-brand': '#04202f', accent: '#ffa796', 'on-accent': '#3a0c04', sky: '#0b1830', leaf1: '#7fa3ba', leaf2: '#567d96', leaf3: '#365a73', leaf4: '#1f3f57', bark: '#453833', bark2: '#312723', wood: '#7f5b44', wood2: '#624332', light: '#ffd766', error: '#ffb4ae' },
  },
];

export const seasons = [
  {
    id: 'summer',
    say: 'Light plates, long evenings. The leaves do the shade.',
    dishes: [
      { name: 'Peas in their pods', text: 'With mint, lemon and a bowl for the empties', price: 7, plants: true },
      { name: 'Corn from the coals', text: 'Smoked butter, chives', price: 8, plants: true },
      { name: 'Lake fish in leaves', text: 'Baked in vine leaves, opened at the table', price: 19, plants: false },
      { name: 'Flat bread with everything green', text: 'Courgette, basil, soft cheese', price: 14, plants: true },
      { name: 'Berries and cream', text: 'Whatever ripened since Monday', price: 7, plants: true },
    ],
  },
  {
    id: 'autumn',
    say: 'Mushrooms, smoke, the good blankets.',
    dishes: [
      { name: 'Mushroom broth', text: 'Poured from the kettle', price: 8, plants: true },
      { name: 'Pumpkin off the fire', text: 'Hazelnuts, sage, a spoon to scrape with', price: 13, plants: true },
      { name: 'Slow pork shoulder', text: 'Cider, apples, mustard', price: 18, plants: false },
      { name: 'Barley with wild herbs', text: 'Stirred for longer than you would think', price: 14, plants: true },
      { name: 'Plum dumplings', text: 'Butter, crumbs, cinnamon', price: 8, plants: true },
    ],
  },
  {
    id: 'winter',
    say: 'Everything hot, everything in bowls. The stove stays lit.',
    dishes: [
      { name: 'Beetroot soup', text: 'With small dumplings that hold a secret', price: 8, plants: true },
      { name: 'Cheese over embers', text: 'Scraped onto potatoes until you say stop', price: 16, plants: true },
      { name: 'Venison stew', text: 'Juniper, red wine, root vegetables', price: 20, plants: false },
      { name: 'Cabbage rolls', text: 'Buckwheat and dried mushrooms', price: 14, plants: true },
      { name: 'Baked apple', text: 'Honey, walnuts, cold custard', price: 7, plants: true },
    ],
  },
];

/* x and y place the nest on the drawn tree in Nests.astro. */
export const nests = [
  { id: 'owl', name: 'Owl', height: 14, seats: 2, text: 'The highest. One table, two chairs, all the stars.', x: 270, y: 92 },
  { id: 'squirrel', name: 'Squirrel', height: 11, seats: 4, text: 'Round, with a roof. Good in the rain.', x: 420, y: 178 },
  { id: 'jay', name: 'Jay', height: 9, seats: 6, text: 'Next to the kitchen. You smell everything first.', x: 128, y: 236 },
  { id: 'fox', name: 'Fox', height: 3, seats: 8, text: 'Low and long, with a slide for the way down.', x: 402, y: 372 },
  { id: 'badger', name: 'Badger', height: 0, seats: 10, text: 'On the ground between the roots. No stairs at all.', x: 150, y: 452 },
];

export const site = {
  name: 'Treehut',
  title: 'Treehut: a restaurant in the crown of an oak',
  description: 'Climb down the page from the crown to the roots, read the menu of the season and choose a nest for supper.',
  lang: 'en',
  key: 'treehut-look',
  palette: 'summer',
  palettes,
  swatch: ['leaf1', 'leaf3', 'bark'],
  currency: '€',
  nav: [
    { href: '/menu.html', label: 'Menu' },
    { href: '/nests.html', label: 'Nests' },
    { href: '/index.html#ground', label: 'Getting up' },
  ],
  meals: [
    { name: 'Breakfast', time: '8:00 to 11:00', text: 'Eggs, jam, birdsong. It is loudest before nine.' },
    { name: 'Lunch', time: '12:00 to 16:00', text: 'Three dishes come up in a basket on a rope.' },
    { name: 'Supper', time: '18:00 to 22:00', text: 'The season on one long board, lanterns on.' },
    { name: 'The whole tree', time: 'by arrangement', text: 'Thirty people, five nests, one party.' },
  ],
  address: ['Under the Oak 1', '00-000 Sample Forest'],
  email: 'nest@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
