/*
 * The one file to edit first: name, menu and colours of the panel. The line, the trains and the
 * sample guests are in lib/night.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'moonlight',
    name: 'Moonlight',
    light: { bg: '#dfe6f1', surface: '#fbfcfe', ink: '#131d3b', muted: '#4a5578', line: '#b7c3da', brand: '#2b3fbf', 'on-brand': '#ffffff', coach: '#17224a', 'on-coach': '#dfe6f1', lit: '#ffe89c', 'on-lit': '#131d3b', alert: '#bb1b36', 'on-alert': '#ffffff', good: '#12623f', error: '#bb1b36', one: '#cdd7e8' },
    dark: { bg: '#0f1733', surface: '#19234a', ink: '#e8edfb', muted: '#a9b4d6', line: '#384577', brand: '#a5b8ff', 'on-brand': '#0f1733', coach: '#070c22', 'on-coach': '#dfe6f1', lit: '#ffe89c', 'on-lit': '#131d3b', alert: '#ff9aa7', 'on-alert': '#3a0610', good: '#83dab2', error: '#ff9aa7', one: '#2a3870' },
  },
  {
    id: 'bottle',
    name: 'Bottle green',
    light: { bg: '#d7e7dd', surface: '#fafdfb', ink: '#0c2b21', muted: '#3b5c4f', line: '#abc8b9', brand: '#0a6546', 'on-brand': '#ffffff', coach: '#0d3f2f', 'on-coach': '#dcefe4', lit: '#fff0b0', 'on-lit': '#0c2b21', alert: '#b3202a', 'on-alert': '#ffffff', good: '#0a6546', error: '#b3202a', one: '#c4dace' },
    dark: { bg: '#0b231b', surface: '#143329', ink: '#e3f3ea', muted: '#a2c4b5', line: '#2f5a4a', brand: '#7edcb2', 'on-brand': '#08201a', coach: '#04140f', 'on-coach': '#dcefe4', lit: '#fff0b0', 'on-lit': '#0c2b21', alert: '#ff9f96', 'on-alert': '#400b08', good: '#7edcb2', error: '#ff9f96', one: '#215243' },
  },
  {
    id: 'wine',
    name: 'Dining car',
    light: { bg: '#f2dfe4', surface: '#fffbfc', ink: '#390d1d', muted: '#724257', line: '#dfbdc8', brand: '#8d123f', 'on-brand': '#ffffff', coach: '#5a0f2c', 'on-coach': '#fbe6ec', lit: '#ffe3d0', 'on-lit': '#390d1d', alert: '#9a3b00', 'on-alert': '#ffffff', good: '#1d5f4a', error: '#9a3b00', one: '#e8cdd5' },
    dark: { bg: '#260b16', surface: '#381323', ink: '#fce9ef', muted: '#d5abba', line: '#642f44', brand: '#ffa3c0', 'on-brand': '#2b0915', coach: '#14040a', 'on-coach': '#fbe6ec', lit: '#ffe3d0', 'on-lit': '#390d1d', alert: '#ffb469', 'on-alert': '#3a1a00', good: '#8fdcc0', error: '#ffb469', one: '#5a263c' },
  },
];

export const site = {
  name: 'Dream Night Trains',
  description: 'A free admin panel template for a night train company: a time and distance graph that finds conflicts, a plan of the beds, wake-up calls and the last four weeks.',
  lang: 'en',
  key: 'dream-look',
  palette: 'moonlight',
  palettes,
  swatch: ['bg', 'coach', 'brand'],
  nav: [
    { href: '/index.html', label: 'Tonight' },
    { href: '/beds.html', label: 'Beds' },
    { href: '/wake.html', label: 'Wake-ups' },
    { href: '/nights.html', label: 'Last nights' },
  ],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
