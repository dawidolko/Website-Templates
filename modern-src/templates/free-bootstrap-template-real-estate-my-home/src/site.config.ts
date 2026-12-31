/*
 * The one file to edit first: names, texts, the homes with their doors and plans, and the colours.
 * wall and on-wall are the painted street; the colours of the doors belong to the homes, not to the palette.
 */
import type { Palette } from './lib/look';
import type { Plan } from './lib/sun';

const palettes: Palette[] = [
  {
    id: 'bottle',
    name: 'Bottle green',
    light: { bg: '#f0f7f2', surface: '#d9ebdf', ink: '#0d2a22', muted: '#46645a', line: '#0d2a22', brand: '#c01e4e', 'on-brand': '#ffffff', accent: '#ffd44a', 'on-accent': '#0d2a22', error: '#b3122e', wall: '#175546', 'on-wall': '#ffffff', stone: '#f3f6f1', step: '#b9c6bd' },
    dark: { bg: '#081d17', surface: '#12362b', ink: '#e6f5ec', muted: '#a0c2b2', line: '#e6f5ec', brand: '#ff9dbb', 'on-brand': '#3b0a1c', accent: '#ffd44a', 'on-accent': '#0d2a22', error: '#ffb0b8', wall: '#0d382d', 'on-wall': '#ffffff', stone: '#a9bab0', step: '#62766b' },
  },
  {
    id: 'harbour',
    name: 'Harbour blue',
    light: { bg: '#f1f6ff', surface: '#d8e5ff', ink: '#0b1c4a', muted: '#46587f', line: '#0b1c4a', brand: '#14318f', 'on-brand': '#ffffff', accent: '#ffb93b', 'on-accent': '#0b1c4a', error: '#b3122e', wall: '#2c56c9', 'on-wall': '#ffffff', stone: '#f4f7ff', step: '#b8c4de' },
    dark: { bg: '#070f2b', surface: '#142150', ink: '#e8eeff', muted: '#a6b5e0', line: '#e8eeff', brand: '#9dbbff', 'on-brand': '#07143d', accent: '#ffb93b', 'on-accent': '#0b1c4a', error: '#ffb0b8', wall: '#1b3484', 'on-wall': '#ffffff', stone: '#aab6d3', step: '#5f6d92' },
  },
  {
    id: 'plum',
    name: 'Plum',
    light: { bg: '#fcf2f8', surface: '#f5dcea', ink: '#38082a', muted: '#74475f', line: '#38082a', brand: '#0f5c57', 'on-brand': '#ffffff', accent: '#ffcf4a', 'on-accent': '#38082a', error: '#a80f2c', wall: '#7c1f56', 'on-wall': '#ffffff', stone: '#fdf5f9', step: '#d3b9c8' },
    dark: { bg: '#21051a', surface: '#3e1130', ink: '#ffeaf5', muted: '#d7a6c2', line: '#ffeaf5', brand: '#87e3d8', 'on-brand': '#04302c', accent: '#ffcf4a', 'on-accent': '#38082a', error: '#ffb3bd', wall: '#561239', 'on-wall': '#ffffff', stone: '#bfa3b2', step: '#7b5b6c' },
  },
];

export type Panels = 'four' | 'two' | 'boards' | 'plain';
export type Glass = 'fan' | 'pair' | 'round' | 'strip';
export type Knock = 'ring' | 'hand' | 'bell' | 'fish';
export interface Door { color: string; panels: Panels; glass: Glass; knock: Knock }
export interface Home { id: string; number: number; street: string; price: number; size: number; floor: string; line: string; text: string; good: string; bad: string; door: Door; plan: Plan }

export const colors = [
  { id: 'rose', name: 'Rose', value: '#ff9dbb' },
  { id: 'sky', name: 'Sky', value: '#86c9f7' },
  { id: 'yolk', name: 'Yolk', value: '#ffca3a' },
  { id: 'poppy', name: 'Poppy', value: '#e0402f' },
  { id: 'night', name: 'Night', value: '#22307a' },
  { id: 'lilac', name: 'Lilac', value: '#bda6f5' },
  { id: 'milk', name: 'Milk', value: '#f7f7f2' },
  { id: 'mint', name: 'Mint', value: '#9fe3bf' },
];
export const panelNames: [Panels, string][] = [['four', 'Four panels'], ['two', 'Two panels'], ['boards', 'Boards'], ['plain', 'Plain']];
export const glassNames: [Glass, string][] = [['fan', 'Fan above'], ['pair', 'Two panes'], ['round', 'Porthole'], ['strip', 'A strip']];
export const knockNames: [Knock, string][] = [['ring', 'Ring'], ['hand', 'Hand'], ['bell', 'Bell'], ['fish', 'Fish']];

