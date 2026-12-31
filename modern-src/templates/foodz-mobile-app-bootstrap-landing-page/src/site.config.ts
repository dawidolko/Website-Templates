/*
 * The one file to edit first: name, texts, prices and the colours of the fridge. What is on the shelves
 * and what can be cooked from it is in lib/food.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (door -> --door).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'mint',
    name: 'Mint door',
    light: { bg: '#f7dc6b', ink: '#12322f', muted: '#40605c', line: '#a9c6c6', door: '#8fd6c0', edge: '#5fb39b', inside: '#eef8fb', shelf: '#b9dbe6', note: '#ffffff', brand: '#c92a3c', 'on-brand': '#ffffff', surface: '#ffffff', error: '#b0162b' },
    dark: { bg: '#3a3210', ink: '#e9f6f2', muted: '#a9c8c1', line: '#3d6661', door: '#1f5f52', edge: '#133f37', inside: '#142b31', shelf: '#35606c', note: '#1f3b42', brand: '#ff9aa2', 'on-brand': '#3a0710', surface: '#1a3339', error: '#ffb0b6' },
  },
  {
    id: 'tomato',
    name: 'Tomato door',
    light: { bg: '#bfe0f2', ink: '#33100f', muted: '#6f4442', line: '#dcb9b4', door: '#ff8d7c', edge: '#db5f4e', inside: '#fbf6f4', shelf: '#cfd9e2', note: '#ffffff', brand: '#14467e', 'on-brand': '#ffffff', surface: '#ffffff', error: '#a8101e' },
    dark: { bg: '#123247', ink: '#ffeeea', muted: '#dcb3ab', line: '#6b3f3a', door: '#8d2f25', edge: '#5f1c15', inside: '#2a1a1c', shelf: '#5a4a55', note: '#3a2427', brand: '#a9d3ff', 'on-brand': '#0a2340', surface: '#33201f', error: '#ffb7ae' },
  },
  {
    id: 'butter',
    name: 'Butter door',
    light: { bg: '#f3b4c4', ink: '#2b2450', muted: '#585080', line: '#c9c3dd', door: '#ffe88a', edge: '#e3bf3a', inside: '#f3f5fd', shelf: '#c4cdea', note: '#ffffff', brand: '#4636b0', 'on-brand': '#ffffff', surface: '#ffffff', error: '#ad1230' },
    dark: { bg: '#4a1f2e', ink: '#f6f0ff', muted: '#c2b9e0', line: '#524a7c', door: '#5d5214', edge: '#3d350a', inside: '#1f1c36', shelf: '#4c4a78', note: '#2d294c', brand: '#ffe06b', 'on-brand': '#2b2400', surface: '#262244', error: '#ffb3c0' },
  },
];

export const site = {
  name: 'Last Egg',
  title: 'Last Egg: food app landing page template',
  description: 'A free landing page template for a food app. The page is a fridge: take things off the shelves and the note on the door says what to cook from them.',
  lang: 'en',
  key: 'last-egg-look',
  palette: 'mint',
  palettes,
  swatch: ['door', 'inside', 'brand'],
  nav: [
    { href: '/index.html#shelves', label: 'Shelves' },
    { href: '/index.html#week', label: 'A week' },
    { href: '/index.html#price', label: 'Price' },
  ],
  start: ['egg', 'potatoes', 'spinach'],
  drawers: [
    { title: 'How it learns what you have', text: ['Take a photo of the receipt when you unpack. The app reads it on your phone and puts everything on the shelves.', 'What you cook leaves the shelves by itself. What you throw away gets one quiet question: why?'] },
    { title: 'How it counts the days', text: ['Every food has a usual life: spinach three days, hard cheese a few weeks. You can move any date with a finger.', 'A date is a hint and no verdict. Look, smell, then decide.'] },
    { title: 'What it leaves alone', text: ['No calories, no points, no photos of other people’s dinners.', 'No account. Your fridge is on your phone and in no other place.'] },
  ],
  week: [
    { day: 'Sunday', cook: 'Roast vegetables', left: 'boiled potatoes, half a leek' },
    { day: 'Monday', cook: 'Potato and leek gratin', left: 'milk, a corner of cheese' },
    { day: 'Tuesday', cook: 'Tomato bread soup with the cheese', left: 'half a loaf' },
    { day: 'Wednesday', cook: 'French toast with the milk', left: 'cooked rice from lunch' },
    { day: 'Thursday', cook: 'Fried rice with the last egg', left: 'nothing. Go shopping.' },
  ],
  plans: [
    { name: 'One fridge', price: '€0', text: 'All dishes, all dates, as long as you like.' },
    { name: 'Shared fridge', price: '€2 a month', text: 'For flats and families: everybody sees what is left, and who ate the pudding.' },
    { name: 'Big kitchen', price: '€19 a month', text: 'For schools and cafés, with lists for forty portions.' },
  ],
  address: ['Last Egg', 'Pantry Street 6', '00-000 Sample Town'],
  email: 'fridge@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
