/*
 * The one file to edit first: the shop, the twelve slides in the tray, the prices and the colours.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'avocado',
    name: 'Avocado',
    light: { bg: '#4a6420', paper: '#567329', surface: '#f1f6df', 'on-surface': '#1c260a', ink: '#ffffff', muted: '#e3efc4', line: '#87a552', brand: '#f3ff9e', 'on-brand': '#1f2b0b', tray: '#1c2016', tray2: '#33392a', error: '#a3000f' },
    dark: { bg: '#1c280b', paper: '#243310', surface: '#2c3b16', 'on-surface': '#f0f7dc', ink: '#f0f7dc', muted: '#bccd97', line: '#566c2c', brand: '#dcef7f', 'on-brand': '#1c280b', tray: '#0a0d05', tray2: '#232a16', error: '#ffb9b0' },
  },
  {
    id: 'duck',
    name: 'Duck blue',
    light: { bg: '#0d5f72', paper: '#127086', surface: '#e0f3f7', 'on-surface': '#06262e', ink: '#ffffff', muted: '#c9ecf4', line: '#4c9db0', brand: '#ffd3e4', 'on-brand': '#0a3a46', tray: '#161a1c', tray2: '#2e3639', error: '#a3000f' },
    dark: { bg: '#062a33', paper: '#0a3641', surface: '#0e4250', 'on-surface': '#e2f5f9', ink: '#e2f5f9', muted: '#9ccbd7', line: '#2c6e7e', brand: '#ffb9d3', 'on-brand': '#3b0a20', tray: '#030f12', tray2: '#17323a', error: '#ffb9b0' },
  },
  {
    id: 'plum',
    name: 'Plum',
    light: { bg: '#7a2355', paper: '#8b2d63', surface: '#fbe6f0', 'on-surface': '#33091f', ink: '#ffffff', muted: '#ffd6e8', line: '#b9628f', brand: '#c9f2dc', 'on-brand': '#3a0a25', tray: '#1b1519', tray2: '#382c34', error: '#a3000f' },
    dark: { bg: '#350c24', paper: '#43112f', surface: '#52183a', 'on-surface': '#ffe8f2', ink: '#ffe8f2', muted: '#e5a9c6', line: '#8c3f67', brand: '#a9e8c8', 'on-brand': '#0c3322', tray: '#14040d', tray2: '#3a1a2b', error: '#ffc0b8' },
  },
];

export interface Slide { id: string; note: string; alt: string }

export const site = {
  name: 'Full Tray',
  title: 'Full Tray: slide scanning shop template',
  description: 'A shop that scans old slides and gives them their colours back. With a projector to try: turn the tray, set the focus, compare half and half.',
  lang: 'en',
  key: 'tray-look',
  palette: 'avocado',
  palettes,
  swatch: ['bg', 'brand', 'surface'],
  nav: [
    { href: '/index.html', label: 'Projector' },
    { href: '/cost.html', label: 'What it costs' },
    { href: '/send.html', label: 'Send a box' },
  ],
  slides: [
    { id: 'wing', note: 'Over the sea, window seat', alt: 'The wing of an aeroplane above small white clouds' },
    { id: 'lunch', note: 'Lunch, day 1', alt: 'A table with food in front of palm trees and the sea' },
    { id: 'boat', note: 'Uncle’s idea', alt: 'An empty fishing boat on calm water' },
    { id: 'station', note: 'Change trains here', alt: 'A long red station building with white windows' },
    { id: 'cabin', note: 'Our balcony', alt: 'A carved wooden house high above snowy mountains' },
    { id: 'chapel', note: 'Shut, of course', alt: 'A white chapel with a dome between trees' },
    { id: 'ride', note: 'Three times in a row', alt: 'Red cars of a children’s ride' },
    { id: 'tent', note: 'Look up!', alt: 'A round roof with paper kites hanging from it' },
    { id: 'bridge', note: 'Windy', alt: 'A long bridge of green and white iron' },
    { id: 'path', note: 'Flat tyre, km 14', alt: 'A bicycle on a path by a canal under heavy clouds' },
    { id: 'pier', note: 'Last evening', alt: 'A bicycle on a wooden pier by blue water' },
    { id: 'cat', note: 'Home. She sulked', alt: 'A cat lying in front of a green curtain' },
  ] as Slide[],
  steps: [
    { title: 'Dust', text: 'A soft brush and a puff of air. No liquids, no sleeves of pullovers.' },
    { title: 'Light', text: 'Every slide gets its own exposure. The dark ones get two.' },
    { title: 'Colour', text: 'A person looks at the sky, the grass and somebody’s shirt, then turns the magenta down.' },
    { title: 'Back', text: 'In the same order, in the same tray, with the note on the frame typed into the file.' },
  ],
  kinds: [
    { id: 'trays', name: 'Round trays', each: 80, hint: '80 slides in each' },
    { id: 'boxes', name: 'Small boxes', each: 36, hint: '36 slides in each' },
    { id: 'loose', name: 'Loose slides', each: 1, hint: 'the ones from the drawer' },
  ],
  sizes: [
    { id: 'screen', name: 'For looking at', price: 0.35, mb: 6, text: '2,400 pixels wide, fine for a screen and a small print' },
    { id: 'print', name: 'For printing', price: 0.55, mb: 45, text: '5,400 pixels wide, for prints as wide as your arms' },
  ],
  colour: 0.15,
  address: ['Full Tray', 'Magazine Street 80', '00-000 Sample Town'],
  email: 'slides@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
