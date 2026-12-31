/*
 * The one file to edit first: name, layers, rooms, prices, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (wall -> --wall).
 * The colours w1 to w5 are the layers of the wall, p and q the patterns on them; s1 to s4 are the page behind.
 */
import type { Palette } from './lib/look';

const villa = { w0: '#f7f7f3', w1: '#9fc9dd', p1: '#cbe4ee', w2: '#ee9a2e', p2: '#7a2f17', q2: '#fbdf8f', w3: '#f3e08e', p3: '#2f7a5d', w4: '#c4d6ca', p4: '#6c9384', w5: '#14443a', p5: '#f0d27a', q5: '#ec7a63' };
const station = { w0: '#f5f7fa', w1: '#f0b3bd', p1: '#f9d9dd', w2: '#3d8a55', p2: '#173b2a', q2: '#f6d84a', w3: '#bfe2d6', p3: '#c43b2b', w4: '#a3b8d6', p4: '#4f6a95', w5: '#74192a', p5: '#f3d3a2', q5: '#83bba6' };
const school = { w0: '#faf8fb', w1: '#bfdc7f', p1: '#e0efba', w2: '#e982ac', p2: '#5b2286', q2: '#fbe07c', w3: '#f8cbb2', p3: '#2555a3', w4: '#d9d6ec', p4: '#8a80b8', w5: '#173a6b', p5: '#f5e8c6', q5: '#ef7a68' };

const palettes: Palette[] = [
  {
    id: 'villa',
    name: 'Villa',
    light: { bg: '#f1f3f0', ink: '#12302a', muted: '#475c55', line: '#b9c5bf', brand: '#14443a', 'on-brand': '#ffffff', surface: '#ffffff', error: '#a3200f', rim: '#fffdf4', s1: '#c3dfea', s2: '#f5ab46', s3: '#d6e3da', s4: '#14443a', 'on-s4': '#f6efd6', ...villa },
    dark: { bg: '#101c19', ink: '#eaf3ee', muted: '#a8bcb4', line: '#3a5049', brand: '#8fd6bd', 'on-brand': '#08251d', surface: '#1a2a26', error: '#ffb1a8', rim: '#fffdf4', s1: '#17323d', s2: '#5a2c10', s3: '#22352d', s4: '#0b2a23', 'on-s4': '#f6efd6', ...villa, w0: '#2f403a' },
  },
  {
    id: 'station',
    name: 'Station',
    light: { bg: '#eef1f6', ink: '#1b2342', muted: '#4b5474', line: '#b9c1d4', brand: '#74192a', 'on-brand': '#ffffff', surface: '#ffffff', error: '#a3200f', rim: '#ffffff', s1: '#f6cfd5', s2: '#86c796', s3: '#c3d0e5', s4: '#74192a', 'on-s4': '#ffeeda', ...station },
    dark: { bg: '#12162a', ink: '#eef1fb', muted: '#aeb6d0', line: '#3d4666', brand: '#ffa9b6', 'on-brand': '#3d0713', surface: '#1c2240', error: '#ffb1a8', rim: '#ffffff', s1: '#43202a', s2: '#163c25', s3: '#243252', s4: '#4a0d19', 'on-s4': '#ffeeda', ...station, w0: '#323a5c' },
  },
  {
    id: 'school',
    name: 'School',
    light: { bg: '#f6f2f8', ink: '#311038', muted: '#5f4766', line: '#cdbfd3', brand: '#5b2286', 'on-brand': '#ffffff', surface: '#ffffff', error: '#a3200f', rim: '#ffffff', s1: '#d6eaa6', s2: '#f3a3c3', s3: '#e2dff2', s4: '#173a6b', 'on-s4': '#fdf3da', ...school },
    dark: { bg: '#1c1022', ink: '#f7eefa', muted: '#c6b0cd', line: '#523a5b', brand: '#d5b0f5', 'on-brand': '#2b0c43', surface: '#2a1a32', error: '#ffb1a8', rim: '#ffffff', s1: '#2c3d12', s2: '#5e1c3b', s3: '#332b52', s4: '#0f2747', 'on-s4': '#fdf3da', ...school, w0: '#46314f' },
  },
];

export const site = {
  name: 'Reveal',
  title: 'Reveal: restorers of old rooms website template',
  description: 'A free one-page website template for restorers of old rooms: scrape through six layers of paint and wallpaper, see rooms before and after, and work out days and price for your wall.',
  lang: 'en',
  key: 'reveal-look',
  palette: 'villa',
  palettes,
  swatch: ['w2', 'w1', 'w5'],
  nav: [
    { href: '#wall', label: 'Scrape' },
    { href: '#rooms', label: 'Rooms' },
    { href: '#sum', label: 'Days and price' },
    { href: '#self', label: 'Look yourself' },
    { href: '#people', label: 'Us' },
  ],
  layers: [
    { year: '1998', text: 'Blue, put on with a sponge. Everybody did it that summer.' },
    { year: '1974', text: 'Wallpaper with circles. Nobody has ever asked us to put it back. One day somebody will.' },
    { year: '1952', text: 'Sprigs on a thin ground. The paper is made of old newspaper, we have read some of it.' },
    { year: '1936', text: 'Stripes, a zigzag and very steady hands.' },
    { year: '1891', text: 'The first paint in this room: garlands, done freehand. One leaf has a fingerprint in it.' },
  ],
  rooms: [
    { id: 'hall', name: 'A hall in Weir Street', text: 'Five coats of white and one flat door. Behind the door lining we found the old handle, painted over twice.', time: '7 weeks' },
    { id: 'station', name: 'Waiting room, Lower Tarn', text: 'The clock had been in the cellar since 1969. The benches were in the pub opposite.', time: '11 weeks' },
    { id: 'kitchen', name: 'A kitchen at the mill', text: 'The tiles were under plasterboard. Four were missing, and a potter in the next village made them again.', time: '5 weeks' },
  ],
  /* Hours of one person and the price of an hour. */
  work: { rate: 54, base: 1.2, layer: 0.9, paper: 0.7, sample: 5, retouch: 2.4 },
  steps: [
    { title: 'Look for a quiet corner', text: 'Behind a radiator, inside a cupboard or above a door lining nobody has sanded. A piece as big as a stamp is enough.' },
    { title: 'Do not sand it', text: 'Paint from before the 1980s can contain lead. Keep it damp, wear gloves and keep children and food away. If you are not sure, have it tested first.' },
    { title: 'Go down in steps', text: 'Use a new scalpel, hold it flat, and leave a finger of every layer standing. It looks like a small staircase.' },
    { title: 'Take a photo with a ruler', text: 'And a sheet of white paper beside it, so that we can read the colours. Then send it to us.' },
  ],
  people: [
    { name: 'Hanne Brook', text: 'Uncovers. Eleven years on ceilings, so she looks at yours before she says hello.' },
    { name: 'Piet Alder', text: 'Mixes colour from chalk, glue and pigment. Tests it on his own kitchen.' },
    { name: 'Noor Salim', text: 'Finds the papers: old bills, photos, the name of the first painter.' },
  ],
  phone: '+00 000 000 040',
  email: 'wall@example.com',
  address: ['Reveal', 'Back building, 12 Chalk Yard', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
