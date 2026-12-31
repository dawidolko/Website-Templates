/*
 * The one file to edit first: name, the sentence with its choices, the mentors, the hour and colours.
 * Everything here is sample content: the people do not exist. A palette has a light and a dark set;
 * every name in it becomes a CSS variable (paper -> --paper).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'orange',
    name: 'Orange peel',
    light: { bg: '#ff9350', surface: '#ffffff', ink: '#2a0f04', muted: '#4a2410', line: '#c45a1d', brand: '#2a0f04', 'on-brand': '#ffffff', error: '#7d0a18', paper: '#fff3ea', 'paper-line': '#e3c3ae', seat: '#1f7ae0', other: '#ff9350' },
    dark: { bg: '#0f2b33', surface: '#1e4550', ink: '#fff0e4', muted: '#b4cbd1', line: '#3a6470', brand: '#ff9350', 'on-brand': '#2a0f04', error: '#ffb3ab', paper: '#091e24', 'paper-line': '#2a505b', seat: '#5fa4f5', other: '#ff9350' },
  },
  {
    id: 'mint',
    name: 'Fresh mint',
    light: { bg: '#7fdcb0', surface: '#ffffff', ink: '#06291c', muted: '#16442f', line: '#3f9f74', brand: '#06291c', 'on-brand': '#ffffff', error: '#7d0a18', paper: '#effbf4', 'paper-line': '#b5dcc8', seat: '#e6443c', other: '#7fdcb0' },
    dark: { bg: '#0a2f21', surface: '#154633', ink: '#e2f9ec', muted: '#a5d6bd', line: '#2f6b51', brand: '#7fdcb0', 'on-brand': '#06291c', error: '#ffb3ab', paper: '#061f15', 'paper-line': '#1f4d39', seat: '#ff766c', other: '#7fdcb0' },
  },
  {
    id: 'sky',
    name: 'Clear sky',
    light: { bg: '#8cc6fa', surface: '#ffffff', ink: '#081f3d', muted: '#1d3a5e', line: '#4a8bc6', brand: '#081f3d', 'on-brand': '#ffffff', error: '#7d0a18', paper: '#eff7fe', 'paper-line': '#bcd6ec', seat: '#ffcf33', other: '#8cc6fa' },
    dark: { bg: '#0d2747', surface: '#1a3a62', ink: '#e4f1fd', muted: '#a9c8e6', line: '#35608f', brand: '#8cc6fa', 'on-brand': '#081f3d', error: '#ffb3ab', paper: '#081a31', 'paper-line': '#254a75', seat: '#ffcf33', other: '#8cc6fa' },
  },
];

export interface Mentor {
  id: string;
  name: string;
  did: string;
  text: string;
  situations: number[];
  ways: number[];
  hows: number[];
  times: number[];
  chair: string;
}

export const site = {
  name: 'The Second Chair',
  title: 'The Second Chair: coming soon page template',
  description: 'A free coming soon template for a service that already works: the headline is a sentence with gaps, and it finds the mentor who fits.',
  lang: 'en',
  key: 'second-chair-look',
  palette: 'orange',
  palettes,
  swatch: ['bg', 'seat', 'ink'],
  nav: [
    { href: '/index.html#people', label: 'Who sits there' },
    { href: '/index.html#hour', label: 'The hour' },
    { href: '/index.html#write', label: 'Write to us' },
  ],
  /* The sentence: words and the gaps between them. The numbers in the mentors below point into these lists. */
  gaps: {
    situation: { label: 'What you are doing', options: ['changing trade', 'opening a shop', 'leading a team', 'going back to work', 'about to retire', 'new in this town'] },
    way: { label: 'Who you want to meet', options: ['did it late', 'did it twice', 'failed at first', 'had no money', 'has children'] },
    time: { label: 'When you are free', options: ['Tuesday evening', 'Wednesday noon', 'Saturday morning', 'Sunday afternoon'] },
    how: { label: 'How you like to talk', options: ['walk and talk', 'sit with coffee', 'talk by phone', 'write letters'] },
  },
  /* Day of the week (0 is Sunday) and hour for each choice of time. */
  hours: [[2, 18], [3, 12], [6, 10], [0, 15]] as [number, number][],
  mentors: [
    { id: 'ines', name: 'Ines', did: 'Bus driver, then baker at 46', text: 'Got up at four for both jobs. Says the second one smells better.', situations: [0, 1], ways: [0, 3], hows: [1, 0], times: [0, 2], chair: 'kitchen' },
    { id: 'tobiah', name: 'Tobiah', did: 'Opened two shops, closed one', text: 'Will show you the numbers of the one that closed. They are the better lesson.', situations: [1], ways: [1, 2], hows: [1, 2], times: [1, 3], chair: 'stool' },
    { id: 'maren', name: 'Maren', did: 'Led a crew of thirty roofers', text: 'Shouted for a year, listened for the next nine. Nobody fell.', situations: [2, 1], ways: [2, 0], hows: [0, 2], times: [0, 3], chair: 'folding' },
    { id: 'yusuf', name: 'Yusuf', did: 'Six years at home, then the night desk', text: 'Knows how to explain a gap on paper without a word of excuse.', situations: [3, 0], ways: [4, 3], hows: [2, 3], times: [0, 1], chair: 'office' },
    { id: 'petra', name: 'Petra', did: 'Retired twice, went back once', text: 'Keeps bees, teaches welding on Fridays, has opinions about cruises.', situations: [4, 3], ways: [1, 0], hows: [3, 1], times: [1, 2], chair: 'rocking' },
    { id: 'lio', name: 'Lio', did: 'Came with two bags and a cello', text: 'Has a list of every office in town and who smiles there.', situations: [5, 0], ways: [3, 4], hows: [0, 1], times: [2, 3], chair: 'camp' },
    { id: 'hanne', name: 'Hanne', did: 'Head nurse with three teenagers', text: 'Plans a ward for a living. Your week will not scare her.', situations: [2, 3], ways: [4, 1], hows: [2, 0], times: [3, 0], chair: 'arm' },
    { id: 'oskar', name: 'Oskar', did: 'Moved towns nine times for the railway', text: 'Knows how to find a doctor, a choir and a plumber in one week.', situations: [5, 4], ways: [1, 2], hows: [3, 2], times: [1, 0], chair: 'bench' },
  ] as Mentor[],
  hour: [
    { minutes: 10, name: 'You talk', text: 'No form, no history of your life. What is on the table this week?' },
    { minutes: 25, name: 'They ask', text: 'Mostly simple questions. Those are the hard ones.' },
    { minutes: 20, name: 'You draw it up together', text: 'Two or three things to do, small enough for a fortnight.' },
    { minutes: 5, name: 'Coats on', text: 'You decide whether there is a second hour. Often there is not, and that is good.' },
  ],
  prices: [
    { name: 'The first hour', price: 'Free' },
    { name: 'Every other hour', price: '€20' },
    { name: 'If €20 is too much', price: 'Say so' },
  ],
  phone: '+00 000 000 000',
  email: 'chair@example.com',
  address: ['Platform 2, Old Station', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
