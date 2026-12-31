/*
 * The one file to edit first: name, texts, the day the shop is back, opening hours and colours.
 * Everything here is sample content. A palette has a light set (lamp on) and a dark set (lamp off);
 * every name in it becomes a CSS variable (wall -> --wall).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'rose',
    name: 'Rose wall',
    light: { bg: '#fff1ea', surface: '#ffffff', ink: '#3a1425', muted: '#6f4657', line: '#e6bcbf', brand: '#0d5243', 'on-brand': '#ffffff', error: '#9c1030', wall: '#f3a9b7', 'on-wall': '#3a1425', glow: '#fff1ea', shade: '#0d5243', metal: '#3a1425', shelf: '#8c2f4b', 'on-shelf': '#ffffff', bulb: '#ffe27a', 'lamp-a': '#0d5243', 'lamp-b': '#c2371f', 'lamp-c': '#2f5fb3' },
    dark: { bg: '#2a1223', surface: '#3b1c32', ink: '#ffe6e4', muted: '#d3a6b3', line: '#633650', brand: '#ffc2c8', 'on-brand': '#2a1223', error: '#ffb3ab', wall: '#3a1a30', 'on-wall': '#ffe6e4', glow: '#3a1a30', shade: '#1c7a64', metal: '#a56a83', shelf: '#1e0b18', 'on-shelf': '#ffe6e4', bulb: '#ffe27a', 'lamp-a': '#1c7a64', 'lamp-b': '#d95a41', 'lamp-c': '#5f8be0' },
  },
  {
    id: 'sea',
    name: 'Sea wall',
    light: { bg: '#eef7fb', surface: '#ffffff', ink: '#0e2b45', muted: '#47627a', line: '#b7d2e2', brand: '#a5243d', 'on-brand': '#ffffff', error: '#9c1030', wall: '#7fb4d6', 'on-wall': '#0e2b45', glow: '#eef7fb', shade: '#b92b46', metal: '#0e2b45', shelf: '#17456b', 'on-shelf': '#ffffff', bulb: '#fff09a', 'lamp-a': '#b92b46', 'lamp-b': '#17456b', 'lamp-c': '#1f8a70' },
    dark: { bg: '#0c2033', surface: '#15304a', ink: '#e6f3fb', muted: '#a1bfd4', line: '#2d5070', brand: '#ffb3bf', 'on-brand': '#33101a', error: '#ffb3ab', wall: '#13304a', 'on-wall': '#e6f3fb', glow: '#13304a', shade: '#c8405a', metal: '#6f93ae', shelf: '#081622', 'on-shelf': '#e6f3fb', bulb: '#fff09a', 'lamp-a': '#d2506a', 'lamp-b': '#6d9fd0', 'lamp-c': '#39a88c' },
  },
  {
    id: 'moss',
    name: 'Moss wall',
    light: { bg: '#f7faea', surface: '#ffffff', ink: '#20300f', muted: '#54643f', line: '#cbd8a9', brand: '#2c3f8f', 'on-brand': '#ffffff', error: '#9c1030', wall: '#a6bf62', 'on-wall': '#20300f', glow: '#f7faea', shade: '#2c3f8f', metal: '#20300f', shelf: '#3f5520', 'on-shelf': '#ffffff', bulb: '#ffe98c', 'lamp-a': '#2c3f8f', 'lamp-b': '#b03a5b', 'lamp-c': '#20300f' },
    dark: { bg: '#18220f', surface: '#26341a', ink: '#f2f8df', muted: '#bccba0', line: '#465a30', brand: '#c4cffd', 'on-brand': '#18220f', error: '#ffb3ab', wall: '#27361a', 'on-wall': '#f2f8df', glow: '#27361a', shade: '#5a6fce', metal: '#8ba266', shelf: '#0f170a', 'on-shelf': '#f2f8df', bulb: '#ffe98c', 'lamp-a': '#6f84e4', 'lamp-b': '#d9698a', 'lamp-c': '#8ba266' },
  },
];

export const site = {
  name: 'Halden Lamps',
  title: 'Halden Lamps: back soon page template',
  description: 'A free back soon template for a shop that is closed for works: a lamp with a real pull cord, what is open in the meantime, the days of work and help for a broken lamp.',
  lang: 'en',
  key: 'halden-lamps-look',
  palette: 'rose',
  palettes,
  swatch: ['wall', 'shade', 'glow'],
  /* The day the shop is back: the first Thursday at least this many days away, or a date such as '2027-02-04T10:00'. */
  back: { weekday: 4, wait: 9, hour: 10 } as string | { weekday: number; wait: number; hour: number },
  nav: [
    { href: '/index.html#open', label: 'Still open' },
    { href: '/index.html#works', label: 'The works' },
    { href: '/index.html#mend', label: 'Mend a lamp' },
  ],
  hero: { title: 'We are back when the lights are', text: 'The wires in the shop are older than we are. An electrician is changing all of them.' },
  /* Hours: day of the week (0 is Sunday) and from, to. Empty hours mean closed until the shop is back. */
  open: [
    { name: 'The hatch in the yard', text: 'Bring a lamp or fetch one. Ring twice.', hours: [[2, 16, 18], [5, 16, 18], [6, 10, 12]] },
    { name: 'The telephone', text: '+00 000 000 000', hours: [[1, 9, 12], [2, 9, 12], [3, 9, 12], [4, 9, 12], [5, 9, 12]] },
    { name: 'Repairs by post', text: 'Take the bulb out and wrap the shade by itself.', hours: [[0, 0, 24], [1, 0, 24], [2, 0, 24], [3, 0, 24], [4, 0, 24], [5, 0, 24], [6, 0, 24]] },
    { name: 'The shop and the window', text: 'Dark for now, and dusty.', hours: [] },
  ] as { name: string; text: string; hours: [number, number, number][] }[],
  /* Steps of the work, counted in days before the shop is back. */
  works: [
    { before: 20, name: 'Everything into boxes', text: 'Two hundred lamps, one label each.' },
    { before: 15, name: 'Old wires out', text: 'Cloth, rubber and one nest of mice.' },
    { before: 8, name: 'New wires in', text: 'Walls open, kettle on the windowsill.' },
    { before: 4, name: 'Plaster and paint', text: 'The same colour as before. We argued.' },
    { before: 1, name: 'The inspector', text: 'She signs, or we start again.' },
    { before: 0, name: 'Lights on', text: 'The door opens at ten.' },
  ],
  parts: [
    { id: 'bulb', name: 'It flickers', part: 'Bulb', text: 'Switch it off, let it cool and turn the bulb a little tighter. Still flickering with a new bulb? Then the holder is worn, and that is a short job for us.', cost: 'Free, or about €12' },
    { id: 'shade', name: 'The shade is torn', part: 'Shade', text: 'Measure the ring at the top, the ring at the bottom and the height. We cut new paper or linen on the old frame.', cost: 'From €35' },
    { id: 'switch', name: 'The switch is loose', part: 'Switch', text: 'A switch that crackles or sits crooked wants changing soon. Do not use the lamp until then.', cost: 'About €15' },
    { id: 'base', name: 'It falls over', part: 'Base', text: 'The weight in the foot has come loose. We pour a new one and put felt under it.', cost: 'About €20' },
    { id: 'cord', name: 'The cord is stiff', part: 'Cord', text: 'Stiff or cracked cord is at the end of its life. We thread a new one and keep the old plug if it is safe.', cost: 'About €18' },
    { id: 'plug', name: 'The plug gets warm', part: 'Plug', text: 'Pull it out now and leave it out. A warm plug is not a small thing. Bring the lamp to the hatch.', cost: 'We look first' },
  ],
  address: ['Halden Yard 3', '00-000 Sample Town'],
  email: 'lamps@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
