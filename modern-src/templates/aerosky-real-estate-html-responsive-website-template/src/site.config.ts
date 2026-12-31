/*
 * The one file to edit first: names, texts, homes and colours of Aerosky.
 * A palette also holds the colours of the drawing: sky, grass and soil. walls are the four plasters a house can have.
 */
import type { House } from './lib/house';
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'noon',
    name: 'Noon',
    light: { bg: '#f7fbff', surface: '#e3f1fd', ink: '#0a2540', muted: '#45607b', line: '#0a2540', brand: '#ffd21f', 'on-brand': '#0a2540', accent: '#d8361e', 'on-accent': '#ffffff', error: '#b3122e', sky: '#8ccbfb', 'on-sky': '#0a2540', grass: '#7cc466', earth: '#a8683f' },
    dark: { bg: '#081a2c', surface: '#12304b', ink: '#e9f4ff', muted: '#a5bfd8', line: '#e9f4ff', brand: '#ffd21f', 'on-brand': '#0a2540', accent: '#ff8a70', 'on-accent': '#2e0800', error: '#ffb0b8', sky: '#164a77', 'on-sky': '#ffffff', grass: '#3f7a4a', earth: '#6d4630' },
  },
  {
    id: 'evening',
    name: 'Evening',
    light: { bg: '#fff6f8', surface: '#ffe0e6', ink: '#3b0d2e', muted: '#75465f', line: '#3b0d2e', brand: '#5b1247', 'on-brand': '#ffffff', accent: '#c02a10', 'on-accent': '#ffffff', error: '#a80f2c', sky: '#ff9f8f', 'on-sky': '#3b0d2e', grass: '#8fae5e', earth: '#8b4a4a' },
    dark: { bg: '#220719', surface: '#3d1230', ink: '#ffeaf1', muted: '#d6a5bd', line: '#ffeaf1', brand: '#ffb09c', 'on-brand': '#3b0d2e', accent: '#ffc861', 'on-accent': '#3a2400', error: '#ffb3bd', sky: '#6b1f4d', 'on-sky': '#ffffff', grass: '#566f45', earth: '#6b3a3f' },
  },
  {
    id: 'april',
    name: 'April rain',
    light: { bg: '#f5fbf8', surface: '#d9f0e6', ink: '#0b2f2a', muted: '#40645c', line: '#0b2f2a', brand: '#0b5b4d', 'on-brand': '#ffffff', accent: '#b5361a', 'on-accent': '#ffffff', error: '#b3122e', sky: '#a9dccb', 'on-sky': '#0b2f2a', grass: '#58a86b', earth: '#7f6a52' },
    dark: { bg: '#07211d', surface: '#113b34', ink: '#e4f7f0', muted: '#9cc5b8', line: '#e4f7f0', brand: '#8ff0cf', 'on-brand': '#062a22', accent: '#ffa07f', 'on-accent': '#331000', error: '#ffb0b8', sky: '#17594e', 'on-sky': '#ffffff', grass: '#2f7350', earth: '#5b4a3a' },
  },
];

export const walls = [
  { id: 'chalk', name: 'Chalk', front: '#ffffff', side: '#d5dde8' },
  { id: 'brick', name: 'Brick', front: '#d9593f', side: '#ab3d29' },
  { id: 'pine', name: 'Pine', front: '#2f6f62', side: '#1f5148' },
  { id: 'straw', name: 'Straw', front: '#ffd873', side: '#dfae3f' },
];
export const roofs = [
  { id: 'gable', name: 'Pitched', text: 'An attic for skis and boxes.' },
  { id: 'flat', name: 'Flat, with grass', text: 'Bees above, a cool room below.' },
  { id: 'saw', name: 'Sawtooth', text: 'North light all day. Painters love it.' },
] as const;
export const widths = [8, 10, 13];