export const homes: Home[] = [
  {
    id: 'door-3', number: 3, street: 'Lower Quay', price: 246000, size: 63, floor: 'Ground floor', line: 'Breakfast in the sun, work in the shade.',
    text: 'Two rooms and a kitchen that looks east. The bench in front of the house belongs to the flat, the cat on it does not.',
    good: 'The kitchen is warm at seven in the morning.', bad: 'The bin lorry comes on Tuesday at six.',
    door: { color: '#ff9dbb', panels: 'four', glass: 'fan', knock: 'ring' },
    plan: { w: 9, h: 7, rooms: [{ name: 'Bedroom', x: 0, y: 0, w: 4, h: 3 }, { name: 'Bath', x: 4, y: 0, w: 2, h: 3 }, { name: 'Kitchen', x: 6, y: 0, w: 3, h: 4 }, { name: 'Living room', x: 0, y: 3, w: 6, h: 4 }, { name: 'Hall', x: 6, y: 4, w: 3, h: 3 }], panes: [{ room: 0, side: 'n', a: 1, b: 2.6 }, { room: 2, side: 'e', a: 0.8, b: 3, tall: true }, { room: 3, side: 's', a: 1, b: 2.4 }, { room: 3, side: 's', a: 3.4, b: 4.8 }, { room: 0, side: 'w', a: 1, b: 2 }], gaps: ['M7 7h1.100', 'M6 5v1', 'M6.800 4h1', 'M2.500 3h.9', 'M4.600 3h.8'] },
  },
  {
    id: 'door-7', number: 7, street: 'Lower Quay', price: 318000, size: 80, floor: 'First floor', line: 'Three windows to the south, one after the other.',
    text: 'The long room was a sail loft. The floor remembers it: look for the marks by the third window.',
    good: 'In December the sun reaches the back wall.', bad: 'In June it does, too. There are shutters.',
    door: { color: '#86c9f7', panels: 'two', glass: 'pair', knock: 'fish' },
    plan: { w: 10, h: 8, rooms: [{ name: 'Living room', x: 0, y: 4, w: 10, h: 4 }, { name: 'Kitchen', x: 0, y: 0, w: 3.6, h: 4 }, { name: 'Hall', x: 3.6, y: 0, w: 2, h: 4 }, { name: 'Bedroom', x: 5.6, y: 0, w: 4.4, h: 4 }], panes: [{ room: 0, side: 's', a: 1, b: 2.4, tall: true }, { room: 0, side: 's', a: 4.300, b: 5.700, tall: true }, { room: 0, side: 's', a: 7.600, b: 9, tall: true }, { room: 1, side: 'n', a: 1, b: 2.4 }, { room: 3, side: 'e', a: 1.2, b: 2.800 }], gaps: ['M4.100 0h1', 'M4.100 4h1', 'M3.600 1.600v.9', 'M5.600 1.600v.9'] },
  },
  {
    id: 'door-12', number: 12, street: 'Baker Steps', price: 189000, size: 42, floor: 'Under the roof', line: 'Small, high, and nobody walks above you.',
    text: 'One room with a corner for the bed and a balcony for two chairs. Seventy one steps, we counted.',
    good: 'You see the weather before it arrives.', bad: 'You carry the shopping. All of it.',
    door: { color: '#ffca3a', panels: 'boards', glass: 'round', knock: 'bell' },
    plan: { w: 7, h: 6, rooms: [{ name: 'Room', x: 0, y: 0, w: 5, h: 6 }, { name: 'Bath', x: 5, y: 0, w: 2, h: 2.600 }, { name: 'Hall', x: 5, y: 2.600, w: 2, h: 3.4 }], panes: [{ room: 0, side: 'w', a: 0.8, b: 2.200 }, { room: 0, side: 'w', a: 3.4, b: 5.2, tall: true }, { room: 0, side: 's', a: 1.4, b: 2.8 }], gaps: ['M5 3.600v.9', 'M5.600 2.600h.8', 'M5.500 6h1'] },
  },
  {
    id: 'door-15', number: 15, street: 'Baker Steps', price: 412000, size: 108, floor: 'Two floors', line: 'A house pretending to be a flat.',
    text: 'The front door leads to a stair of its own. Below you cook, above you sleep. The plan shows the lower floor.',
    good: 'A garden of forty square metres, with a pear tree.', bad: 'The pears all come in one week.',
    door: { color: '#e0402f', panels: 'four', glass: 'pair', knock: 'hand' },
    plan: { w: 9, h: 8, rooms: [{ name: 'Kitchen', x: 0, y: 3.4, w: 5, h: 4.600 }, { name: 'Living room', x: 5, y: 3.4, w: 4, h: 4.600 }, { name: 'Study', x: 0, y: 0, w: 3.4, h: 3.4 }, { name: 'Hall', x: 3.4, y: 0, w: 2.6, h: 3.4 }, { name: 'Bath', x: 6, y: 0, w: 3, h: 3.4 }], panes: [{ room: 0, side: 's', a: 0.8, b: 3.600, tall: true }, { room: 0, side: 'w', a: 4.4, b: 6 }, { room: 1, side: 's', a: 5.8, b: 7.200 }, { room: 1, side: 'e', a: 4.200, b: 6.4 }, { room: 2, side: 'n', a: 0.8, b: 2.200 }, { room: 4, side: 'n', a: 7, b: 8 }], gaps: ['M4.200 0h1', 'M3.900 3.4h.9', 'M5 4.4v1.600', 'M3.4 1.300v.9', 'M6 1.300v.9'] },
  },
  {
    id: 'door-22', number: 22, street: 'Mill Row', price: 274000, size: 72, floor: 'Second floor', line: 'Evening sun and a table for eight.',
    text: 'Everything important looks west. The former owner timed dinner by the shadow of the mill chimney.',
    good: 'Supper without a lamp until October.', bad: 'Mornings are grey. Buy good coffee.',
    door: { color: '#22307a', panels: 'plain', glass: 'strip', knock: 'ring' },
    plan: { w: 9, h: 8, rooms: [{ name: 'Living room', x: 0, y: 0, w: 5, h: 5 }, { name: 'Kitchen', x: 0, y: 5, w: 5, h: 3 }, { name: 'Bedroom', x: 5, y: 4, w: 4, h: 4 }, { name: 'Hall', x: 5, y: 1.800, w: 4, h: 2.200 }, { name: 'Bath', x: 5, y: 0, w: 4, h: 1.800 }], panes: [{ room: 0, side: 'w', a: 0.7, b: 2.300, tall: true }, { room: 0, side: 'w', a: 2.900, b: 4.4, tall: true }, { room: 1, side: 'w', a: 5.800, b: 7.200 }, { room: 2, side: 'e', a: 5, b: 6.600 }], gaps: ['M9 2.300v1', 'M5 2.400v1', 'M6.500 4h.9', 'M6.500 1.800h.9', 'M2 5h1.200'] },
  },
  {
    id: 'door-30', number: 30, street: 'Mill Row', price: 355000, size: 90, floor: 'Ground floor', line: 'A shop once. Now a very wide window.',
    text: 'They sold buttons here for ninety years. The drawers stayed: four hundred of them, some with buttons.',
    good: 'The largest window in the street.', bad: 'People look in. You may look back.',
    door: { color: '#bda6f5', panels: 'two', glass: 'fan', knock: 'bell' },
    plan: { w: 10, h: 9, rooms: [{ name: 'Shop room', x: 0, y: 4, w: 7, h: 5 }, { name: 'Hall', x: 7, y: 4, w: 3, h: 5 }, { name: 'Kitchen', x: 0, y: 0, w: 4, h: 4 }, { name: 'Bath', x: 4, y: 0, w: 2, h: 4 }, { name: 'Bedroom', x: 6, y: 0, w: 4, h: 4 }], panes: [{ room: 0, side: 's', a: 0.8, b: 6, tall: true }, { room: 2, side: 'n', a: 1, b: 2.8 }, { room: 2, side: 'w', a: 1, b: 2.4 }, { room: 4, side: 'e', a: 1, b: 2.8 }], gaps: ['M8 9h1.100', 'M7 5.500v1.200', 'M2 4h1', 'M4.500 4h.9', 'M8 4h.9'] },
  },
];

