/*
 * The one file to edit first: names, texts, dishes, prices, hours and colours of the bistro.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    light: { bg: '#ffffff', surface: '#fdeceb', ink: '#2b0c10', muted: '#6d4448', line: '#e6c3c3', brand: '#b0111f', 'on-brand': '#ffffff', accent: '#1d5f3b', 'on-accent': '#ffffff', check: '#dd2a37', cloth: '#ffffff', error: '#a30d1a' },
    dark: { bg: '#22090d', surface: '#361318', ink: '#fff1ef', muted: '#deb5b4', line: '#653038', brand: '#ff938d', 'on-brand': '#2b0508', accent: '#b2db8a', 'on-accent': '#15280a', check: '#a31c2a', cloth: '#3a0d14', error: '#ffb1aa' },
  },
  {
    id: 'bottle',
    name: 'Bottle green',
    light: { bg: '#ffffff', surface: '#e8f4ec', ink: '#0a2217', muted: '#456050', line: '#bfd8c8', brand: '#0b653b', 'on-brand': '#ffffff', accent: '#b3271d', 'on-accent': '#ffffff', check: '#1f8f59', cloth: '#ffffff', error: '#a8121f' },
    dark: { bg: '#071c13', surface: '#0f2e20', ink: '#eefaf2', muted: '#a9cab7', line: '#2a5641', brand: '#83dcaa', 'on-brand': '#04190f', accent: '#ffb3a6', 'on-accent': '#32100a', check: '#17704a', cloth: '#0a2a1c', error: '#ffb3b0' },
  },
  {
    id: 'navy',
    name: 'Sailor blue',
    light: { bg: '#ffffff', surface: '#e9f0fb', ink: '#0c1a37', muted: '#48587a', line: '#c0cee6', brand: '#1b3f98', 'on-brand': '#ffffff', accent: '#b03a08', 'on-accent': '#ffffff', check: '#2f5cc4', cloth: '#ffffff', error: '#a8121f' },
    dark: { bg: '#0a1429', surface: '#142444', ink: '#eff4ff', muted: '#aebfde', line: '#304a7c', brand: '#9fc0ff', 'on-brand': '#07142e', accent: '#ffc08f', 'on-accent': '#331603', check: '#234ea9', cloth: '#0f1f3f', error: '#ffb3b0' },
  },
];

/* tags: v = vegetarian, g = without gluten, m = without milk. art names the drawing in Dish.astro. */
export const courses = [
  {
    id: 'starter',
    name: 'To begin',
    dishes: [
      { id: 'soup', art: 'soup', name: 'Onion soup', text: 'Slow onions, toast, a lid of cheese', price: 8, tags: 'v' },
      { id: 'tomato', art: 'tomato', name: 'Tomato salad', text: 'Four kinds, basil, coarse salt', price: 9, tags: 'vgm' },
      { id: 'radish', art: 'radish', name: 'Radishes and butter', text: 'Pull, dip, crunch', price: 6, tags: 'vg' },
      { id: 'leek', art: '', name: 'Leeks in vinaigrette', text: 'Served just warm, chopped egg', price: 8, tags: 'vgm' },
      { id: 'pate', art: '', name: 'Country pâté', text: 'With gherkins and rye bread', price: 9, tags: 'm' },
    ],
  },
  {
    id: 'main',
    name: 'To stay for',
    dishes: [
      { id: 'steak', art: 'steak', name: 'Steak and chips', text: 'Rump, chips fried twice, green sauce', price: 21, tags: 'gm' },
      { id: 'fish', art: 'fish', name: 'Trout with lemon', text: 'Whole, from the pan, brown butter', price: 19, tags: 'g' },
      { id: 'wheel', art: 'wheel', name: 'Vegetable wheel', text: 'Courgette, aubergine, tomato, an hour in the oven', price: 16, tags: 'vgm' },
      { id: 'gratin', art: '', name: 'Potato gratin', text: 'Cream, thyme, the crisp corner', price: 14, tags: 'vg' },
      { id: 'chicken', art: '', name: 'Half a roast chicken', text: 'Gravy in its own small pot', price: 18, tags: 'gm' },
    ],
  },
  {
    id: 'sweet',
    name: 'To finish',
    dishes: [
      { id: 'brulee', art: 'brulee', name: 'Burnt cream', text: 'Crack it with the back of the spoon', price: 8, tags: 'vg' },
      { id: 'tart', art: 'tart', name: 'Upside-down apple tart', text: 'Warm, with cold cream', price: 8, tags: 'v' },
      { id: 'mousse', art: 'mousse', name: 'Chocolate mousse', text: 'Dark, with a pinch of salt', price: 7, tags: 'vg' },
      { id: 'cheese', art: '', name: 'Three cheeses', text: 'Soft, blue and old', price: 11, tags: 'vg' },
      { id: 'sorbet', art: '', name: 'Pear sorbet', text: 'Two scoops, nothing else', price: 6, tags: 'vgm' },
    ],
  },
  {
    id: 'glass',
    name: 'In the glass',
    dishes: [
      { id: 'red', art: '#7b1230', name: 'House red', text: 'A glass from the barrel', price: 5, tags: 'vgm' },
      { id: 'cider', art: '#e2a02c', name: 'Dry cider', text: 'Cold, in a bowl if you ask', price: 5, tags: 'vgm' },
      { id: 'water', art: '#a9d8ea', name: 'Water with lemon', text: 'From the tap, always free', price: 0, tags: 'vgm' },
    ],
  },
];

