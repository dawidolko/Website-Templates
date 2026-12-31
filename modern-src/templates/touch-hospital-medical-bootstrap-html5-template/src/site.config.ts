/*
 * The one file to edit first: the floors with their animals, wards, hours, texts and colours.
 * Everything here is sample content. A floor has a light and a deep colour; the dark theme swaps them.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'steel',
    name: 'Steel and navy',
    light: { bg: '#f3f6f8', surface: '#ffffff', ink: '#14213d', muted: '#4b5872', line: '#b9c4d0', brand: '#14213d', 'on-brand': '#ffffff', accent: '#ffb07a', 'on-accent': '#14213d', steel: '#d3dbe2', edge: '#8a99a8', error: '#a51233' },
    dark: { bg: '#0d1626', surface: '#1a2740', ink: '#eef3fa', muted: '#aebcd2', line: '#3d4f6e', brand: '#ffb07a', 'on-brand': '#331300', accent: '#ffb07a', 'on-accent': '#331300', steel: '#2a3950', edge: '#5a6d8a', error: '#ffb1bd' },
  },
  {
    id: 'forest',
    name: 'Porcelain and forest',
    light: { bg: '#eef7f2', surface: '#ffffff', ink: '#0c3326', muted: '#40604f', line: '#abcabb', brand: '#0c3326', 'on-brand': '#ffffff', accent: '#ffe27a', 'on-accent': '#0c3326', steel: '#cbe0d6', edge: '#7da593', error: '#a01230' },
    dark: { bg: '#08201a', surface: '#13352b', ink: '#eaf7f0', muted: '#a5c9b8', line: '#30594a', brand: '#ffe27a', 'on-brand': '#2f2300', accent: '#ffe27a', 'on-accent': '#2f2300', steel: '#1f463a', edge: '#4d7d6c', error: '#ffb3bb' },
  },
  {
    id: 'berry',
    name: 'Tile and berry',
    light: { bg: '#fbf0f4', surface: '#ffffff', ink: '#46102f', muted: '#724a5f', line: '#dcb5c6', brand: '#46102f', 'on-brand': '#ffffff', accent: '#a5e39a', 'on-accent': '#0b2f14', steel: '#ecd3de', edge: '#b58a9d', error: '#a01230' },
    dark: { bg: '#270a1a', surface: '#3d162b', ink: '#fdeef4', muted: '#dcb3c5', line: '#6b3a52', brand: '#a5e39a', 'on-brand': '#0b2f14', accent: '#a5e39a', 'on-accent': '#0b2f14', steel: '#4d2238', edge: '#855a6e', error: '#ffb7c3' },
  },
];

/* visit: hours of the day when guests may come, weekdays and weekend. words: what the search listens to. */
export const floors = [
  { id: 'swift', level: 6, animal: 'Swift', name: 'Roof garden', light: '#a6dcff', deep: '#0d4f86', text: 'Benches, tomatoes in tubs and the best view of the car park. Patients may come up in slippers.', line: 160, visit: [[8, 20], [8, 20]], children: true, guests: 20, words: 'air garden sun terrace view walk smoke bench' },
  { id: 'duck', level: 5, animal: 'Duck', name: 'Mothers and babies', light: '#ffe27a', deep: '#7a4a00', text: 'Eleven rooms. The babies stay with their mothers, and one more person may sleep in the armchair.', line: 150, visit: [[14, 19], [11, 19]], children: true, guests: 2, words: 'birth baby pregnant midwife maternity newborn mother' },
  { id: 'whale', level: 4, animal: 'Whale', name: 'Heart and lungs', light: '#8fb9ff', deep: '#123a94', text: 'It is quiet here and that is on purpose. Please switch your phone to silent at the glass door.', line: 140, visit: [[15, 18], [13, 18]], children: false, guests: 2, words: 'heart lungs breath chest pressure asthma cough pulse' },
  { id: 'flamingo', level: 3, animal: 'Flamingo', name: 'Bones and joints', light: '#ffb3cb', deep: '#a01251', text: 'Hips, knees, ankles. Everybody here is learning to stand on one leg for a while.', line: 130, visit: [[13, 19], [11, 19]], children: true, guests: 3, words: 'bone knee hip leg arm broken plaster crutch joint back ankle fracture' },
  { id: 'fox', level: 2, animal: 'Fox', name: 'Children', light: '#ffb07a', deep: '#9a3403', text: 'One parent stays day and night, that is not a visit. The playroom is behind the orange door.', line: 120, visit: [[9, 19], [9, 19]], children: true, guests: 3, words: 'child children kid school toy parent playroom paediatric' },
  { id: 'octopus', level: 1, animal: 'Octopus', name: 'Operations', light: '#cdbcff', deep: '#4f22a8', text: 'You come in the morning and most people sleep at home the same night. Somebody has to pick you up.', line: 110, visit: [[16, 18], [14, 16]], children: false, guests: 1, words: 'operation surgery anaesthetic day clinic appendix stitches cut' },
  { id: 'frog', level: 0, animal: 'Frog', name: 'Way in', light: '#a5e39a', deep: '#14602a', text: 'The desk, the café, the chemist and the emergency room. If you are lost, come back to the frog.', line: 100, visit: [[6, 22], [6, 22]], children: true, guests: 9, words: 'emergency desk reception entrance cafe coffee chemist pharmacy lost toilet' },
  { id: 'owl', level: -1, animal: 'Owl', name: 'Pictures and blood', light: '#b9c6d3', deep: '#2e3d4e', text: 'X-ray, scans and the laboratory. No windows, so the clocks are extra large.', line: 90, visit: [[7, 19], [8, 12]], children: true, guests: 1, words: 'xray x-ray scan mri ultrasound blood laboratory lab test picture' },
];
export const start = 'fox';