export const coming = [
  { name: 'Rope Walk', when: 'Next spring', homes: 9, state: 'Walls are dry, doors are bare wood', left: 5, text: 'Nine homes in a row, each with its own step. Whoever comes first paints first.' },
  { name: 'The Old Dairy', when: 'Next autumn', homes: 6, state: 'The roof is open', left: 6, text: 'Six flats around a yard that smells of nothing any more. We checked for a year.' },
  { name: 'Signal House', when: 'In two years', homes: 3, state: 'On paper', left: 3, text: 'Three small houses by the closed railway line. The last train was a goods train.' },
];

export const site = {
  name: 'My Home',
  title: 'My Home: knock and see who the sun visits',
  description: 'Six homes behind six doors. Open one, move the sun over the floor plan and see which room is warm at breakfast. For the next street you paint the door yourself.',
  lang: 'en',
  key: 'my-home-look',
  palette: 'bottle',
  palettes,
  swatch: ['wall', 'bg', 'brand'],
  currency: '€',
  nav: [
    { href: '/index.html', label: 'Doors' },
    { href: '/next.html', label: 'Next streets' },
    { href: '/paint.html', label: 'Paint yours' },
    { href: '/contact.html', label: 'Knock' },
  ],
  address: ['1 Lower Quay, the grey door', '00-000 Sample Town'],
  email: 'keys@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
export const money = (value: number) => site.currency + value.toLocaleString('en').replaceAll(',', ' ');
