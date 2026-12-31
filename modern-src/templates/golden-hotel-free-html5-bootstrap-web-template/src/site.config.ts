/*
 * The one file to edit first: name, texts, rooms, prices, the day in the house and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (brand -> --brand). In the dark set it is night at the hotel.
 */
import type { Palette } from './lib/look';

const night = { ink: '#eaf0ff', line: '#3c4a78', 'on-brand': '#14204a', 'on-accent': '#14204a', error: '#ffb9c0', lit: '#ffd877' };

const palettes: Palette[] = [
  {
    id: 'noon',
    name: 'Yellow house',
    light: { bg: '#f5fafb', surface: '#ffffff', ink: '#12333b', muted: '#48656c', line: '#c3d7db', brand: '#0f6a70', 'on-brand': '#ffffff', accent: '#f6c445', 'on-accent': '#12333b', error: '#a8123a', sky: '#bfe5f2', 'day-sky': '#bfe5f2', wall: '#f6c445', 'wall-shade': '#e0a52a', shutter: '#0f6a70', trim: '#ffffff', sea: '#3fa5b5', ground: '#efe3c4', lit: '#fff3c4' },
    dark: { ...night, bg: '#131d42', surface: '#1b2855', muted: '#b3bfe6', brand: '#f6c445', accent: '#7fd3d8', sky: '#26386f', 'day-sky': '#bfe5f2', wall: '#f6c445', 'wall-shade': '#e0a52a', shutter: '#0f6a70', trim: '#ffffff', sea: '#3fa5b5', ground: '#efe3c4' },
  },
  {
    id: 'coral',
    name: 'Coral house',
    light: { bg: '#fdf8f8', surface: '#ffffff', ink: '#26284f', muted: '#5d5f82', line: '#dcd4df', brand: '#2f4288', 'on-brand': '#ffffff', accent: '#ff8f80', 'on-accent': '#26284f', error: '#a8123a', sky: '#cfdcf7', 'day-sky': '#cfdcf7', wall: '#ff8f80', 'wall-shade': '#e97364', shutter: '#2f4288', trim: '#fff6f2', sea: '#5f86cf', ground: '#f6dccb', lit: '#fff0c2' },
    dark: { ...night, bg: '#1c1a40', surface: '#282653', muted: '#c2bfe6', brand: '#ffa598', accent: '#a9c0ff', sky: '#33316b', 'day-sky': '#cfdcf7', wall: '#ff8f80', 'wall-shade': '#e97364', shutter: '#2f4288', trim: '#fff6f2', sea: '#5f86cf', ground: '#f6dccb' },
  },
  {
    id: 'white',
    name: 'White house',
    light: { bg: '#f3faf8', surface: '#ffffff', ink: '#0d2f4f', muted: '#456179', line: '#bfd8da', brand: '#0a5ea8', 'on-brand': '#ffffff', accent: '#7fd9c4', 'on-accent': '#0d2f4f', error: '#a8123a', sky: '#a5e0e0', 'day-sky': '#a5e0e0', wall: '#ffffff', 'wall-shade': '#d9e8ec', shutter: '#0a5ea8', trim: '#e9f4f6', sea: '#1f8fbf', ground: '#e6eadb', lit: '#ffe9a8' },
    dark: { ...night, bg: '#0c2340', surface: '#143256', muted: '#aac6e0', brand: '#8fe3d0', accent: '#8fc6ff', sky: '#1f4470', 'day-sky': '#a5e0e0', wall: '#ffffff', 'wall-shade': '#d9e8ec', shutter: '#0a5ea8', trim: '#e9f4f6', sea: '#1f8fbf', ground: '#e6eadb' },
  },
];

