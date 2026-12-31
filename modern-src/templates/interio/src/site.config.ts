/*
 * The one file to edit first: names, texts, the colours of the fan, papers, prices and the page palettes.
 * The page itself is black and white; wall is the first colour of the fan for a palette, and first names it.
 */
import type { Paint } from './lib/paint';
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'rhubarb',
    name: 'Rhubarb',
    light: { bg: '#ffffff', surface: '#f2f2f4', ink: '#111114', muted: '#55555f', line: '#111114', brand: '#111114', 'on-brand': '#ffffff', accent: '#ff8fa8', 'on-accent': '#111114', error: '#b3122e', wall: '#ff8fa8', 'on-wall': '#000000' },
    dark: { bg: '#131316', surface: '#232328', ink: '#f6f6f8', muted: '#b3b3bd', line: '#f6f6f8', brand: '#f6f6f8', 'on-brand': '#131316', accent: '#ff8fa8', 'on-accent': '#111114', error: '#ffb0b8', wall: '#ff8fa8', 'on-wall': '#000000' },
  },
  {
    id: 'swimming',
    name: 'Swimming pool',
    light: { bg: '#ffffff', surface: '#eef6f7', ink: '#08222b', muted: '#48616a', line: '#08222b', brand: '#08222b', 'on-brand': '#ffffff', accent: '#3cc4cf', 'on-accent': '#08222b', error: '#b3122e', wall: '#3cc4cf', 'on-wall': '#000000' },
    dark: { bg: '#07181e', surface: '#142c34', ink: '#ecf8fa', muted: '#a3bfc7', line: '#ecf8fa', brand: '#ecf8fa', 'on-brand': '#07181e', accent: '#3cc4cf', 'on-accent': '#08222b', error: '#ffb0b8', wall: '#3cc4cf', 'on-wall': '#000000' },
  },
  {
    id: 'taxi',
    name: 'Taxi',
    light: { bg: '#ffffff', surface: '#f5f4ee', ink: '#1a1708', muted: '#5d5844', line: '#1a1708', brand: '#1a1708', 'on-brand': '#ffffff', accent: '#ffc21a', 'on-accent': '#1a1708', error: '#b3122e', wall: '#ffc21a', 'on-wall': '#000000' },
    dark: { bg: '#14120a', surface: '#28251a', ink: '#faf8ee', muted: '#bdb8a2', line: '#faf8ee', brand: '#faf8ee', 'on-brand': '#14120a', accent: '#ffc21a', 'on-accent': '#1a1708', error: '#ffb0b8', wall: '#ffc21a', 'on-wall': '#000000' },
  },
];
export const first: Record<string, string> = { rhubarb: 'rhubarb', swimming: 'pool', taxi: 'taxi' };

export const paints: Paint[] = [
  { id: 'paper', name: 'Second draft', hex: '#f3f1ea', say: 'White, but it has read something.' },
  { id: 'fog', name: 'Ferry in fog', hex: '#cfd6da', say: 'Makes a small room wait.' },
  { id: 'stone', name: 'Kerbstone', hex: '#8f9396', say: 'For people who like their lamps.' },
  { id: 'slate', name: 'School roof', hex: '#4a5560', say: 'Pictures look expensive on it.' },
  { id: 'ink', name: 'Spilled ink', hex: '#1d2233', say: 'The walls step back and are gone.' },
  { id: 'night', name: 'Last tram', hex: '#23398a', say: 'Deep and awake. Good for a hall.' },
  { id: 'letter', name: 'Airmail', hex: '#2f6fe0', say: 'One wall is enough. Truly.' },
  { id: 'sky', name: 'Half past ten', hex: '#83bed9', say: 'A sky with nothing planned.' },
  { id: 'pool', name: 'Shallow end', hex: '#3cc4cf', say: 'You will hum in the bathroom.' },
  { id: 'bottle', name: 'Under the table', hex: '#0f5b57', say: 'Calm, a little secret.' },
  { id: 'fern', name: 'Fern', hex: '#1e8a5a', say: 'Plants disappear in front of it.' },
  { id: 'pea', name: 'Frozen peas', hex: '#8ccf6b', say: 'For kitchens that open to the south.' },
  { id: 'lime', name: 'Tennis', hex: '#d9e64a', say: 'Ten minutes in it are like a coffee.' },
  { id: 'taxi', name: 'Taxi', hex: '#ffc21a', say: 'It stops for everybody.' },
  { id: 'yolk', name: 'Sunday egg', hex: '#ff9f1f', say: 'Skin looks healthy next to it.' },
  { id: 'carrot', name: 'Traffic cone', hex: '#f2611d', say: 'Use it where you do not sleep.' },
  { id: 'red', name: 'The good chair', hex: '#d23a23', say: 'One thing in the room, not the room.' },
  { id: 'brick', name: 'Lighthouse stairs', hex: '#7a2a20', say: 'Warm in winter, serious in summer.' },
  { id: 'cocoa', name: 'Skin on cocoa', hex: '#8a6048', say: 'You either love it or were a child.' },
  { id: 'peach', name: 'Peach stone', hex: '#f7bfa0', say: 'Lamp light, also at noon.' },
  { id: 'rhubarb', name: 'Rhubarb', hex: '#ff8fa8', say: 'Pink for people who say they hate pink.' },
  { id: 'berry', name: 'Jam on a shirt', hex: '#b81e55', say: 'Not to be missed. Not to be washed out.' },
  { id: 'plum', name: 'Theatre seat', hex: '#5b1f4a', say: 'Dinner takes two hours longer.' },
  { id: 'lilac', name: 'Soap', hex: '#c3b1ee', say: 'Clean, soft, and nobody expects it.' },
];

