/*
 * The one file to edit first: the potter, the pots on the shelf, the glazes, the CV and the colours.
 * A pot is six numbers in centimetres: height, then the radius of foot, belly, neck and lip, and how high the belly sits.
 */
import type { Palette } from './lib/look';
import type { Glaze, Shape } from './lib/pot';

const palettes: Palette[] = [
  {
    id: 'slip',
    name: 'Blue morning',
    light: { bg: '#d6ddf6', surface: '#eef1fc', ink: '#1a2040', muted: '#444c73', line: '#a4b0de', brand: '#22387f', 'on-brand': '#ffffff', wheel: '#7c86ab', wheel2: '#5b658c', board: '#8b5e3f', board2: '#6b452c', error: '#a30f19' },
    dark: { bg: '#1c2344', surface: '#29325c', ink: '#eef1ff', muted: '#b9c2ea', line: '#4d598f', brand: '#b6c4ff', 'on-brand': '#121a42', wheel: '#6872a0', wheel2: '#465080', board: '#7a5236', board2: '#523420', error: '#ffb3b0' },
  },
  {
    id: 'straw',
    name: 'Straw yellow',
    light: { bg: '#f4e88f', surface: '#fcf7d0', ink: '#2c2708', muted: '#5a5220', line: '#cfbd4e', brand: '#2c2708', 'on-brand': '#fffbe0', wheel: '#a49a55', wheel2: '#7d7438', board: '#8b5e3f', board2: '#6b452c', error: '#a30f19' },
    dark: { bg: '#35300f', surface: '#4a441b', ink: '#fcf8dd', muted: '#d8cf98', line: '#7b7236', brand: '#f4e88f', 'on-brand': '#2c2708', wheel: '#8a8148', wheel2: '#655d2c', board: '#6d482f', board2: '#4a2f1c', error: '#ffb9a8' },
  },
  {
    id: 'sage',
    name: 'Grey sage',
    light: { bg: '#c9d6cc', surface: '#e9f0ea', ink: '#1a2a20', muted: '#43554a', line: '#97ac9c', brand: '#7b2333', 'on-brand': '#ffffff', wheel: '#7f9385', wheel2: '#5f7265', board: '#7d5238', board2: '#5c3a26', error: '#a30f19' },
    dark: { bg: '#22302a', surface: '#30433a', ink: '#edf5ef', muted: '#b4c7ba', line: '#566f60', brand: '#ffb0ba', 'on-brand': '#4a0d19', wheel: '#6c8174', wheel2: '#4a5d51', board: '#6b4630', board2: '#48301f', error: '#ffb3b0' },
  },
];

export interface Pot { id: string; name: string; use: string; state: 'for sale' | 'sold' | 'made to order'; year: number; shape: Shape; glaze: string; text: string }

export const glazes: Glaze[] = [
  { id: 'cobalt', name: 'Cobalt', base: '#2c47a8', pour: '#6d8bea', clay: '#cbb9a6' },
  { id: 'celadon', name: 'Celadon', base: '#8fc4a8', pour: '#c6e6d2', clay: '#96705a' },
  { id: 'oxblood', name: 'Oxblood', base: '#8c1a28', pour: '#cf4550', clay: '#d5c3b0' },
  { id: 'tenmoku', name: 'Tenmoku', base: '#2b2120', pour: '#8a5230', clay: '#a87d62' },
  { id: 'chalk', name: 'Chalk', base: '#f3f2ee', pour: '#cfd6e2', clay: '#8a6a58' },
];

