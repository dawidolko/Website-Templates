/*
 * The one file to edit first: name, menu, the questions of the key, rules and colours. The animals are in lib/animals.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (night -> --night).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'lamp',
    name: 'Red lamp',
    light: { bg: '#f3f4f6', surface: '#ffffff', ink: '#260a10', muted: '#685056', line: '#cfc3c6', night: '#470a16', deep: '#2b050c', glow: '#a3182c', 'on-night': '#ffe9e6', brand: '#a3142a', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#1c1013', surface: '#2a1a1e', ink: '#fbeceb', muted: '#cbaeb1', line: '#5a3d43', night: '#38070f', deep: '#1c0307', glow: '#8a1325', 'on-night': '#ffe9e6', brand: '#ff9d94', 'on-brand': '#38070f', error: '#ffb0b8' },
  },
  {
    id: 'moon',
    name: 'Blue moon',
    light: { bg: '#f1f4f7', surface: '#ffffff', ink: '#0b1c30', muted: '#4c5c70', line: '#c3ccd8', night: '#12325a', deep: '#081a33', glow: '#3e74b5', 'on-night': '#e6f0ff', brand: '#1a559c', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#0d1722', surface: '#182635', ink: '#e7eff9', muted: '#a8b8cb', line: '#384c62', night: '#0d2442', deep: '#050f1f', glow: '#2f5f99', 'on-night': '#e6f0ff', brand: '#93c4ff', 'on-brand': '#08203c', error: '#ffb0b8' },
  },
  {
    id: 'leaf',
    name: 'Wet leaf',
    light: { bg: '#f1f5ef', surface: '#ffffff', ink: '#10231a', muted: '#4a5f54', line: '#c2d0c5', night: '#15402f', deep: '#082218', glow: '#3f8a52', 'on-night': '#e7f7ea', brand: '#1c6a41', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#101b15', surface: '#1b2a22', ink: '#e8f4ec', muted: '#a9bfb1', line: '#3a5045', night: '#0f3022', deep: '#04140d', glow: '#2f6f41', 'on-night': '#e7f7ea', brand: '#8fdc9f', 'on-brand': '#08291a', error: '#ffb0b8' },
  },
];

export const site = {
  name: 'Night House',
  title: 'Night House: whose eyes are these?',
  description: 'A free website template for a handbook or a small zoo: five questions tell nine pairs of eyes apart, with a page for each animal, notes in the margin and a table to sort.',
  lang: 'en',
  key: 'night-house-look',
  palette: 'lamp',
  palettes,
  swatch: ['night', 'glow', 'bg'],
  nav: [
    { href: '/index.html', label: 'Whose eyes?' },
    { href: '/index.html#table', label: 'Side by side' },
    { href: '/house.html', label: 'In the house' },
  ],
  questions: [
    { id: 'skin', ask: 'It is covered in', answers: [['fur', 'fur'], ['scales', 'scales']] },
    { id: 'tail', ask: 'Its tail is', answers: [['stump', 'missing, or a stump'], ['thin', 'long and thin'], ['bushy', 'long and bushy'], ['fat', 'thick with fat']] },
    { id: 'gait', ask: 'It', answers: [['creeps', 'creeps, slowly'], ['leaps', 'leaps'], ['climbs', 'walks and climbs']] },
    { id: 'size', ask: 'In the hand it is', answers: [['light', 'lighter than a big orange'], ['heavy', 'heavier']] },
    { id: 'home', ask: 'Its family lives in', answers: [['africa', 'mainland Africa'], ['madagascar', 'Madagascar'], ['asia', 'Asia'], ['america', 'North America']] },
  ],
  rules: [
    { title: 'Night starts at ten in the morning', text: 'We turn the day round. The lamps are bright while you sleep, and at ten they go down to red. For the animals the evening begins, and they get up.' },
    { title: 'Why the light is red', text: 'Most of our animals see red light poorly or not at all. You can watch them, and they think that it is dark.' },
    { title: 'What stays in your pocket', text: 'Phones, torches, watches that light up. One white flash and nobody comes out for the next half hour.' },
  ],
  hours: [
    { time: '10:00', text: 'The lamps go down. The bushbabies are first, always.' },
    { time: '11:30', text: 'Aye-aye gets a log with something in it. Listen for the tapping.' },
    { time: '14:00', text: 'Crickets for the tarsiers. Look up, not down.' },
    { time: '16:30', text: 'Quiet round for people who do not like crowds, eight at a time.' },
    { time: '18:00', text: 'Lamps up. The house goes to bed.' },
  ],
  eyes: [
    { from: 0, text: 'You see the lamp and nothing else. Stand still and hold the rail.' },
    { from: 2, text: 'The edges of the glass appear. Something moved, or you think so.' },
    { from: 6, text: 'You can tell branches from tails. Do not point yet.' },
    { from: 12, text: 'Eyes, everywhere. They have been looking at you for twelve minutes.' },
    { from: 20, text: 'Now you see almost as much as you ever will. Go round again: it is another house.' },
  ],
  address: ['Night House', 'Back of the old orangery', '00-000 Sample Town'],
  email: 'keeper@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