export const papers = [
  { id: 'scales', name: 'Fish on Friday', say: 'Scales that swim upwards.', roll: 46 },
  { id: 'steps', name: 'Back stairs', say: 'Steps that never arrive. Small rooms love them.', roll: 42 },
  { id: 'moons', name: 'Four in the morning', say: 'Half moons, turned by hand.', roll: 48 },
  { id: 'reeds', name: 'Reeds', say: 'Straight lines that are not quite straight.', roll: 39 },
  { id: 'crumbs', name: 'Crumbs', say: 'Hides everything a family does to a wall.', roll: 36 },
  { id: 'tiles', name: 'Bakery floor', say: 'From far away it is grey.', roll: 44 },
];

export const found = [
  { photo: 'redchair', paint: 'red', alt: 'A red chair in front of a grey sofa and a wall of plants', text: 'A waiting room. Forty shades of green and one chair that everybody walks to.' },
  { photo: 'spiral', paint: 'brick', alt: 'A dark red spiral staircase in a brick lighthouse, seen from above', text: 'The stairs of a lighthouse. The paint is there against salt, not for beauty.' },
  { photo: 'stool', paint: 'sky', alt: 'A woven stool with coloured rope in front of a blue wall', text: 'A stool, a wall, noon. The blue is brushed on with a broom.' },
  { photo: 'windows', paint: 'yolk', alt: 'Two arched windows with coloured glass throw light on a dark floor', text: 'Nobody painted the floor. The window does it every afternoon.' },
];

export const questions = [
  { id: 'sun', ask: 'When is the sun in the room?', picks: [['warm', 'Never, or only early'], ['cool', 'All afternoon'], ['quiet', 'I have not noticed']] },
  { id: 'use', ask: 'What happens there most?', picks: [['dark', 'Sleep, films, silence'], ['light', 'Homework, soup, noise'], ['middle', 'People come through']] },
  { id: 'size', ask: 'You enter with a suitcase. You', picks: [['light', 'put it on the bed, there is no other place'], ['middle', 'put it down'], ['dark', 'hear an echo']] },
  { id: 'coat', ask: 'Your winter coat is', picks: [['quiet', 'black, grey, blue'], ['warm', 'red, yellow, orange'], ['cool', 'green or something I made']] },
  { id: 'dare', ask: 'The painter asks if you are sure.', picks: [['quiet', 'No'], ['warm', 'Yes'], ['cool', 'He should begin with the ceiling']] },
];

export const services = [
  { name: 'One colour', price: 60, text: 'We hold the fan to your wall at noon and with the lamp on, and leave you a tin to try.' },
  { name: 'One room', price: 420, text: 'Walls, curtains, one piece to keep, one to give away. With a drawing.' },
  { name: 'A whole flat', price: 1600, text: 'Every door opens to a colour that knows the one before.' },
];

export const site = {
  name: 'Interio',
  title: 'Interio: paint it in your head first',
  description: 'A colour studio with a fan of 24 paints. Hold one to the wall, see it at noon and under a lamp, lay a paper over it and count the tins.',
  lang: 'en',
  key: 'interio-look',
  palette: 'rhubarb',
  palettes,
  swatch: ['wall', 'ink', 'surface'],
  currency: '€',
  nav: [
    { href: '/colours.html', label: 'Colours' },
    { href: '/papers.html', label: 'Papers' },
    { href: '/test.html', label: 'Test' },
    { href: '/tins.html', label: 'Tins' },
    { href: '/contact.html', label: 'Write' },
  ],
  address: ['24 Sample Street, the pink house', '00-000 Sample Town'],
  email: 'fan@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
export const paintOf = (id: string | null | undefined) => paints.find((paint) => paint.id === id);
