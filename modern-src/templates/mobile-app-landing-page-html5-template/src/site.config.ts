/*
 * The one file to edit first: name, texts, prices and colours. The town of the demo is in lib/town.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (shade -> --shade).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'siesta',
    name: 'Siesta',
    light: { bg: '#ffcbdc', surface: '#ffffff', ink: '#1b1550', muted: '#4b4080', line: '#e79bb6', shade: '#5a5fd6', roof: '#ffffff', street: '#ffdbe6', brand: '#1b1550', 'on-brand': '#ffffff', way: '#d3122f', other: '#8d86b8', leaf: '#19845c', error: '#a80f2b', sunny: '#ffe45c' },
    dark: { bg: '#251d5c', surface: '#332a75', ink: '#fff0f5', muted: '#cbbfec', line: '#5b51a6', shade: '#120c38', roof: '#8d82dd', street: '#3d338a', brand: '#ffcbdc', 'on-brand': '#1b1550', way: '#ff8fa3', other: '#a89fe0', leaf: '#5fd3a4', error: '#ffb3bf', sunny: '#ffe45c' },
  },
  {
    id: 'lemon',
    name: 'Lemon tree',
    light: { bg: '#fbe85a', surface: '#fffdf0', ink: '#06372f', muted: '#365a4e', line: '#d2bd2a', shade: '#2f9c80', roof: '#fffdf0', street: '#fdf08d', brand: '#06372f', 'on-brand': '#fffdf0', way: '#c2241d', other: '#7e8f5c', leaf: '#0c6b4d', error: '#a11912', sunny: '#ffffff' },
    dark: { bg: '#0b3d34', surface: '#125047', ink: '#fdf7cf', muted: '#b9d8c4', line: '#2f7466', shade: '#041f1a', roof: '#5aa58d', street: '#16594d', brand: '#fbe85a', 'on-brand': '#06372f', way: '#ff9d8a', other: '#8dbba4', leaf: '#8fe08a', error: '#ffb6a8', sunny: '#fbe85a' },
  },
  {
    id: 'ice',
    name: 'Lime wash',
    light: { bg: '#d5e6ee', surface: '#ffffff', ink: '#0c2a3f', muted: '#3c5a6c', line: '#a5c1cf', shade: '#f0663c', roof: '#ffffff', street: '#e4f0f5', brand: '#0c2a3f', 'on-brand': '#ffffff', way: '#0a4fd0', other: '#7f98a5', leaf: '#2a7d59', error: '#a81a12', sunny: '#ffe45c' },
    dark: { bg: '#123247', surface: '#1b4259', ink: '#eef7fb', muted: '#b1ccd9', line: '#3c6880', shade: '#071824', roof: '#7fa8bc', street: '#1f4a63', brand: '#ff9a78', 'on-brand': '#2b0c00', way: '#ffc59f', other: '#8fb0c0', leaf: '#7fd6a6', error: '#ffb5a8', sunny: '#ffe45c' },
  },
];

export const site = {
  name: 'Shady Side',
  title: 'Shady Side: app landing page template',
  description: 'A free landing page template for a mobile app. Its app finds the way with the most shade: move the sun and the shadows, the route and the benches change.',
  lang: 'en',
  key: 'shady-side-look',
  palette: 'siesta',
  palettes,
  swatch: ['bg', 'shade', 'ink'],
  nav: [
    { href: '/index.html#benches', label: 'Benches' },
    { href: '/index.html#how', label: 'How it knows' },
    { href: '/index.html#price', label: 'Price' },
  ],
  days: [
    { day: 121, name: '1 May' },
    { day: 182, name: '1 July' },
    { day: 244, name: '1 September' },
  ],
  places: [
    { north: 37, name: '37° north, like Seville' },
    { north: 52, name: '52° north, like Warsaw' },
    { north: 60, name: '60° north, like Bergen' },
  ],
  plans: [
    { name: 'One town', price: '€0', per: 'for good', text: 'Your own town, every street, every hour.' },
    { name: 'All towns', price: '€9', per: 'a year', text: 'For people who travel in July. Works without a network.' },
    { name: 'City hall', price: '€240', per: 'a year', text: 'A map of the streets that need trees most, for planners.' },
  ],
  address: ['Shady Side', 'Lime Tree Lane 11', '00-000 Sample Town'],
  email: 'shade@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
