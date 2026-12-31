/*
 * The one file to edit first: the photographer, the dive with its nine stops, and the three waters.
 * A palette is a water: w0 to w9 are its colours from the surface to the bottom. `loss` says how
 * much red, green and blue light one metre of it takes away.
 */
import type { Palette } from './lib/look';

export type Water = Palette & { loss: [number, number, number]; place: string };

const waters: Water[] = [
  {
    id: 'reef', name: 'Reef', place: 'a clear reef', loss: [0.2, 0.05, 0.026],
    light: { bg: '#fdf3f1', surface: '#ffffff', ink: '#06222f', muted: '#3a5562', line: '#a9c6d1', brand: '#d3283c', 'on-brand': '#ffffff', shallow: '#04202c', w0: '#a5eef0', w1: '#86e3ec', w2: '#63d3e6', w3: '#45c0de', w4: '#2eabd2', w5: '#0f6a9c', w6: '#0b5487', w7: '#083f70', w8: '#062c56', w9: '#041d3d', sand: '#0a2b4c', error: '#a3000f' },
    dark: { bg: '#0d1522', surface: '#18263a', ink: '#e8f3fb', muted: '#a9c0d4', line: '#3c5570', brand: '#ff8c94', 'on-brand': '#3d0410', shallow: '#e8f7fb', w0: '#0f4a5e', w1: '#0d4157', w2: '#0b394f', w3: '#0a3147', w4: '#09293e', w5: '#072135', w6: '#061a2c', w7: '#041423', w8: '#030e1a', w9: '#020912', sand: '#06121f', error: '#ffb9b0' },
  },
  {
    id: 'lake', name: 'Lake', place: 'a green lake', loss: [0.24, 0.05, 0.15],
    light: { bg: '#f3f1fb', surface: '#ffffff', ink: '#0f2412', muted: '#40573f', line: '#b0c6a8', brand: '#5a2ca0', 'on-brand': '#ffffff', shallow: '#0b210c', w0: '#d8f2b0', w1: '#c3e894', w2: '#a9da79', w3: '#90c964', w4: '#7ab652', w5: '#33702c', w6: '#265923', w7: '#1a431b', w8: '#112f13', w9: '#0a1f0c', sand: '#17301a', error: '#a3000f' },
    dark: { bg: '#141220', surface: '#221e34', ink: '#eeeaf8', muted: '#b7b0cf', line: '#4b4468', brand: '#c5a6ff', 'on-brand': '#23094d', shallow: '#eaf8df', w0: '#2b4d1e', w1: '#26451b', w2: '#213d18', w3: '#1c3515', w4: '#172d12', w5: '#13260f', w6: '#0f1f0c', w7: '#0b180a', w8: '#081207', w9: '#050d05', sand: '#0a150a', error: '#ffb9b0' },
  },
  {
    id: 'fjord', name: 'Fjord', place: 'a cold fjord', loss: [0.26, 0.07, 0.08],
    light: { bg: '#fff6c9', surface: '#ffffff', ink: '#0b2422', muted: '#3e5856', line: '#a5c0bb', brand: '#0b4f4a', 'on-brand': '#ffffff', shallow: '#062220', w0: '#c9e3df', w1: '#afd4cf', w2: '#95c4be', w3: '#7eb4ae', w4: '#6aa49e', w5: '#285f5b', w6: '#1d4c49', w7: '#143a38', w8: '#0c2928', w9: '#071b1b', sand: '#12302f', error: '#a3000f' },
    dark: { bg: '#1d1b0c', surface: '#2f2c17', ink: '#f8f4dc', muted: '#cbc59e', line: '#5e5a36', brand: '#9be0d8', 'on-brand': '#062a27', shallow: '#e4f7f4', w0: '#1f4a47', w1: '#1b423f', w2: '#183a38', w3: '#143230', w4: '#112b29', w5: '#0e2422', w6: '#0a1d1c', w7: '#081716', w8: '#051110', w9: '#030c0b', sand: '#081615', error: '#ffb9b0' },
  },
];

export interface Stop { id: string; depth: number; title: string; alt: string; text: string; wide?: boolean }

export const site = {
  name: 'Kaja Grey',
  title: 'Kaja Grey: scroll story template of a dive',
  description: 'A dive on one page: scroll down from the surface to forty metres, watch the colours go one by one, and bring them back with a torch.',
  lang: 'en',
  key: 'grey-look',
  palette: 'reef',
  palettes: waters,
  swatch: ['w1', 'w4', 'w8'],
  nav: [
    { href: '/index.html#dive', label: 'The dive' },
    { href: '/index.html#yours', label: 'Your colour' },
    { href: '/index.html#bottom', label: 'Write to Kaja' },
  ],
  stops: [
    { id: 'starfish', depth: 1, title: 'Everything is still here', alt: 'A brown starfish on sand under rippling light', text: 'One metre. You could stand up. All the colours came along and nobody has noticed the water yet.' },
    { id: 'anemone', depth: 4, title: 'Red goes first', alt: 'Clownfish in a pale orange anemone', text: 'Water swallows long waves first. The clownfish is still orange because you know it is orange.', wide: true },
    { id: 'discus', depth: 8, title: 'Cut your finger here', alt: 'A bright yellow round fish', text: 'It would bleed green. Orange has left as well, and yellow is packing.' },
    { id: 'sponge', depth: 12, title: 'The slope is purple', alt: 'Corals and sponges in red, purple and yellow', text: 'The guide says so. I have seen it with my own torch, and never without.' },
    { id: 'wrasse', depth: 15, title: 'The cold line', alt: 'A large pale fish looking into the camera', text: 'Between two breaths the water loses six degrees and most of the light. He came to see who was shivering.' },
    { id: 'turtle', depth: 20, title: 'She has all day', alt: 'A sea turtle resting on a ledge', text: 'I have eighteen minutes at this depth. We looked at each other’s clocks.', wide: true },
    { id: 'rings', depth: 25, title: 'Somebody built this', alt: 'A round structure of concrete rings on the sea floor', text: 'Concrete rings, for corals to move into. From here on, everything is a shade of one colour.' },
    { id: 'car', depth: 30, title: 'Grey at thirty', alt: 'A car overgrown with algae on the sea floor', text: 'It was put here to rust in peace. Ask three divers for its colour and you get three answers. Use the torch.', wide: true },
    { id: 'shark', depth: 38, title: 'No need for colour', alt: 'A shark swimming below the sunlit surface', text: 'She is grey on the surface, too. That is why she looks so right down here.' },
  ] as Stop[],
  presets: [
    { name: 'Lipstick', value: '#d3122e' },
    { name: 'Fins', value: '#ff7a14' },
    { name: 'Tank', value: '#ffd400' },
    { name: 'Weed', value: '#3f9b3a' },
    { name: 'Mask', value: '#1f57d6' },
  ],
  marks: [0, 2, 5, 10, 15, 20, 30, 40],
  address: ['Kaja Grey', 'Boathouse 3, Harbour Steps', '00-000 Sample Town'],
  email: 'kaja@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
