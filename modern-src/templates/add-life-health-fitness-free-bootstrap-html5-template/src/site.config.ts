/*
 * The one file to edit first: names, texts, the week of classes, the prices and the colours.
 * The colours of the plates are the ones used in competitions, so they stay the same in every palette.
 */
import type { Palette } from './lib/look';

const plates = { p25: '#d9141e', p20: '#1746c9', p15: '#ffcc00', p10: '#0a8f45' };

const palettes: Palette[] = [
  {
    id: 'chalk',
    name: 'Chalk and red',
    light: { bg: '#dfe3e4', surface: '#f4f6f6', ink: '#111417', muted: '#454d54', line: '#a9b2b6', brand: '#b80f18', 'on-brand': '#ffffff', accent: '#ffcc00', 'on-accent': '#111417', steel: '#7d888e', p5: '#ffffff', p2: '#111417', error: '#a50d15', ...plates },
    dark: { bg: '#15181b', surface: '#22272b', ink: '#f1f4f5', muted: '#b3bdc3', line: '#454e55', brand: '#ff7b78', 'on-brand': '#2a0204', accent: '#ffcc00', 'on-accent': '#111417', steel: '#8b969c', p5: '#ffffff', p2: '#5c676e', error: '#ffaaa8', ...plates },
  },
  {
    id: 'mint',
    name: 'Mint and night',
    light: { bg: '#bfe9d6', surface: '#e8f8f1', ink: '#0b1f3a', muted: '#2f4a62', line: '#84bda6', brand: '#0b1f3a', 'on-brand': '#ffffff', accent: '#ff5a4e', 'on-accent': '#0b1f3a', steel: '#5f7f8c', p5: '#ffffff', p2: '#0b1f3a', error: '#a1102a', ...plates },
    dark: { bg: '#0a1a30', surface: '#142a48', ink: '#e9fbf3', muted: '#a8c6cf', line: '#35527a', brand: '#8ff0c6', 'on-brand': '#04261a', accent: '#ff7a6f', 'on-accent': '#2b0500', steel: '#7f97ab', p5: '#ffffff', p2: '#55729b', error: '#ffb0b6', ...plates },
  },
  {
    id: 'sky',
    name: 'Sky and ink',
    light: { bg: '#cfdcff', surface: '#eef2ff', ink: '#171240', muted: '#454072', line: '#9caadb', brand: '#4a18c4', 'on-brand': '#ffffff', accent: '#d8ff3e', 'on-accent': '#171240', steel: '#6d75a3', p5: '#ffffff', p2: '#171240', error: '#a3093c', ...plates },
    dark: { bg: '#130f33', surface: '#211b50', ink: '#f1efff', muted: '#bdb7ec', line: '#4a418c', brand: '#d8ff3e', 'on-brand': '#1c2600', accent: '#d8ff3e', 'on-accent': '#1c2600', steel: '#8d86c4', p5: '#ffffff', p2: '#6d62bd', error: '#ffb0c4', ...plates },
  },
];

/* What a load is about as heavy as. The highest entry that is not above the load is shown. */
export const likeness: [number, string][] = [
  [20, 'Only the bar. Everybody starts here.'],
  [30, 'About a full suitcase, with the shoes in it.'],
  [50, 'About a sack of cement and a sack of potatoes.'],
  [70, 'About a washing machine.'],
  [100, 'About a baby elephant, on its birthday.'],
  [140, 'About a full fridge, with the door taped shut.'],
  [180, 'About a moped and a very patient friend.'],
  [220, 'About an upright piano. Mind the stairs.'],
];

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const kinds = [
  { id: 'strength', name: 'Strength', text: 'Barbells, slowly, with somebody watching your back.' },
  { id: 'breath', name: 'Out of breath', text: 'Bikes, rowers, ropes. You stop when the song stops.' },
  { id: 'loose', name: 'Loose', text: 'Hips, shoulders, the floor. Nobody sweats much.' },
];