export const site = {
  name: 'Stina Lish',
  title: 'Stina Lish: potter portfolio template',
  description: 'A potter’s portfolio with a wheel. Pull the clay into your own shape, see what it holds, and look at the pots on the shelf.',
  lang: 'en',
  key: 'lish-look',
  palette: 'slip',
  palettes,
  swatch: ['bg', 'brand', 'wheel'],
  nav: [
    { href: '/index.html', label: 'Wheel' },
    { href: '/shelf.html', label: 'Shelf' },
    { href: '/hands.html', label: 'Hands' },
    { href: '/order.html', label: 'Order' },
  ],
  dials: [
    { id: 'height', label: 'Height', min: 8, max: 58, step: 1 },
    { id: 'lip', label: 'Lip', min: 1, max: 15, step: 0.5 },
    { id: 'neck', label: 'Neck', min: 1, max: 14, step: 0.5 },
    { id: 'belly', label: 'Belly', min: 3, max: 18, step: 0.5 },
    { id: 'at', label: 'Where the belly sits', min: 20, max: 75, step: 1 },
    { id: 'foot', label: 'Foot', min: 2, max: 14, step: 0.5 },
  ],
  uses: ['Flowers', 'Table', 'House'],
  pots: [
    { id: 'evening', name: 'Evening bottle', use: 'Flowers', state: 'for sale', year: 2026, shape: { height: 34, foot: 6, belly: 9.5, neck: 2, lip: 3, at: 32 }, glaze: 'cobalt', text: 'For one branch of something that has just started to bloom.' },
    { id: 'soup', name: 'Second helping', use: 'Table', state: 'made to order', year: 2025, shape: { height: 9, foot: 4, belly: 8.5, neck: 10, lip: 11, at: 58 }, glaze: 'celadon', text: 'A bowl for people who say they are not hungry.' },
    { id: 'moon', name: 'Moon jar', use: 'House', state: 'sold', year: 2024, shape: { height: 33, foot: 7, belly: 16.5, neck: 7, lip: 7.5, at: 50 }, glaze: 'chalk', text: 'Two bowls, one on top of the other. If you look long enough you find the seam.' },
    { id: 'cup', name: 'Monday cup', use: 'Table', state: 'made to order', year: 2026, shape: { height: 11, foot: 3.5, belly: 4.5, neck: 4, lip: 4.5, at: 42 }, glaze: 'tenmoku', text: 'No handle. When you can hold it, you can drink it.' },
    { id: 'market', name: 'Saturday vase', use: 'Flowers', state: 'for sale', year: 2025, shape: { height: 29, foot: 6.5, belly: 9, neck: 6, lip: 8.5, at: 40 }, glaze: 'oxblood', text: 'As wide as a bunch from the market, with the string still on it.' },
    { id: 'salt', name: 'Salt jar', use: 'Table', state: 'for sale', year: 2024, shape: { height: 13, foot: 5, belly: 7.5, neck: 5, lip: 5.5, at: 44 }, glaze: 'chalk', text: 'Wide enough for a hand with flour on it.' },
    { id: 'rain', name: 'After the rain', use: 'House', state: 'for sale', year: 2023, shape: { height: 52, foot: 11, belly: 13, neck: 10.5, lip: 12.5, at: 62 }, glaze: 'celadon', text: 'Holds five umbrellas, and the water that comes with them.' },
    { id: 'daisy', name: 'One daisy', use: 'Flowers', state: 'made to order', year: 2026, shape: { height: 10, foot: 3, belly: 4.5, neck: 1, lip: 1.5, at: 34 }, glaze: 'oxblood', text: 'Made from what is left of the clay at the end of the day.' },
    { id: 'oil', name: 'Long pour', use: 'Table', state: 'sold', year: 2022, shape: { height: 25, foot: 5.5, belly: 7, neck: 2.5, lip: 4, at: 28 }, glaze: 'tenmoku', text: 'For water, wine or oil. The lip cuts the last drop.' },
  ] as Pot[],
  days: [
    { day: 'Monday', text: 'Throwing. Thirty of the same, and one that is not.' },
    { day: 'Wednesday', text: 'Turning the feet, once the clay is as hard as cheese.' },
    { day: 'Friday', text: 'Glazing. Three seconds in the bucket. Four is too long.' },
    { day: 'Next Thursday', text: 'The kiln has been to 1,250 degrees and is cool enough to open. Nobody talks.' },
  ],
  cv: {
    lead: 'I make pots for daily use in a former bicycle shop. The wheel stands where the pump was.',
    work: [
      { years: '2019 to today', title: 'Own workshop', text: 'Sample Town. Two kilns, one apprentice, open on Saturdays.' },
      { years: '2015 to 2019', title: 'Thrower at Ton & Sons', text: 'Forty bowls an hour. Good for the hands, less good for the head.' },
      { years: '2012 to 2015', title: 'Apprentice', text: 'With a potter who said four words a day. One of them was “again”.' },
    ],
    shown: ['Pots for One, solo show, 2025', 'Fair of the Fourteen Kilns, every September', 'Teaches beginners on Tuesday evenings, eight wheels'],
  },
  address: ['Stina Lish', 'Old Bicycle Shop, Kiln Road 2', '00-000 Sample Town'],
  email: 'stina@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
