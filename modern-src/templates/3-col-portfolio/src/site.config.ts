/*
 * The one file to edit first: the designer, the nine papers with their colours, the CV and the wall behind them.
 * The drawings of the papers are in lib/patterns.ts. Colours of a paper: ground, first, second, third.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'plaster',
    name: 'Green plaster',
    light: { bg: '#cfe5dc', surface: '#ffffff', ink: '#10302d', muted: '#35544f', line: '#8fb8aa', brand: '#14433f', 'on-brand': '#ffffff', rail: '#14433f', floor: '#c08a5c', floor2: '#a87349', wood: '#5b3826', error: '#a30f19' },
    dark: { bg: '#12302c', surface: '#1c433e', ink: '#eaf7f2', muted: '#b0d0c6', line: '#3f6c63', brand: '#f4c537', 'on-brand': '#1d2a10', rail: '#8fc4b2', floor: '#6b4a30', floor2: '#5a3d27', wood: '#2f1c12', error: '#ffb3b0' },
  },
  {
    id: 'blush',
    name: 'Pink plaster',
    light: { bg: '#f9cdd2', surface: '#ffffff', ink: '#3a1020', muted: '#6b3a4a', line: '#dc98a4', brand: '#8a1f3f', 'on-brand': '#ffffff', rail: '#8a1f3f', floor: '#b98263', floor2: '#a06d50', wood: '#4a2320', error: '#a30f19' },
    dark: { bg: '#431a28', surface: '#5b2738', ink: '#fff0f2', muted: '#edbcc6', line: '#8a485c', brand: '#ffb3c1', 'on-brand': '#3f0c1c', rail: '#f0a3b2', floor: '#6d4636', floor2: '#5b392b', wood: '#28100f', error: '#ffc2be' },
  },
  {
    id: 'chalk',
    name: 'White wall',
    light: { bg: '#ffffff', surface: '#e9eefc', ink: '#141c3a', muted: '#4a5375', line: '#b9c4e8', brand: '#2a46b8', 'on-brand': '#ffffff', rail: '#141c3a', floor: '#c9b59c', floor2: '#b7a188', wood: '#39312c', error: '#a30f19' },
    dark: { bg: '#161d36', surface: '#232d50', ink: '#eff2ff', muted: '#b5c0e6', line: '#45538a', brand: '#a9bbff', 'on-brand': '#0e1844', rail: '#c3cdf5', floor: '#5d5348', floor2: '#4d443b', wood: '#14100d', error: '#ffb3b0' },
  },
];

export interface Way { name: string; colors: [string, string, string, string] }
export interface Paper { id: string; name: string; kind: string; column: number; year: number; repeat: number; text: string; story: string; ways: Way[] }

export const site = {
  name: 'Three Rolls',
  title: 'Three Rolls: wallpaper designer portfolio template',
  description: 'The portfolio of a wallpaper designer: three rolls on a rail, nine patterns, a wall to try them on and the number of rolls you need.',
  lang: 'en',
  key: 'rolls-look',
  palette: 'plaster',
  palettes,
  swatch: ['bg', 'rail', 'floor'],
  nav: [
    { href: '/index.html', label: 'Rolls' },
    { href: '/ada.html', label: 'Ada Kolm' },
    { href: '/order.html', label: 'Order' },
  ],
  kinds: ['Plants', 'Animals', 'Shapes'],
  price: 68,
  roll: { width: 53, length: 1005 },
  papers: [
    { id: 'lemon', name: 'Lemon Weather', kind: 'Plants', column: 0, year: 2026, repeat: 53, text: 'For kitchens that face north.', story: 'Drawn in February, with one real lemon on the table. By the end of the week it was tea.', ways: [{ name: 'Noon', colors: ['#2f7f73', '#f6cf3f', '#bfe0a8', '#ffffff'] }, { name: 'Milk', colors: ['#f3f6ee', '#f2c12e', '#5d9a58', '#f08a78'] }, { name: 'Late', colors: ['#24305e', '#f3d65b', '#6f8fd0', '#f4b6c2'] }] },
    { id: 'radish', name: 'Radish Parade', kind: 'Plants', column: 1, year: 2024, repeat: 43, text: 'Up, down, up, down, like people on an escalator.', story: 'Made for a canteen. The cook wanted carrots and was talked round.', ways: [{ name: 'Market', colors: ['#fbd3d8', '#d42a55', '#3f8a55', '#ffffff'] }, { name: 'Cellar', colors: ['#33414a', '#ef7a94', '#8fc09a', '#f6ecef'] }, { name: 'Salt', colors: ['#e9f0f4', '#7a3fa0', '#5b9c7c', '#ffffff'] }] },
    { id: 'tulip', name: 'Tulip Queue', kind: 'Plants', column: 2, year: 2025, repeat: 64, text: 'A narrow bed, seen from the side.', story: 'The leaves lean to the window. If your window is on the left, tell me, and I turn the print around.', ways: [{ name: 'April', colors: ['#f6e36a', '#e2472f', '#2f7a57', '#f59db0'] }, { name: 'Shade', colors: ['#1f4a44', '#f29a86', '#6fae8c', '#f7d9c9'] }, { name: 'Bulb', colors: ['#f1ecf8', '#8c4fc0', '#4c9a78', '#f2b13c'] }] },
    { id: 'heron', name: 'Heron, Waiting', kind: 'Animals', column: 0, year: 2025, repeat: 64, text: 'For halls. He has time, you do not.', story: 'I drew him from a bridge for eleven mornings. He was better at it than I was.', ways: [{ name: 'Fog', colors: ['#bcd3e0', '#ffffff', '#4e7d8f', '#e8743b'] }, { name: 'Dusk', colors: ['#2c2f57', '#e9e4f7', '#7a7fc0', '#f7a9a0'] }, { name: 'Pond', colors: ['#3d7a5c', '#f2f7e6', '#a9d19a', '#f5cf4a'] }] },
    { id: 'cat', name: 'Nine Naps', kind: 'Animals', column: 1, year: 2023, repeat: 32, text: 'One cat, asleep in a grid.', story: 'A bedroom paper. Count them, and you will not get to nine.', ways: [{ name: 'Cushion', colors: ['#f3a98f', '#3a2a35', '#6d5262', '#fff2dd'] }, { name: 'Ginger', colors: ['#3f6f8f', '#f0a24a', '#c7742a', '#e6f0f5'] }, { name: 'Snow', colors: ['#dcd7ef', '#ffffff', '#b9b0dc', '#e4577a'] }] },
    { id: 'fish', name: 'Rush Hour', kind: 'Animals', column: 2, year: 2024, repeat: 32, text: 'Two directions, no collisions.', story: 'For a bathroom of three square metres. It looks like more when something is moving.', ways: [{ name: 'Bay', colors: ['#19608a', '#9fdcea', '#f7f3d8', '#f7885c'] }, { name: 'Tin', colors: ['#e8edf0', '#6d8797', '#c5d2da', '#d3323c'] }, { name: 'Reef', colors: ['#f79a86', '#20496b', '#fbe08a', '#ffffff'] }] },
    { id: 'stair', name: 'Take the Stairs', kind: 'Shapes', column: 0, year: 2022, repeat: 26, text: 'Goes up from the left, down from the right.', story: 'The first one I printed myself, by hand, in a stairwell, for that stairwell.', ways: [{ name: 'Brick', colors: ['#f7e7ef', '#e0506e', '#2f5aa8', '#f4c537'] }, { name: 'Tile', colors: ['#dff0ee', '#218a86', '#f2a33c', '#174a52'] }, { name: 'Night', colors: ['#20243f', '#6c78d8', '#f08fb0', '#f6e08a'] }] },
    { id: 'wave', name: 'Every Ninth Wave', kind: 'Shapes', column: 1, year: 2025, repeat: 21, text: 'An old Japanese idea, counted out again.', story: 'Overlapping circles are much older than wallpaper. Mine have one ring too many, on purpose.', ways: [{ name: 'Harbour', colors: ['#f4f8f4', '#1f7a83', '#8fcdc4', '#f5b83d'] }, { name: 'Coral', colors: ['#fff3ee', '#e85d4e', '#f8b9a5', '#3f62a8'] }, { name: 'Ink', colors: ['#cfd6e4', '#20294a', '#7f8dba', '#ffffff'] }] },
    { id: 'umbrella', name: 'Ten Past Rain', kind: 'Shapes', column: 2, year: 2026, repeat: 53, text: 'Everybody bought the same two umbrellas.', story: 'Seen from the third floor of the tax office. A good day, all in all.', ways: [{ name: 'Street', colors: ['#f0b83a', '#2a3f7a', '#e4553f', '#fff7e0'] }, { name: 'Drizzle', colors: ['#c3d2dd', '#37536b', '#f2f5f7', '#d9466a'] }, { name: 'Evening', colors: ['#402a55', '#f28ea6', '#7cc0c4', '#f6dd8a'] }] },
  ] as Paper[],
  cv: {
    lead: 'Pattern designer for walls, now and then for tiles and lorries.',
    work: [
      { from: '2022', to: 'today', title: 'Three Rolls, own studio', text: 'Nine papers so far. Printed in runs of sixty rolls, no more until they are gone.' },
      { from: '2017', to: '2022', title: 'Pattern designer, Tapeta Works', text: 'Repeats, colourways and the talk with the printer at six in the morning.' },
      { from: '2014', to: '2017', title: 'Screen printer, Studio Rakel', text: 'Learned to see two millimetres from three metres.' },
    ],
    school: [{ from: '2009', to: '2014', title: 'Textile design, MA', text: 'Sample School of Applied Arts' }],
    skills: ['Repeats: straight, half drop, brick', 'Screen print and digital print', 'Colour matching by eye and by number', 'Hanging it herself, up to 3.20 metres'],
    shown: ['Walls Want Something, group show, 2025', 'Nine Naps, a hotel corridor of 40 metres, 2023'],
  },
  address: ['Three Rolls', 'Paste Street 9, second floor', '00-000 Sample Town'],
  email: 'ada@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