/* day 0 is Monday, start is in minutes after midnight. */
export const classes = [
  { day: 0, start: 390, length: 45, name: 'First bar', kind: 'strength', level: 'new' },
  { day: 0, start: 720, length: 30, name: 'Lunch ropes', kind: 'breath', level: 'all' },
  { day: 0, start: 1080, length: 60, name: 'Squat evening', kind: 'strength', level: 'used' },
  { day: 0, start: 1170, length: 45, name: 'Long stretch', kind: 'loose', level: 'all' },
  { day: 1, start: 420, length: 45, name: 'Rowers', kind: 'breath', level: 'all' },
  { day: 1, start: 600, length: 45, name: 'Over sixty', kind: 'strength', level: 'new' },
  { day: 1, start: 1050, length: 45, name: 'First bar', kind: 'strength', level: 'new' },
  { day: 1, start: 1140, length: 45, name: 'Hill bikes', kind: 'breath', level: 'used' },
  { day: 2, start: 390, length: 45, name: 'Hips', kind: 'loose', level: 'all' },
  { day: 2, start: 720, length: 30, name: 'Lunch ropes', kind: 'breath', level: 'all' },
  { day: 2, start: 1080, length: 60, name: 'Press evening', kind: 'strength', level: 'used' },
  { day: 3, start: 420, length: 45, name: 'Rowers', kind: 'breath', level: 'all' },
  { day: 3, start: 600, length: 45, name: 'Over sixty', kind: 'strength', level: 'new' },
  { day: 3, start: 1050, length: 45, name: 'First bar', kind: 'strength', level: 'new' },
  { day: 3, start: 1140, length: 45, name: 'Shoulders', kind: 'loose', level: 'all' },
  { day: 4, start: 390, length: 45, name: 'Hill bikes', kind: 'breath', level: 'used' },
  { day: 4, start: 720, length: 30, name: 'Lunch floor', kind: 'loose', level: 'all' },
  { day: 4, start: 1080, length: 75, name: 'Deadlift evening', kind: 'strength', level: 'used' },
  { day: 5, start: 540, length: 60, name: 'First bar, slow', kind: 'strength', level: 'new' },
  { day: 5, start: 630, length: 45, name: 'Everything at once', kind: 'breath', level: 'used' },
  { day: 5, start: 720, length: 60, name: 'Parents lift, children climb', kind: 'strength', level: 'all' },
  { day: 6, start: 600, length: 60, name: 'Sunday floor', kind: 'loose', level: 'all' },
  { day: 6, start: 690, length: 45, name: 'Rowers', kind: 'breath', level: 'all' },
];

export const levels: Record<string, string> = { new: 'for the first time', used: 'if you have lifted before', all: 'for everybody' };

export const prices = {
  single: 9,
  steps: [
    { visits: 1, price: 29 },
    { visits: 2, price: 42 },
    { visits: 3, price: 52 },
    { visits: 4, price: 59 },
    { visits: 5, price: 64 },
  ],
  people: [
    { id: 'adult', name: 'Adult', part: 1 },
    { id: 'student', name: 'Student', part: 0.75 },
    { id: 'senior', name: 'Over sixty', part: 0.7 },
  ],
  extras: [
    { id: 'plan', name: 'A plan written for you, new every month', price: 12 },
    { id: 'locker', name: 'A locker of your own', price: 6 },
    { id: 'child', name: 'Climbing corner for one child', price: 10 },
  ],
};

export const site = {
  name: 'Add Life',
  title: 'Add Life: a gym where you add a little every week',
  description: 'Load the bar, see your first twelve weeks, put your week of classes together and find the price for it.',
  lang: 'en',
  key: 'add-life-look',
  palette: 'chalk',
  palettes,
  swatch: ['bg', 'brand', 'accent'],
  currency: '€',
  nav: [
    { href: '/timetable.html', label: 'Timetable' },
    { href: '/membership.html', label: 'Prices' },
    { href: '/visit.html', label: 'First visit' },
  ],
  hours: [
    ['Monday to Friday', '6:00 to 22:00'],
    ['Saturday', '8:00 to 18:00'],
    ['Sunday', '9:00 to 14:00'],
  ],
  address: ['12 Sample Yard', '00-000 Sample Town'],
  email: 'bar@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
