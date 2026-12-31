/*
 * The one file to edit first: instruments, timetable, prices, concerts and colours. A palette has a
 * light and a dark set; every name in it becomes a CSS variable (piano -> --piano).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'sun',
    name: 'Yellow room',
    light: { bg: '#ffdc2e', surface: '#ffeb85', ink: '#16130a', muted: '#4f4514', line: '#16130a', brand: '#1a2fc4', 'on-brand': '#ffffff', accent: '#ffffff', 'on-accent': '#16130a', piano: '#ffffff', guitar: '#ff9270', violin: '#93c9ff', clarinet: '#8ee3b4', paper: '#ffffff', error: '#a00f1c' },
    dark: { bg: '#141a4f', surface: '#222a6e', ink: '#fff6cc', muted: '#c5c8ee', line: '#fff6cc', brand: '#ffdc2e', 'on-brand': '#16130a', accent: '#2c3588', 'on-accent': '#fff6cc', piano: '#2c3588', guitar: '#8a3320', violin: '#1a5596', clarinet: '#1b6247', paper: '#0d1138', error: '#ffb5a8' },
  },
  {
    id: 'mint',
    name: 'Mint room',
    light: { bg: '#9debcb', surface: '#c9f6e2', ink: '#06231a', muted: '#1d4e3d', line: '#06231a', brand: '#a5124d', 'on-brand': '#ffffff', accent: '#ffffff', 'on-accent': '#06231a', piano: '#ffffff', guitar: '#ffe05c', violin: '#ffb1cd', clarinet: '#86cdff', paper: '#ffffff', error: '#970f1b' },
    dark: { bg: '#072e26', surface: '#0f4338', ink: '#e4fff4', muted: '#a5d6c4', line: '#e4fff4', brand: '#ff9cc0', 'on-brand': '#3a0419', accent: '#15574a', 'on-accent': '#e4fff4', piano: '#15574a', guitar: '#6a5a0b', violin: '#7a2349', clarinet: '#124f7a', paper: '#041f19', error: '#ffb5a8' },
  },
  {
    id: 'pink',
    name: 'Pink room',
    light: { bg: '#ffb3d1', surface: '#ffd7e7', ink: '#2b0719', muted: '#662a45', line: '#2b0719', brand: '#0a5747', 'on-brand': '#ffffff', accent: '#ffffff', 'on-accent': '#2b0719', piano: '#ffffff', guitar: '#ffdf4f', violin: '#8edfc6', clarinet: '#ff9466', paper: '#ffffff', error: '#970f1b' },
    dark: { bg: '#3c0c28', surface: '#561a3d', ink: '#ffeaf3', muted: '#e6b2cb', line: '#ffeaf3', brand: '#8ff0d2', 'on-brand': '#04251c', accent: '#6b2650', 'on-accent': '#ffeaf3', piano: '#6b2650', guitar: '#6e5a08', violin: '#0f5c4b', clarinet: '#8a3a1a', paper: '#2a071b', error: '#ffb5a8' },
  },
];

export type Name = 'piano' | 'guitar' | 'violin' | 'clarinet';
export const instruments: { id: Name; name: string; line: string; text: string; age: string; rent: string }[] = [
  { id: 'piano', name: 'Piano', line: 'Press it and it works', text: 'The only instrument that sounds right on the first day. The trouble starts with the second hand, and that is where we come in.', age: 'From 6 years', rent: 'Practise on ours, three rooms, no charge' },
  { id: 'guitar', name: 'Guitar', line: 'Three chords by Friday', text: 'Your fingertips will complain for two weeks. After that you own a campfire.', age: 'From 8 years', rent: 'We lend a guitar for the first term' },
  { id: 'violin', name: 'Violin', line: 'Brave neighbours needed', text: 'A violin has no frets and no mercy. It also has no equal when it finally sings, somewhere in the second year.', age: 'From 5 years', rent: 'Small sizes to swap as you grow' },
  { id: 'clarinet', name: 'Clarinet', line: 'It is mostly breathing', text: 'You learn to breathe, then to squeak, then to stop squeaking. People who play it are suspiciously calm.', age: 'From 9 years', rent: 'We lend one, you buy the reeds' },
];

export const people = { kids: 'Children', teens: 'Teenagers', adults: 'Adults' } as const;
export type People = keyof typeof people;
export const lessons: { day: string; time: string; what: Name; who: People; name: string; room: string; full?: boolean }[] = [
  { day: 'Monday', time: '15:00', what: 'piano', who: 'kids', name: 'First keys', room: 'Room 2' },
  { day: 'Monday', time: '16:30', what: 'violin', who: 'kids', name: 'Tiny bows', room: 'Room 1' },
  { day: 'Monday', time: '19:00', what: 'guitar', who: 'adults', name: 'Never too late', room: 'Room 3' },
  { day: 'Tuesday', time: '15:30', what: 'clarinet', who: 'teens', name: 'Long breath', room: 'Room 4' },
  { day: 'Tuesday', time: '17:00', what: 'guitar', who: 'kids', name: 'Six strings', room: 'Room 3', full: true },
  { day: 'Tuesday', time: '18:30', what: 'piano', who: 'adults', name: 'Left hand, please', room: 'Room 2' },
  { day: 'Wednesday', time: '16:00', what: 'piano', who: 'teens', name: 'Songs by ear', room: 'Room 2' },
  { day: 'Wednesday', time: '17:30', what: 'violin', who: 'teens', name: 'Second position', room: 'Room 1' },
  { day: 'Wednesday', time: '19:00', what: 'clarinet', who: 'adults', name: 'After work wind', room: 'Room 4' },
  { day: 'Thursday', time: '15:00', what: 'clarinet', who: 'kids', name: 'Squeak club', room: 'Room 4' },
  { day: 'Thursday', time: '16:30', what: 'guitar', who: 'teens', name: 'Loud but in tune', room: 'Room 3' },
  { day: 'Thursday', time: '18:00', what: 'violin', who: 'adults', name: 'Folk tunes', room: 'Room 1', full: true },
  { day: 'Friday', time: '15:30', what: 'piano', who: 'kids', name: 'Four hands', room: 'Room 2' },
  { day: 'Friday', time: '17:00', what: 'guitar', who: 'adults', name: 'Three chords', room: 'Room 3' },
];

/** The price of one lesson of 30 minutes for one person, and what changes it. */
export const price = {
  base: 24,
  lengths: [{ minutes: 30, factor: 1 }, { minutes: 45, factor: 1.4 }, { minutes: 60, factor: 1.75 }],
  sizes: [{ name: 'Alone', factor: 1 }, { name: 'In a pair', factor: 0.7 }, { name: 'In a group', factor: 0.45 }],
};