/* Homes in the list: month is how far they are built; 99 means finished. */
export const homes: { id: string; name: string; street: string; deal: 'buy' | 'rent'; money: number; rooms: number; plan: 'long' | 'square' | 'tall'; month: number; text: string; house: House }[] = [
  { id: 'gull', name: 'Gull', street: '2 Upper Meadow', deal: 'buy', money: 318000, rooms: 4, plan: 'square', month: 99, text: 'Finished in autumn. The kitchen gets the morning, the terrace gets the rest.', house: { floors: 2, width: 10, roof: 'gable', wall: 'chalk' } },
  { id: 'swift', name: 'Swift', street: '4 Upper Meadow', deal: 'buy', money: 402000, rooms: 5, plan: 'tall', month: 6.4, text: 'The roof is on. You still choose the floors, the tiles and the colour of the door.', house: { floors: 3, width: 8, roof: 'gable', wall: 'brick' } },
  { id: 'wren', name: 'Wren', street: '6 Upper Meadow', deal: 'rent', money: 980, rooms: 2, plan: 'square', month: 99, text: 'One floor, no steps, and a roof where the grass is cut twice a year. By us.', house: { floors: 1, width: 8, roof: 'flat', wall: 'pine' } },
  { id: 'heron', name: 'Heron', street: '1 Tower Way', deal: 'buy', money: 436000, rooms: 4, plan: 'long', month: 3.1, text: 'The first floor has walls. In four weeks the second one has some, too.', house: { floors: 2, width: 13, roof: 'saw', wall: 'chalk' } },
  { id: 'finch', name: 'Finch', street: '3 Tower Way', deal: 'rent', money: 1450, rooms: 4, plan: 'square', month: 99, text: 'A family house to rent for as long as you like. The contract has two pages.', house: { floors: 2, width: 10, roof: 'flat', wall: 'straw' } },
  { id: 'owl', name: 'Owl', street: '5 Tower Way', deal: 'buy', money: 359000, rooms: 4, plan: 'square', month: 0.8, text: 'There is a hole. It is a very good hole. Everything can still be changed.', house: { floors: 2, width: 10, roof: 'saw', wall: 'pine' } },
];

export const steps = [
  { stage: 'ground', you: 'Say where the house stands and which way it looks.', wrong: 'Old wells, wet clay, once a bicycle. That is why there is a reserve in the price.' },
  { stage: 'slab', you: 'Nothing. Come and leave a handprint, children do.', wrong: 'Frost. Below five degrees we wait, and you hear it the same day.' },
  { stage: 'walls', you: 'Walk through with chalk and move a socket. It is free until the plaster.', wrong: 'Somebody notices the bathroom door is on the wrong side. It happens with one house in ten here, so we ask twice.' },
  { stage: 'roof', you: 'Bring a cake. The carpenters put a small tree on top.', wrong: 'Wind. A crane rests above fifty kilometres an hour.' },
  { stage: 'windows', you: 'Decide which ones open. All of them costs a little more.', wrong: 'Glass comes late. We order it when the walls are half up, not after.' },
  { stage: 'inside', you: 'Choose from samples in daylight, not from a screen.', wrong: 'Plaster dries as slowly as it likes. Two weeks are kept for that.' },
  { stage: 'garden', you: 'Take the keys. There are five.', wrong: 'The grass looks poor for a month. Then it does not.' },
];

export const asked = [
  ['When do I pay?', 'After a stage stands, never before. The bars above show how much belongs to which stage.'],
  ['What if it takes longer?', 'From the second month of delay we pay your rent.'],
  ['Can I have my own architect?', 'Yes. Ours then makes the coffee.'],
  ['How long do you answer for it?', 'Five years for everything, ten for walls and roof.'],
];

export const site = {
  name: 'Aerosky',
  title: 'Aerosky: houses you can watch grow',
  description: 'A small builder. Pull the slider and a house grows month by month: choose floors, width, roof and plaster and see the price of every stage.',
  lang: 'en',
  key: 'aerosky-look',
  palette: 'noon',
  palettes,
  swatch: ['sky', 'grass', 'brand'],
  currency: '€',
  nav: [
    { href: '/homes.html', label: 'Homes' },
    { href: '/stages.html', label: 'Seven stages' },
    { href: '/contact.html', label: 'Your plot' },
  ],
  address: ['The yellow cabin, Tower Way', '00-000 Sample Town'],
  email: 'cabin@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
