/*
 * The one file to edit first: name, texts, the opening night and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (sky -> --sky).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'day',
    name: 'Day moon',
    light: { bg: '#e9f2fb', surface: '#ffffff', ink: '#0d2650', muted: '#44597f', line: '#b9cde6', brand: '#123a7c', 'on-brand': '#ffffff', accent: '#ffe07a', 'on-accent': '#0d2650', error: '#a01135', sky: '#86b6e4', 'on-sky': '#0a2047', hill: '#31588f', 'hill-near': '#123a7c', deep: '#0f2a5e', 'on-deep': '#eaf2ff', faint: '#a9c4ee', stars: '0' },
    dark: { bg: '#0c1838', surface: '#152552', ink: '#eaf1ff', muted: '#a9bbe2', line: '#31457d', brand: '#a9ccff', 'on-brand': '#0c1838', accent: '#ffe07a', 'on-accent': '#0d2650', error: '#ffb6c2', sky: '#13255a', 'on-sky': '#eef4ff', hill: '#0f1d48', 'hill-near': '#091330', deep: '#091330', 'on-deep': '#eaf2ff', faint: '#a9c4ee', stars: '1' },
  },
  {
    id: 'dusk',
    name: 'Pink dusk',
    light: { bg: '#fbeff3', surface: '#ffffff', ink: '#321a4d', muted: '#684f80', line: '#e2c6d8', brand: '#5a2f86', 'on-brand': '#ffffff', accent: '#ffc59a', 'on-accent': '#321a4d', error: '#a01135', sky: '#eeb3c6', 'on-sky': '#2c1545', hill: '#8a83b8', 'hill-near': '#4a3577', deep: '#372060', 'on-deep': '#fbf0ff', faint: '#d3bdf0', stars: '0' },
    dark: { bg: '#21133f', surface: '#321f5a', ink: '#f8eeff', muted: '#c8b3e6', line: '#55407f', brand: '#f3bdd0', 'on-brand': '#2c1545', accent: '#ffc59a', 'on-accent': '#321a4d', error: '#ffb6c2', sky: '#33205f', 'on-sky': '#fbf0ff', hill: '#271850', 'hill-near': '#180d33', deep: '#180d33', 'on-deep': '#fbf0ff', faint: '#d3bdf0', stars: '1' },
  },
  {
    id: 'north',
    name: 'Northern green',
    light: { bg: '#eaf6f1', surface: '#ffffff', ink: '#0c3338', muted: '#42656a', line: '#b7d9d1', brand: '#0c5b61', 'on-brand': '#ffffff', accent: '#ffe3a0', 'on-accent': '#0c3338', error: '#a01135', sky: '#93d1bf', 'on-sky': '#08292d', hill: '#3e8c86', 'hill-near': '#0c5b61', deep: '#0b3b42', 'on-deep': '#e7fbf5', faint: '#a2d8cc', stars: '0' },
    dark: { bg: '#062a30', surface: '#0d3e45', ink: '#e6faf4', muted: '#9fcac3', line: '#1f5e63', brand: '#a6e8d3', 'on-brand': '#062a30', accent: '#ffe3a0', 'on-accent': '#0c3338', error: '#ffb6c2', sky: '#0b4148', 'on-sky': '#e7fbf5', hill: '#08343a', 'hill-near': '#041f24', deep: '#041f24', 'on-deep': '#e7fbf5', faint: '#a2d8cc', stars: '1' },
  },
];

export const site = {
  name: 'Moon Hill',
  title: 'Moon Hill: coming soon page template',
  description: 'A free coming soon template with the real phase of the Moon, a countdown in nights, an almanac up to the opening and a form for news.',
  lang: 'en',
  key: 'moon-hill-look',
  palette: 'day',
  palettes,
  swatch: ['sky', 'deep', 'accent'],
  /* A fixed moment such as '2027-06-18T21:00', or the first full moon at least this many days away. */
  opening: { wait: 45 } as string | { wait: number },
  nav: [
    { href: '/index.html#almanac', label: 'Almanac' },
    { href: '/index.html#nights', label: 'First nights' },
    { href: '/visit.html', label: 'Plan a visit' },
  ],
  hero: {
    title: 'We open when the moon is full',
    text: 'A small public observatory on a hill with no street lamps. The dome is painted, the mirror arrives by train.',
  },
  almanac: {
    title: 'Every night until then',
    text: 'Choose a night and see how the moon will look. The phases are calculated on your device, not drawn by hand.',
  },
  /* One programme for each phase in the first month; the dates follow from the opening night. */
  nights: [
    { angle: 180, title: 'Opening night', text: 'The full moon drowns the faint stars, so we look at the moon itself. Soup, blankets and one long queue for the big telescope.' },
    { angle: 270, title: 'Late shift', text: 'The moon rises after midnight. Before that the sky belongs to star clusters and to people who slept in the afternoon.' },
    { angle: 0, title: 'The dark one', text: 'No moon at all. On a clear night you can see the Milky Way without any glass.' },
    { angle: 90, title: 'Shadow line', text: 'Half a moon and long shadows. Craters stand out best along the edge of the light.' },
  ],
  about: {
    title: 'What we are building',
    text: [
      'The hill was a goat pasture until last spring. Now there is a round room, a roof that opens and a terrace for ten small telescopes.',
      'You need no booking to look up, only a warm coat. School groups come in the afternoon and look at the sun.',
    ],
    parts: [
      { name: 'The dome', text: 'A half-metre mirror that everyone may look through, in turn.' },
      { name: 'The terrace', text: 'Ten small telescopes you can turn yourself.' },
      { name: 'The round room', text: 'Talks on cloudy nights, tea on every night.' },
    ],
  },
  prices: [
    { name: 'Clear night', price: '9 €', text: 'Dome, terrace and somebody who answers questions.' },
    { name: 'Under eighteen', price: 'Free', text: 'With an adult after ten in the evening.' },
    { name: 'Class visit', price: '60 €', text: 'Two hours, up to thirty pupils, day or evening.' },
  ],
  faq: [
    { q: 'What if it is cloudy?', a: 'The round room stays open and your ticket is good for another night. We write on the front page by five in the afternoon.' },
    { q: 'How cold does it get?', a: 'Colder than in town, always. Bring one layer more than you think. We lend blankets.' },
    { q: 'Can I take pictures?', a: 'Yes, with the screen turned down and without a flash. On Thursdays we help you fix a camera to a telescope.' },
    { q: 'Is the dome step-free?', a: 'The terrace and the round room are. In the dome a camera brings the picture to a screen on the ground floor.' },
  ],
  address: ['Moon Hill Road 1', '00-000 Sample Valley'],
  email: 'hill@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
