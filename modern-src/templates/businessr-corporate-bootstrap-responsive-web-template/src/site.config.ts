/*
 * The one file to edit first: names, texts, menu, the boxes on the shelf and the colours of the cutting mat.
 * Sizes, board and sample prices are worked out in lib/box.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (mat -> --mat).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'green',
    name: 'Green mat',
    light: { bg: '#f2f5f3', surface: '#ffffff', ink: '#10251e', muted: '#4a5f57', line: '#c3d0ca', mat: '#0d6b52', grid: '#3f8f78', 'on-mat': '#ffffff', box: '#d7af78', side: '#bd925a', print: '#1c1206', brand: '#ffe14d', 'on-brand': '#10251e', error: '#b3122e' },
    dark: { bg: '#0f1b17', surface: '#182923', ink: '#e8f3ee', muted: '#a5bbb2', line: '#33493f', mat: '#0a3a2d', grid: '#1f5a48', 'on-mat': '#eefaf5', box: '#b88f5a', side: '#97713f', print: '#160d03', brand: '#ffe14d', 'on-brand': '#10251e', error: '#ffb0b8' },
  },
  {
    id: 'blue',
    name: 'Blue mat',
    light: { bg: '#f1f4fa', surface: '#ffffff', ink: '#0e1c3a', muted: '#4a5876', line: '#c2cce0', mat: '#1b4aa3', grid: '#4a74c4', 'on-mat': '#ffffff', box: '#f3f1ea', side: '#d3d0c6', print: '#b0122c', brand: '#ffc2d4', 'on-brand': '#0e1c3a', error: '#b3122e' },
    dark: { bg: '#0d1424', surface: '#172138', ink: '#e8eefb', muted: '#a8b5d2', line: '#33415f', mat: '#112b61', grid: '#2a4a8c', 'on-mat': '#eef3ff', box: '#dcd9d0', side: '#b7b3a8', print: '#8f0c22', brand: '#ffc2d4', 'on-brand': '#0e1c3a', error: '#ffb0b8' },
  },
  {
    id: 'black',
    name: 'Black mat',
    light: { bg: '#f4f4f4', surface: '#ffffff', ink: '#1a1a1c', muted: '#565659', line: '#cfcfd2', mat: '#26272b', grid: '#4b4d55', 'on-mat': '#ffffff', box: '#cf9f66', side: '#ae7f49', print: '#1c1206', brand: '#7df0c0', 'on-brand': '#0d2a1f', error: '#b3122e' },
    dark: { bg: '#141416', surface: '#202024', ink: '#f1f1f3', muted: '#b4b4ba', line: '#404048', mat: '#0b0b0d', grid: '#303038', 'on-mat': '#f4f4f6', box: '#b5874f', side: '#916838', print: '#160d03', brand: '#7df0c0', 'on-brand': '#0d2a1f', error: '#ffb0b8' },
  },
];

export const site = {
  name: 'Boxwright',
  title: 'Boxwright: a box workshop where you cut your own size',
  description: 'A free website template for a company that makes boxes to measure: give the size, see the flat sheet on the cutting mat, fold it up and read the price for 25, 100 and 500.',
  lang: 'en',
  key: 'boxwright-look',
  palette: 'green',
  palettes,
  swatch: ['mat', 'box', 'brand'],
  nav: [
    { href: '/index.html#cut', label: 'Cut a box' },
    { href: '/index.html#shelf', label: 'Our shelf' },
    { href: '/index.html#board', label: 'Board' },
    { href: '/index.html#ask', label: 'Sample' },
  ],
  /* Inside measurements in millimetres: length, width, height. The weight is in kilograms. */
  things: [
    { id: 'mug', name: 'A mug', print: 'Mug', size: [130, 110, 120], kg: 0.5 },
    { id: 'boots', name: 'Boots', print: 'Boots', size: [340, 230, 130], kg: 1.8 },
    { id: 'wine', name: 'Six bottles', print: 'Wine', size: [260, 175, 320], kg: 8 },
    { id: 'cake', name: 'A cake', print: 'Cake', size: [320, 320, 220], kg: 2.5 },
    { id: 'wheel', name: 'A bicycle wheel', print: 'Wheel', size: [690, 120, 690], kg: 2 },
    { id: 'kite', name: 'A folded kite', print: 'Kite', size: [1150, 130, 130], kg: 1.2 },
    { id: 'tuba', name: 'A tuba', print: 'Tuba', size: [980, 560, 520], kg: 21 },
  ],
  boards: [
    { id: 'E', name: 'E flute', mm: 1.5, waves: 40, grams: 450, rate: 0.9, upTo: 2, text: 'Thin and smooth. Prints well, folds small. For things that weigh less than a bag of sugar or two.' },
    { id: 'B', name: 'B flute', mm: 3, waves: 24, grams: 550, rate: 1.05, upTo: 10, text: 'The everyday board. Hard to crush, good for tins, books and bottles.' },
    { id: 'C', name: 'C flute', mm: 4, waves: 19, grams: 600, rate: 1.2, upTo: 20, text: 'More air, more spring. It stacks high and forgives a bad landing.' },
    { id: 'BC', name: 'BC double', mm: 7, waves: 19, grams: 1000, rate: 2.1, upTo: 99, text: 'Two waves glued together. For tubas, engines and other people’s crockery.' },
  ],
  sides: [
    { id: 'top', title: 'Lid', text: 'We close boxes in four ways: with tape, with a tuck, with a glued base that opens by itself, or with a second box on top.' },
    { id: 'left', title: 'Left', text: 'Nobody here will sell you a bigger box than you need. Air costs postage.' },
    { id: 'front', title: 'All about us fits on six sides', text: 'Boxwright is a workshop with one cutting table, two folding machines and five people. We have made boxes to measure since the shop next door sold a harp and had nothing to send it in.' },
    { id: 'right', title: 'Right', text: 'One box or five hundred. From 25 pieces the price falls, because the knife is already set.' },
    { id: 'back', title: 'Back', text: 'Offcuts go back to the mill on the lorry that brings the board. We pay for the ride, not for the waste.' },
    { id: 'base', title: 'Base', text: 'You get one sample first, with your thing in mind. Shake it. Drop it. Then order.' },
  ],
  address: ['Boxwright', 'Crease Lane 4', '00-000 Sample Town'],
  email: 'knife@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
