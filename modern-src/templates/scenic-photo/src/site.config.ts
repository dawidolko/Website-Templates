/*
 * The one file to edit first: the photographer, the eighteen frames of the roll, the sizes and the colours.
 * `mark` is what she drew on the sheet with a red pencil: a circle, a cross, or nothing.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'table',
    name: 'Light table',
    light: { bg: '#e9f0f2', surface: '#ffffff', ink: '#12181b', muted: '#48565c', line: '#b4c2c8', brand: '#c40d24', 'on-brand': '#ffffff', film: '#141312', print: '#e7c95c', yours: '#0b5fd6', error: '#a30014' },
    dark: { bg: '#3a0709', surface: '#520d10', ink: '#ffe0da', muted: '#eda99f', line: '#84292b', brand: '#ffb3a6', 'on-brand': '#3a0709', film: '#150203', print: '#ff8f7d', yours: '#ffd7d0', error: '#ffc9bf' },
  },
  {
    id: 'mat',
    name: 'Cutting mat',
    light: { bg: '#0f6b57', surface: '#0b5646', ink: '#f3fffb', muted: '#c4e6db', line: '#4a9a87', brand: '#ffffff', 'on-brand': '#0b4a3c', film: '#0f1110', print: '#e7c95c', yours: '#ffe25c', error: '#ffd0c8' },
    dark: { bg: '#06291f', surface: '#0b3a2d', ink: '#e2f7ef', muted: '#9fcfbf', line: '#2b6a57', brand: '#9fe5cd', 'on-brand': '#06291f', film: '#020a07', print: '#d9c36a', yours: '#ffe25c', error: '#ffb9b0' },
  },
  {
    id: 'grey',
    name: 'Grey card',
    light: { bg: '#b8babb', surface: '#d6d8d9', ink: '#101112', muted: '#35393b', line: '#8b8f91', brand: '#101112', 'on-brand': '#ffffff', film: '#17171a', print: '#e4e4e4', yours: '#0a3fae', error: '#8a0012' },
    dark: { bg: '#2d2f31', surface: '#3c3f41', ink: '#f2f3f3', muted: '#c0c4c6', line: '#64696c', brand: '#f2f3f3', 'on-brand': '#17181a', film: '#0d0d0f', print: '#d0d0d0', yours: '#8fc0ff', error: '#ffb9b0' },
  },
];

export interface Frame { id: string; name: string; alt: string; text: string; mark?: 'yes' | 'no'; note?: string }

export const site = {
  name: 'Ona Scenic',
  title: 'Ona Scenic: landscape photography template',
  description: 'A landscape photographer who shows the whole roll: eighteen frames on a contact sheet, a loupe, her red pencil and yours.',
  lang: 'en',
  key: 'scenic-look',
  palette: 'table',
  palettes,
  swatch: ['bg', 'film', 'brand'],
  nav: [
    { href: '/index.html', label: 'The sheet' },
    { href: '/prints.html', label: 'Prints' },
    { href: '/ona.html', label: 'Ona' },
  ],
  roll: 'Roll 214',
  frames: [
    { id: 'thaw', name: 'Thaw', alt: 'Snow on a hillside above a half frozen river', text: 'The river had opened the night before. You could still hear it crack.', mark: 'yes', note: 'this one' },
    { id: 'blue', name: 'Too blue', alt: 'A dark mountain in a deep blue sky with clouds in front of it', text: 'I liked it for a day. Then I noticed it was the sky I liked.', mark: 'no' },
    { id: 'pool', name: 'Pool', alt: 'A small dark pool between pale rocks, high above a valley in cloud', text: 'Four minutes of light in eleven hours. I was eating a sandwich and nearly missed it.', mark: 'yes', note: 'print it big' },
    { id: 'valley', name: 'Valley, noon', alt: 'A wooded valley under a sky with thin clouds', text: 'Noon light. It goes everywhere and stays nowhere.', mark: 'no' },
    { id: 'rime', name: 'Rime', alt: 'Trees and a cliff covered in white rime', text: 'Every twig drawn twice, once by the tree and once by the wind.', mark: 'yes' },
    { id: 'cloud', name: 'Lid', alt: 'A forest under a low, flat layer of cloud', text: 'The cloud lay on the forest like a lid on a pot.' },
    { id: 'red', name: 'Red valley', alt: 'Red and ochre hills folding into a dry valley', text: 'No filter. The hill really is that colour, and so were my trousers afterwards.', mark: 'yes', note: 'straighten' },
    { id: 'wall', name: 'Wall', alt: 'A jagged wall of rock above a dark forest', text: 'Postcard. Somebody has already sent it.', mark: 'no' },
    { id: 'tarn', name: 'Tarn', alt: 'A clear blue mountain lake with rocks at the shore', text: 'So clear that the focus went to the bottom.' },
    { id: 'crater', name: 'Crater', alt: 'A round lake in a wooded crater reflecting the clouds', text: 'A lake that looks back at you.' },
    { id: 'acid', name: 'Do not swim', alt: 'A turquoise lake in the grey crater of a volcano', text: 'Lovely colour. It would take the skin off your hand.', mark: 'yes' },
    { id: 'falls', name: 'Falls', alt: 'A wide waterfall with spray under a sky full of small clouds', text: 'I dried the lens nine times. This is the tenth.', note: 'crop left?' },
    { id: 'still', name: 'Still', alt: 'A flat lake reflecting pale clouds', text: 'Nothing happens here. That took me three mornings.', mark: 'yes', note: 'cover' },
    { id: 'two', name: 'Two boats', alt: 'Two small boats on a grey lake', text: 'They did not move for an hour. Neither did I.' },
    { id: 'boats', name: 'Boats', alt: 'Blue rowing boats lying in a fan on the shore', text: 'Arranged by a man with a rake. He does it every evening.' },
    { id: 'dog', name: 'Not mine', alt: 'A dog sitting on the shore looking at the lake', text: 'He came, looked at the lake, looked at me, and stayed until I had packed up.', mark: 'yes', note: 'ha!' },
    { id: 'folds', name: 'Folds', alt: 'Hazy hills around a lake', text: 'Six hills in one haze. I counted them again at home: seven.' },
    { id: 'sun', name: 'Last one', alt: 'A pale sun in mist over a green field', text: 'Frame eighteen. The counter said seventeen, so I had nothing to lose.' },
  ] as Frame[],
  sizes: [
    { id: 's', name: 'Small', cm: '20 × 30 cm', price: 45 },
    { id: 'm', name: 'Middle', cm: '40 × 60 cm', price: 110 },
    { id: 'l', name: 'Large', cm: '80 × 120 cm', price: 290 },
  ],
  cv: [
    ['2019 to today', 'One roll a month, and one sheet of it in the window'],
    ['2026', 'Weather Permitting, a show of twelve prints'],
    ['2024', 'Nine Kinds of Fog, a book of 64 pages'],
    ['2014 to 2019', 'Printed for other photographers in a lab, mostly at night'],
    ['2014', 'Photography, Sample School of Arts'],
  ],
  address: ['Ona Scenic', 'Ropewalk 12, the door with the red lamp', '00-000 Sample Town'],
  email: 'ona@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
