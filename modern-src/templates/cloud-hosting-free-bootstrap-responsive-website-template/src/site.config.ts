/*
 * The one file to edit first: name, texts, rooms with their limits and prices, and colours.
 * The house itself is drawn in components/House.astro from the rooms below.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (sky -> --sky).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'seafront',
    name: 'Seafront',
    light: { bg: '#a9dcd8', surface: '#fffefb', ink: '#1c2145', muted: '#454a70', line: '#c9c8dc', brand: '#b3163c', 'on-brand': '#ffffff', wall: '#fffefb', roof: '#b3163c', 'on-roof': '#ffffff', paper1: '#ffd45e', paper2: '#7cc4e8', paper3: '#f79bb0', street: '#5b6a8c', dim: '#3f4a75', error: '#a50f2f' },
    dark: { bg: '#16264a', surface: '#1f3260', ink: '#f2f1ff', muted: '#b9c1e6', line: '#40548c', brand: '#ff9db2', 'on-brand': '#42061a', wall: '#33467c', roof: '#a3264a', 'on-roof': '#ffffff', paper1: '#ffd45e', paper2: '#7cc4e8', paper3: '#f79bb0', street: '#0c1631', dim: '#0a1230', error: '#ffb1bf' },
  },
  {
    id: 'garden',
    name: 'Garden side',
    light: { bg: '#cfe39b', surface: '#ffffff', ink: '#17332b', muted: '#3f5a4f', line: '#c4d2bd', brand: '#0d5c4b', 'on-brand': '#ffffff', wall: '#ffffff', roof: '#0d5c4b', 'on-roof': '#ffffff', paper1: '#ff9f80', paper2: '#9fd8c3', paper3: '#ffd865', street: '#53705f', dim: '#2f5547', error: '#a8142c' },
    dark: { bg: '#12352b', surface: '#1b473a', ink: '#f2fbe6', muted: '#b6d2bd', line: '#3b6b5a', brand: '#cfe88a', 'on-brand': '#17332b', wall: '#2b5e4d', roof: '#0a4234', 'on-roof': '#f2fbe6', paper1: '#ff9f80', paper2: '#9fd8c3', paper3: '#ffd865', street: '#081d17', dim: '#061f18', error: '#ffb5b0' },
  },
  {
    id: 'bluehour',
    name: 'Blue hour',
    light: { bg: '#8fb6f2', surface: '#fbfcff', ink: '#101c52', muted: '#3d497e', line: '#c0cbe8', brand: '#101c52', 'on-brand': '#ffffff', wall: '#fbfcff', roof: '#ffcf3f', 'on-roof': '#101c52', paper1: '#f58ab1', paper2: '#8be0d0', paper3: '#ffcf3f', street: '#2f3f80', dim: '#24327a', error: '#a80f3a' },
    dark: { bg: '#141a4d', surface: '#20286a', ink: '#f1f4ff', muted: '#bac4f2', line: '#434e9b', brand: '#ffd75a', 'on-brand': '#221b00', wall: '#363f8c', roof: '#d9a514', 'on-roof': '#101c52', paper1: '#f58ab1', paper2: '#8be0d0', paper3: '#ffcf3f', street: '#0a0d30', dim: '#080b30', error: '#ffb3c6' },
  },
];

export const site = {
  name: 'Cloud House',
  title: 'Cloud House: web hosting website template',
  description: 'A free website template for a hosting company. Hosting is let like rooms in a boarding house: say how many visitors come and how much luggage you bring, and the right room lights up.',
  lang: 'en',
  key: 'cloud-house-look',
  palette: 'seafront',
  palettes,
  swatch: ['bg', 'roof', 'paper1'],
  nav: [
    { href: '/index.html#rooms', label: 'Rooms' },
    { href: '/index.html#bell', label: 'Name plate' },
    { href: '/index.html#house', label: 'The house' },
  ],
  /* visits a day and gigabytes are the upper limits of a room; Infinity is written as 0. */
  rooms: [
    { id: 'attic', name: 'Attic room', visits: 500, luggage: 1, price: 2, text: 'A sloping ceiling and a good view. For one page, a diary, a wedding.', has: ['1 site', '1 mailbox'] },
    { id: 'single', name: 'Single room', visits: 5000, luggage: 10, price: 5, text: 'A bed, a desk, a window. For a club, a workshop, a portfolio.', has: ['3 sites', '10 mailboxes'] },
    { id: 'double', name: 'Double with balcony', visits: 30000, luggage: 40, price: 11, text: 'Room for a database next to the bed. For a magazine or a small shop.', has: ['10 sites', '50 mailboxes'] },
    { id: 'shop', name: 'Shop on the ground floor', visits: 150000, luggage: 120, price: 24, text: 'Its own door to the street and thick walls, for the days when everybody comes at once.', has: ['25 sites', '200 mailboxes'] },
    { id: 'whole', name: 'The whole house', visits: 0, luggage: 0, price: 79, text: 'All floors and the key to the cellar. We sleep next door and keep it running.', has: ['as many as you like', 'a phone number at night'] },
  ],
  taken: ['cafe', 'anna', 'news', 'shop', 'photo', 'bakery'],
  endings: [
    { end: '.example', year: 12 },
    { end: '.test', year: 9 },
    { end: '.home', year: 15 },
  ],
  week: [
    { day: 'Fri', text: 'All lights on.' },
    { day: 'Sat', text: 'All lights on.' },
    { day: 'Sun', text: 'All lights on.' },
    { day: 'Mon', text: 'Four minutes dark at 03:10. We changed a fan in the cellar and had written to everybody.', bad: true },
    { day: 'Tue', text: 'All lights on.' },
    { day: 'Wed', text: 'All lights on.' },
    { day: 'Today', text: 'All lights on.' },
  ],
  rules: [
    { title: 'Quiet after ten', text: 'We change nothing in the evening and nothing on a Friday.' },
    { title: 'Sheets are changed every night', text: 'A copy of your site is made at two and kept for thirty days in another town.' },
    { title: 'You may leave any morning', text: 'Rent is by the month. Your things are packed as one file that any other house can open.' },
    { title: 'No strangers on the stairs', text: 'Every room has its own lock and its own certificate, renewed without asking you.' },
  ],
  moving: [
    { title: 'You give us the old key', text: 'The login to where your site lives now. You can change it the day after.' },
    { title: 'We carry', text: 'Files, database and mail come over while the old site stays open.' },
    { title: 'You look around', text: 'You get a hidden address, click through everything and say what is crooked.' },
    { title: 'We hang the name plate', text: 'The domain points to the new room. Your visitors do not notice.' },
  ],
  address: ['Cloud House', 'Promenade 9', '00-000 Sample Harbour'],
  email: 'desk@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
