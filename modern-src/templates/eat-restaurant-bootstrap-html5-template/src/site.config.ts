/*
 * The one file to edit first: names, texts, the week of the van, the food and the two inks.
 * A palette is a pair of inks: pop prints the big flat shapes, print draws the photos and the text.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'pink',
    name: 'Pink and blue',
    light: { bg: '#fbfbf8', surface: '#ececf4', ink: '#14226b', muted: '#48528a', line: '#b9bfdc', brand: '#1f36b4', 'on-brand': '#ffffff', accent: '#fa459f', 'on-accent': '#14104a', pop: '#fa459f', print: '#1f36b4', error: '#a8003f' },
    dark: { bg: '#0c1242', surface: '#182061', ink: '#f2f1ff', muted: '#b9bff0', line: '#3a4599', brand: '#ff8fc7', 'on-brand': '#2a0620', accent: '#ff8fc7', 'on-accent': '#2a0620', pop: '#d42a80', print: '#8fa6ff', error: '#ffb3c8' },
  },
  {
    id: 'orange',
    name: 'Orange and teal',
    light: { bg: '#fafbfa', surface: '#e2efee', ink: '#063f42', muted: '#3d6769', line: '#afcccb', brand: '#04666b', 'on-brand': '#ffffff', accent: '#ee6a12', 'on-accent': '#2c1200', pop: '#ee6a12', print: '#04666b', error: '#a8121f' },
    dark: { bg: '#04292c', surface: '#0a3c40', ink: '#effbfa', muted: '#a6cfce', line: '#22666a', brand: '#ffad75', 'on-brand': '#2c1200', accent: '#ffad75', 'on-accent': '#2c1200', pop: '#c0500c', print: '#6fdcd9', error: '#ffb9ad' },
  },
  {
    id: 'green',
    name: 'Green and violet',
    light: { bg: '#fbfaff', surface: '#ebe6f8', ink: '#2d1468', muted: '#5b4a87', line: '#cabfe4', brand: '#5427ad', 'on-brand': '#ffffff', accent: '#17a562', 'on-accent': '#062c18', pop: '#17a562', print: '#5427ad', error: '#a8003f' },
    dark: { bg: '#1b0b42', surface: '#2a165f', ink: '#f6f1ff', muted: '#cbb9f2', line: '#54399a', brand: '#7deeb0', 'on-brand': '#062c18', accent: '#7deeb0', 'on-accent': '#062c18', pop: '#0f8450', print: '#bb9cff', error: '#ffb3c8' },
  },
];

/* place is where the van stands on the drawn street, from 0 (left) to 100 (right). */
export const week = [
  { day: 'Monday', place: 6, stop: 'Station forecourt', hours: '11:00 to 15:00', special: 'Noodle soup, because it is Monday' },
  { day: 'Tuesday', place: 24, stop: 'Library steps', hours: '11:00 to 15:00', special: 'Three tacos for the price of two' },
  { day: 'Wednesday', place: 43, stop: 'Canal bridge', hours: '12:00 to 19:00', special: 'Skewers over coal' },
  { day: 'Thursday', place: 60, stop: 'Printing works yard', hours: '11:00 to 15:00', special: 'Loaded chips, two sauces' },
  { day: 'Friday', place: 77, stop: 'Old cinema', hours: '17:00 to 23:00', special: 'The double burger comes out' },
  { day: 'Saturday', place: 92, stop: 'Flea market', hours: '9:00 to 16:00', special: 'Doughnuts until they are gone' },
];

export const kinds = [
  { id: 'street', name: 'Street classics' },
  { id: 'far', name: 'From far away' },
  { id: 'sweet', name: 'Sweet' },
];

export const food = [
  { id: 'burger', kind: 'street', name: 'The Friday burger', text: 'Beef, cheddar, fried onions, soft bun', price: 9.5, heat: 0, plants: false },
  { id: 'chicken', kind: 'street', name: 'Crisp chicken bun', text: 'Buttermilk chicken, pickles, lettuce', price: 9, heat: 1, plants: false },
  { id: 'loaded', kind: 'street', name: 'Loaded chips', text: 'Cheese sauce, spring onion, crunchy bits', price: 6.5, heat: 0, plants: true },
  { id: 'skewers', kind: 'far', name: 'Skewers over coal', text: 'Five of them, mushroom or pork', price: 8, heat: 2, plants: true },
  { id: 'tacos', kind: 'far', name: 'Three tacos', text: 'Red cabbage, lime, slow beans', price: 8.5, heat: 2, plants: true },
  { id: 'ramen', kind: 'far', name: 'Monday noodle soup', text: 'Long broth, egg, bamboo', price: 10, heat: 1, plants: false },
  { id: 'doughnuts', kind: 'sweet', name: 'Doughnuts', text: 'Two in a bag, still warm', price: 4, heat: 0, plants: true },
  { id: 'cookies', kind: 'sweet', name: 'Jam cookies', text: 'Four small ones, blackcurrant', price: 3.5, heat: 0, plants: true },
];

export const site = {
  name: 'Eat',
  title: 'Eat: street food from one van',
  description: 'See where the van stands today, put together a tray and hire the kitchen on wheels for a party.',
  lang: 'en',
  key: 'eat-look',
  palette: 'pink',
  palettes,
  swatch: ['pop', 'print'],
  currency: '€',
  nav: [
    { href: '/index.html', label: 'Today' },
    { href: '/food.html', label: 'Food' },
    { href: '/hire.html', label: 'Hire the van' },
  ],
  email: 'van@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
