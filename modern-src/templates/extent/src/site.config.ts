/*
 * The one file to edit first: name, menu, topics and the colours of paper and print. The news are in lib/stories.ts.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (paper -> --paper).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'grey',
    name: 'Grey newsprint',
    light: { bg: '#dfe3e4', surface: '#f3f5f5', ink: '#14191c', muted: '#465056', line: '#9aa4a9', brand: '#a80059', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#1b2023', surface: '#272d31', ink: '#eceff0', muted: '#b3bdc2', line: '#58636a', brand: '#ff8cc3', 'on-brand': '#33001c', error: '#ffb0b8' },
  },
  {
    id: 'pink',
    name: 'Pink sheet',
    light: { bg: '#fcd5da', surface: '#fff0f1', ink: '#1a1838', muted: '#544d70', line: '#c4929f', brand: '#1d3fae', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#2c1a26', surface: '#3c2734', ink: '#ffeaee', muted: '#d6b3c0', line: '#7a5566', brand: '#a9bcff', 'on-brand': '#121f52', error: '#ffb0b8' },
  },
  {
    id: 'white',
    name: 'Good white',
    light: { bg: '#ffffff', surface: '#f0f2f0', ink: '#0d0f0e', muted: '#525855', line: '#b4bab6', brand: '#00694a', 'on-brand': '#ffffff', error: '#a3102a' },
    dark: { bg: '#0f1211', surface: '#1c211f', ink: '#f2f5f3', muted: '#adb6b1', line: '#444d49', brand: '#6fdcb4', 'on-brand': '#00281b', error: '#ffb0b8' },
  },
];

export const site = {
  name: 'The Extent',
  title: 'The Extent: a valley newspaper as long as your time',
  description: 'A free website template for a news portal: say how many minutes you have and the front page sets itself again, with whole stories, short ones and headlines that add up to your time.',
  lang: 'en',
  key: 'extent-look',
  palette: 'grey',
  palettes,
  swatch: ['bg', 'ink', 'brand'],
  nav: [
    { href: '/index.html', label: 'Front page' },
    { href: '/write.html', label: 'Tell us news' },
  ],
  topics: ['River', 'Farm', 'Council', 'Table', 'Sport', 'Letters'],
  /* Words a minute. Change it if your readers are quicker. */
  pace: 200,
  issue: 'Sample issue',
  rules: [
    { title: 'We ring you back', text: 'Nothing goes into the paper before we have talked to somebody who was there. Leave a number.' },
    { title: 'We cut', text: 'Every story is written three times: as one line, as one breath and in full. So it still makes sense when a reader has two minutes.' },
    { title: 'We correct', text: 'If we get it wrong, the correction stands in the same place and in the same size as the mistake.' },
  ],
  address: ['The Extent', 'Old Weighhouse', '00-000 Sample Town'],
  email: 'desk@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