export const site = {
  name: 'Bestro',
  title: 'Bestro: a bistro with checked tablecloths',
  description: 'Lay your own dinner on the table, read the menu, plan a party for up to forty people and book a table.',
  lang: 'en',
  key: 'bestro-look',
  palette: 'tomato',
  palettes,
  swatch: ['check', 'bg', 'accent'],
  currency: '€',
  nav: [
    { href: '/menu.html', label: 'Menu' },
    { href: '/house.html', label: 'The house' },
    { href: '/parties.html', label: 'Parties' },
    { href: '/book.html', label: 'Book a table' },
  ],
  day: [
    { name: 'Breakfast', from: 8, to: 11, text: 'Eggs three ways, warm bread, jam from the cellar.' },
    { name: 'Lunch', from: 12, to: 15, text: 'One soup, one plate, one coffee. Done in forty minutes if you must.' },
    { name: 'Drinks', from: 15, to: 18, text: 'The kitchen sleeps, the bar does not. Olives come without asking.' },
    { name: 'Dinner', from: 18, to: 23, text: 'The whole menu, candles, and nobody who wants your table back.' },
  ],
  events: [
    { day: 'First Monday', name: 'Soup school', text: 'Bring an apron. We cook, then we eat it.' },
    { day: 'Every Thursday', name: 'Mussels night', text: 'One pot for two, bread until it is empty.' },
    { day: 'Last Sunday', name: 'The long table', text: 'Twenty chairs, one menu, strangers welcome.' },
  ],
  sets: [
    { id: 'small', name: 'Bread and soup', price: 16, courses: ['Two soups', 'Bread, butter, radishes', 'Coffee'] },
    { id: 'round', name: 'Three plates', price: 34, courses: ['A starter to share', 'Choice of three mains', 'Apple tart', 'Coffee'] },
    { id: 'long', name: 'The long evening', price: 52, courses: ['Two starters', 'Choice of three mains', 'Cheese', 'Dessert', 'House wine until midnight'] },
  ],
  extras: [
    { id: 'room', name: 'The back room to yourselves', price: 120, each: false },
    { id: 'cake', name: 'A cake with candles', price: 45, each: false },
    { id: 'fizz', name: 'A glass of something sparkling each', price: 6, each: true },
  ],
  hours: [['Monday', 'Closed'], ['Tuesday to Friday', '8:00 to 23:00'], ['Saturday', '9:00 to 23:30'], ['Sunday', '9:00 to 16:00']],
  address: ['3 Sample Square', '00-000 Sample Town'],
  phone: '+00 000 000 000',
  email: 'table@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
