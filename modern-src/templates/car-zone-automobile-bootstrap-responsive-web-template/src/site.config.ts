/*
 * The one file to edit first: name, cars, prices, places and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (ground -> --ground).
 * The cars are drawn in lib/cars.ts, in centimetres.
 */
import type { Palette } from './lib/look';

const cars = { pea: '#7fc241', radish: '#e2275b', leek: '#cfe6b8', chilli: '#d92518', pumpkin: '#f58220', aubergine: '#6a2f8f', potato: '#c39a63', bean: '#1f9d63' };

const palettes: Palette[] = [
  {
    id: 'asphalt',
    name: 'Asphalt',
    light: { bg: '#eef0f0', ink: '#1d2225', muted: '#4c5559', line: '#b9c0c3', surface: '#ffffff', brand: '#1356a8', 'on-brand': '#ffffff', ground: '#50575c', paint: '#ffffff', lane: '#454b50', beam: '#ffffff00', error: '#a3200f', kerb: '#d92518', ...cars },
    dark: { bg: '#15181a', ink: '#f0f3f4', muted: '#a9b3b8', line: '#3e474c', surface: '#20262a', brand: '#8fc1ff', 'on-brand': '#05203f', ground: '#23282b', paint: '#e9eef0', lane: '#1b1f22', beam: '#fff6c8', error: '#ffb1a8', kerb: '#d92518', ...cars },
  },
  {
    id: 'blue',
    name: 'Blue zone',
    light: { bg: '#edf3fb', ink: '#0d2247', muted: '#41557a', line: '#b3c5e2', surface: '#ffffff', brand: '#0d2247', 'on-brand': '#ffffff', ground: '#1b57b0', paint: '#ffffff', lane: '#174b99', beam: '#ffffff00', error: '#a3200f', kerb: '#ffffff', ...cars },
    dark: { bg: '#0a1428', ink: '#eaf1ff', muted: '#a3b5d6', line: '#2f4470', surface: '#13213e', brand: '#a9cbff', 'on-brand': '#08204a', ground: '#122e61', paint: '#eaf1ff', lane: '#0e2550', beam: '#fff6c8', error: '#ffb1a8', kerb: '#a9cbff', ...cars },
  },
  {
    id: 'deck',
    name: 'Deck three',
    light: { bg: '#f1f3ef', ink: '#10261f', muted: '#44594f', line: '#b7c6bd', surface: '#ffffff', brand: '#a51d46', 'on-brand': '#ffffff', ground: '#0f6b58', paint: '#ffffff', lane: '#0c5c4b', beam: '#ffffff00', error: '#a3200f', kerb: '#f4a9bd', ...cars },
    dark: { bg: '#0c1713', ink: '#e8f4ee', muted: '#a2b8ad', line: '#2f473d', surface: '#15251f', brand: '#ffa3bb', 'on-brand': '#470519', ground: '#0c3b31', paint: '#e8f4ee', lane: '#093028', beam: '#fff6c8', error: '#ffb1a8', kerb: '#a51d46', ...cars },
  },
];

export const site = {
  name: 'Car Zone',
  title: 'Car Zone: car sharing website template',
  description: 'A free one-page website template for car sharing: say who comes along and what you carry, and the car park shows which of eight cars fits and what the trip costs.',
  lang: 'en',
  key: 'car-zone-look',
  palette: 'asphalt',
  palettes,
  swatch: ['ground', 'brand', 'radish'],
  nav: [
    { href: '#park', label: 'The cars' },
    { href: '#own', label: 'Or your own?' },
    { href: '#places', label: 'Places' },
    { href: '#how', label: 'How it works' },
    { href: '#join', label: 'Join' },
  ],
  /* boot in litres, fold = litres you win with every empty seat, long = longest thing in centimetres. */
  cars: [
    { id: 'bean', name: 'Bean', kind: 'cargo bike', seats: 1, boot: 220, fold: 0, long: 95, hour: 1.5, day: 9, km: 0 },
    { id: 'pea', name: 'Pea', kind: 'two seats', seats: 2, boot: 260, fold: 120, long: 110, hour: 2.4, day: 24, km: 0.24 },
    { id: 'radish', name: 'Radish', kind: 'small car', seats: 5, boot: 280, fold: 190, long: 150, hour: 3.2, day: 32, km: 0.27 },
    { id: 'chilli', name: 'Chilli', kind: 'no roof', seats: 4, boot: 180, fold: 60, long: 90, hour: 5.5, day: 58, km: 0.34 },
    { id: 'leek', name: 'Leek', kind: 'estate', seats: 5, boot: 560, fold: 280, long: 200, hour: 4.2, day: 42, km: 0.3 },
    { id: 'pumpkin', name: 'Pumpkin', kind: 'minibus', seats: 9, boot: 600, fold: 320, long: 230, hour: 6.8, day: 72, km: 0.38 },
    { id: 'potato', name: 'Potato', kind: 'pickup', seats: 5, boot: 1100, fold: 0, long: 210, hour: 5.9, day: 62, km: 0.37 },
    { id: 'aubergine', name: 'Aubergine', kind: 'van', seats: 3, boot: 8200, fold: 0, long: 330, hour: 6.4, day: 66, km: 0.39 },
  ],
  /* litres and longest side in centimetres */
  things: [
    { id: 'shopping', name: 'Shopping', litres: 120, long: 45 },
    { id: 'dog', name: 'A big dog', litres: 260, long: 90 },
    { id: 'bikes', name: 'Two bicycles', litres: 1000, long: 180 },
    { id: 'bass', name: 'A double bass', litres: 520, long: 190 },
    { id: 'boxes', name: 'Twelve boxes', litres: 780, long: 60 },
    { id: 'sofa', name: 'A sofa', litres: 1900, long: 215 },
  ],
  places: [
    { id: 'station', name: 'Station', at: [210, 250], cars: ['bean', 'pea', 'pea', 'radish', 'leek', 'pumpkin'], text: 'Behind the bicycle racks, one minute from platform 1.' },
    { id: 'market', name: 'Market', at: [470, 150], cars: ['bean', 'bean', 'radish', 'aubergine'], text: 'Under the lime trees. Not on Saturdays before two, then there is cheese.' },
    { id: 'harbour', name: 'Harbour', at: [770, 330], cars: ['potato', 'aubergine', 'leek'], text: 'Next to the crane. The van is long, so it has the corner bay.' },
    { id: 'school', name: 'School', at: [430, 390], cars: ['radish', 'radish', 'pumpkin'], text: 'In the yard, from four in the afternoon and all weekend.' },
    { id: 'hill', name: 'Hill', at: [690, 90], cars: ['chilli', 'radish', 'pea'], text: 'At the water tower. Chilli lives here, for the view.' },
  ],
  steps: [
    { title: 'Join once', text: 'We look at your licence, then your phone or a card opens every car.' },
    { title: 'Take one', text: 'For an hour or for a week. Fuel, insurance and winter tyres are in the price.' },
    { title: 'Bring it back', text: 'To the same place, so that the next person finds it. Late? Tap “longer”, if nobody waits.' },
    { title: 'Leave it as you would like it', text: 'Dog hair counts. There is a brush in the door.' },
  ],
  phone: '+00 000 000 094',
  email: 'keys@example.com',
  address: ['Car Zone', 'Deck 3, Lime Street car park', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