export type Floor = (typeof floors)[number];
export const sign = (level: number) => String(level).replace('-', '−');
export const spoken = (level: number) => (level < 0 ? `minus ${-level}` : level === 0 ? 'ground' : String(level));
export const clock = (hour: number) => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;

export const desk = [
  ['Where do I leave the car?', 'Behind the building, first hour free. The spaces by the door are for people who cannot walk far.'],
  ['Can I bring food?', 'Yes, except to the whale and the octopus. Ask at the ward before you share it with a neighbour.'],
  ['Flowers?', 'Everywhere but the whale. We have vases, we are proud of them, please bring them back.'],
  ['May I stay overnight?', 'With a child, always. With a new mother, one person. Otherwise talk to the ward.'],
];

export const pack = [
  { id: 'papers', name: 'Papers', items: ['Identity card', 'Insurance card', 'Referral letter', 'List of your medicines with doses', 'A phone number of somebody close'] },
  { id: 'wear', name: 'To wear', items: ['Slippers with a closed heel', 'Something loose with buttons', 'A warm layer for the corridor', 'Socks, more than you think'] },
  { id: 'wash', name: 'To wash', items: ['Toothbrush', 'Towel', 'Glasses, and the case', 'Earplugs for a snoring neighbour'] },
  { id: 'mind', name: 'For the head', items: ['Charger with a long cable', 'A book that is not about hospitals', 'Pen and paper for questions'] },
];

export const day = [
  ['6:30', 'Light on', 'Temperature, pressure, good morning.'],
  ['8:00', 'Breakfast', 'Tea is in the corridor all day.'],
  ['9:30', 'The round', 'The doctors come to you. This is the moment for your list of questions.'],
  ['12:30', 'Dinner', 'Yes, that early. Keep the apple.'],
  ['15:00', 'Visitors', 'Each ward has its own hours.'],
  ['18:00', 'Supper', 'Small. Something from home is allowed on most wards.'],
  ['22:00', 'Quiet', 'The light by your bed stays yours.'],
];

export const site = {
  name: 'Touch Hospital',
  title: 'Touch Hospital: every floor has an animal',
  description: 'Press a floor and the doors open: wards, visiting hours, a packing list and the way in. A free hospital website template.',
  lang: 'en',
  key: 'touch-look',
  palette: 'steel',
  palettes,
  swatch: ['steel', 'brand', 'accent'],
  nav: [
    { href: '/wards.html', label: 'Wards' },
    { href: '/visiting.html', label: 'Visiting' },
    { href: '/stay.html', label: 'Staying here' },
    { href: '/contact.html', label: 'Contact' },
  ],
  address: ['1 Sample Hill', '00-000 Sample Town'],
  email: 'desk@example.com',
  phone: '+00 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
