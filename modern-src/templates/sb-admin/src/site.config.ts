/*
 * The one file to edit first: name, menu and colours of the panel. Berths, boats, tide and prices
 * are in lib/harbour.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (sea -> --sea).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'chart',
    name: 'Sea chart',
    light: { bg: '#ffffff', surface: '#eef6fa', ink: '#1b2430', muted: '#4d5b69', line: '#b9c9d4', brand: '#a3127c', 'on-brand': '#ffffff', land: '#f6d873', 'on-land': '#1b2430', sea: '#f7fbfd', mid: '#d3e9f5', low: '#9fd0ea', dry: '#b5cf97', boat: '#ffffff', wood: '#6a5a45', error: '#b3122e', bad: '#c81e2c' },
    dark: { bg: '#121c26', surface: '#1b2935', ink: '#edf3f7', muted: '#a9bac7', line: '#3b4f5f', brand: '#ff9ee0', 'on-brand': '#3a0129', land: '#5a4e1f', 'on-land': '#fdf3cf', sea: '#0c141c', mid: '#112c40', low: '#184a68', dry: '#3f5733', boat: '#dfe9ef', wood: '#b39f83', error: '#ffaab0', bad: '#ff6b70' },
  },
  {
    id: 'north',
    name: 'Northern survey',
    light: { bg: '#fafcf9', surface: '#e8efe9', ink: '#14261f', muted: '#48594f', line: '#b6c6bb', brand: '#c22f0c', 'on-brand': '#ffffff', land: '#b9cbbd', 'on-land': '#14261f', sea: '#fbfdfc', mid: '#dcebe9', low: '#a9d2cf', dry: '#d9cf98', boat: '#ffffff', wood: '#55493a', error: '#a81237', bad: '#c81e2c' },
    dark: { bg: '#0f1e19', surface: '#182b24', ink: '#e8f3ec', muted: '#a2b9ad', line: '#35503f', brand: '#ffa37f', 'on-brand': '#3a0f00', land: '#34503f', 'on-land': '#e8f3ec', sea: '#08120f', mid: '#0f2c2c', low: '#17494a', dry: '#5a552c', boat: '#e3ede6', wood: '#b7a78c', error: '#ffaab0', bad: '#ff7a70' },
  },
  {
    id: 'lagoon',
    name: 'Lagoon',
    light: { bg: '#fffdfd', surface: '#f8ecef', ink: '#1a1f4b', muted: '#545884', line: '#d3c4d3', brand: '#1d3fc4', 'on-brand': '#ffffff', land: '#f8b9c0', 'on-land': '#1a1f4b', sea: '#f6fffc', mid: '#cdf2e7', low: '#8addcb', dry: '#f0dc9c', boat: '#ffffff', wood: '#6b4a5a', error: '#a81237', bad: '#c81e2c' },
    dark: { bg: '#151836', surface: '#20244a', ink: '#eef0ff', muted: '#b1b6dd', line: '#444a7d', brand: '#a9bcff', 'on-brand': '#0b1440', land: '#64344c', 'on-land': '#ffe6ea', sea: '#0c0f27', mid: '#103540', low: '#14595a', dry: '#625a34', boat: '#e8ebff', wood: '#c3a3b4', error: '#ffaab8', bad: '#ff7d85' },
  },
];

export const site = {
  name: 'Small Boat Admin',
  description: 'A free admin panel template for a small tidal harbour: a chart with every boat to scale, the tide, berths that fit, a register, dues and a form for boats that come in.',
  lang: 'en',
  key: 'small-boat-look',
  palette: 'chart',
  palettes,
  swatch: ['land', 'low', 'brand'],
  nav: [
    { href: '/index.html', label: 'Harbour' },
    { href: '/boats.html', label: 'Boats' },
    { href: '/arrive.html', label: 'Write in' },
    { href: '/dues.html', label: 'Dues' },
  ],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