export const concerts = [
  { date: '2027-03-19', time: '18:00', title: 'The wrong note evening', where: 'School hall', text: 'Everybody plays one piece and is allowed one mistake. The audience counts.' },
  { date: '2027-04-24', time: '12:00', title: 'Four hands market', where: 'Sample Square', text: 'Two pianos outside from noon. Sit down next to a stranger.' },
  { date: '2027-05-28', time: '19:30', title: 'Wind and strings', where: 'Old tram depot', text: 'The clarinets have been practising in the depot because of the echo. Now you may hear why.' },
  { date: '2027-06-18', time: '17:00', title: 'Last day of term', where: 'School yard', text: 'All of us at once, forty minutes, one song. There is cake at the end.' },
];

export const site = {
  name: 'Delite',
  title: 'Delite: a music school that starts with one note',
  description: 'Put notes on the line, choose an instrument and press play. Then come and learn it: piano, guitar, violin and clarinet.',
  lang: 'en',
  key: 'delite-music-look',
  palette: 'sun',
  palettes,
  swatch: ['bg', 'guitar', 'violin', 'brand'],
  currency: '€',
  nav: [
    { href: '/index.html', label: 'Play' },
    { href: '/lessons.html', label: 'Lessons' },
    { href: '/concerts.html', label: 'Concerts' },
    { href: '/contact.html', label: 'Try one' },
  ],
  address: ['Stave Street 5', '00-000 Sample City'],
  email: 'play@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