export const site = {
  name: 'Golden Hotel',
  title: 'Golden Hotel: seaside hotel website template',
  description: 'A free hotel template with a drawn house you can explore by the hour, room pages, a price table and a booking calendar.',
  lang: 'en',
  key: 'golden-hotel-look',
  palette: 'noon',
  palettes,
  swatch: ['wall', 'shutter', 'sky'],
  currency: '€',
  nav: [
    { href: '/rooms.html', label: 'Rooms' },
    { href: '/house.html', label: 'The house' },
    { href: '/house.html#contact', label: 'Contact' },
  ],
  hero: {
    title: 'Every room gets its hour of sun',
    text: 'Twenty-two rooms over a small harbour. Move the clock, choose a floor and see whose window lights up.',
  },
  /* What happens in the house at each hour; the last entry before the chosen hour is shown. */
  day: [
    { from: 6, title: 'The bakery van', text: 'Bread arrives. Early swimmers find coffee in the hall.' },
    { from: 7, title: 'Breakfast outside', text: 'Eggs, fruit and warm bread on the terrace until half past ten.' },
    { from: 11, title: 'The pool is quiet', text: 'Towels are by the gate. The lifeguard stays until six.' },
    { from: 13, title: 'The long lunch', text: 'The restaurant opens to the street. Hotel guests keep their table all afternoon.' },
    { from: 16, title: 'Shade on the garden side', text: 'Lemonade at the bar and the best hour for a book.' },
    { from: 18, title: 'Sun on the top floor', text: 'The terrace rooms get the last light. We bring up a glass of something cold.' },
    { from: 20, title: 'Dinner', text: 'One menu, three courses, whatever the boats brought in.' },
    { from: 22, title: 'The night desk', text: 'Someone is always up. Ask for tea, a taxi or a spare toothbrush.' },
  ],
  rooms: [
    {
      id: 'garden', name: 'Garden room', floor: 'First floor', photo: 'room-bay', price: 118, size: 21, sleeps: 2, beds: 'One double bed',
      sun: [7, 11], stepFree: true, bath: false,
      text: 'A window seat over the lemon tubs. The sun comes with breakfast and is gone by noon, so it stays cool in August.',
      has: ['Walk-in shower', 'Window seat', 'Desk', 'Kettle and good tea'],
    },
    {
      id: 'family', name: 'Family room', floor: 'Second floor', photo: 'room-family', price: 176, size: 34, sleeps: 4, beds: 'One double bed and two singles',
      sun: [10, 15], stepFree: true, bath: true,
      text: 'Two rooms in one, with a door that shuts. The singles roll together if somebody has a bad dream.',
      has: ['Bath and shower', 'Second screen', 'Fridge', 'Cot on request'],
    },
    {
      id: 'terrace', name: 'Terrace room', floor: 'Top floor', photo: 'room-view', price: 164, size: 24, sleeps: 2, beds: 'One king-size bed',
      sun: [14, 20], stepFree: false, bath: false,
      text: 'Your own balcony with two chairs. From here you see the harbour, the point and the evening boat coming in.',
      has: ['Balcony', 'Rain shower', 'Small fridge', 'Blackout shutters'],
    },
    {
      id: 'corner', name: 'Corner suite', floor: 'The tower', photo: 'room-wood', price: 248, size: 46, sleeps: 3, beds: 'One king-size bed and a daybed',
      sun: [8, 20], stepFree: false, bath: true,
      text: 'Windows on three sides, so the sun walks around the room. There is a bath behind the wooden wall.',
      has: ['Bath behind the wall', 'Sitting room', 'Record player', 'Late checkout'],
    },
  ],
  /* Price factor for each month, January first. */
  seasons: [0.75, 0.75, 0.8, 0.9, 1, 1.2, 1.4, 1.4, 1.1, 0.9, 0.75, 0.95],
  seasonNames: [
    { name: 'Quiet', months: 'November, January to March', factor: 0.75 },
    { name: 'Between', months: 'April, May, September, October, December', factor: 1 },
    { name: 'Summer', months: 'June to August', factor: 1.4 },
  ],
  services: [
    { name: 'Restaurant and bar', text: 'Open to everyone from one o’clock. Guests of the house do not need to book.' },
    { name: 'Room service', text: 'The short menu, brought up until eleven at night.' },
    { name: 'Pool and towels', text: 'Eighteen metres, unheated from June to September, warm the rest of the year.' },
    { name: 'Weddings and long tables', text: 'The hall seats eighty. The terrace takes a hundred and twenty standing.' },
    { name: 'Wi-Fi everywhere', text: 'No password page. It reaches the last sunbed.' },
    { name: 'Night desk', text: 'A person, not a phone tree, at any hour.' },
  ],
  menu: [
    { course: 'First', dishes: ['Toast with quail eggs and ham', 'Tomatoes, basil, sea salt'] },
    { course: 'Then', dishes: ['Fish of the day from the grill', 'Rice with prawns for two', 'Aubergine baked with cheese'] },
    { course: 'Last', dishes: ['Lemon tart', 'Three scoops, your choice'] },
  ],
  address: ['1 Sample Quay', '00-000 Sample Harbour'],
  phone: '+00 000 000 000',
  email: 'desk@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};

export type Room = (typeof site.rooms)[number];
