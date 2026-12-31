/*
 * The one file to edit first: name, the subjects with their stamps and letters, and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (envelope -> --envelope). The stamps keep their own printed colours.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'airmail',
    name: 'Air mail',
    light: { bg: '#b9d7f3', surface: '#ffffff', ink: '#12235a', muted: '#334a7d', line: '#7ea6cf', brand: '#c21f31', 'on-brand': '#ffffff', error: '#97102a', envelope: '#ffffff', 'on-envelope': '#12235a', 'stripe-a': '#c21f31', 'stripe-b': '#2456b8', desk: '#12235a', 'on-desk': '#ffffff', mark: '#12235a' },
    dark: { bg: '#101c3f', surface: '#1b2b59', ink: '#e8f1fc', muted: '#abc2e6', line: '#3b5290', brand: '#ff9aa3', 'on-brand': '#2b0710', error: '#ffb3ab', envelope: '#dfe9f6', 'on-envelope': '#12235a', 'stripe-a': '#c21f31', 'stripe-b': '#2456b8', desk: '#0a1229', 'on-desk': '#e8f1fc', mark: '#12235a' },
  },
  {
    id: 'pillar',
    name: 'Red letter box',
    light: { bg: '#d8283a', surface: '#ffffff', ink: '#ffffff', muted: '#ffffff', line: '#f08a94', brand: '#ffffff', 'on-brand': '#8d1220', error: '#ffffff', envelope: '#fbeef0', 'on-envelope': '#4a0d18', 'stripe-a': '#4a0d18', 'stripe-b': '#ef9fa9', desk: '#4a0d18', 'on-desk': '#ffffff', mark: '#4a0d18' },
    dark: { bg: '#45101a', surface: '#641b28', ink: '#ffe9eb', muted: '#f0b6bd', line: '#8b3a47', brand: '#ff9aa6', 'on-brand': '#35060e', error: '#ffd0ca', envelope: '#f6dfe2', 'on-envelope': '#4a0d18', 'stripe-a': '#d8283a', 'stripe-b': '#4a0d18', desk: '#2b080f', 'on-desk': '#ffe9eb', mark: '#4a0d18' },
  },
  {
    id: 'field',
    name: 'Field post',
    light: { bg: '#cfe08a', surface: '#ffffff', ink: '#22330f', muted: '#435625', line: '#9db553', brand: '#1f5c3a', 'on-brand': '#ffffff', error: '#97102a', envelope: '#fbfdf0', 'on-envelope': '#22330f', 'stripe-a': '#1f5c3a', 'stripe-b': '#e08a9b', desk: '#22330f', 'on-desk': '#ffffff', mark: '#22330f' },
    dark: { bg: '#1d2a10', surface: '#2d3e1b', ink: '#f1f8dc', muted: '#c2d29a', line: '#52692f', brand: '#cfe08a', 'on-brand': '#1d2a10', error: '#ffb3ab', envelope: '#e9f0cf', 'on-envelope': '#22330f', 'stripe-a': '#1f5c3a', 'stripe-b': '#d9788b', desk: '#121b09', 'on-desk': '#f1f8dc', mark: '#22330f' },
  },
];

export const site = {
  name: 'Next Post',
  title: 'Next Post: coming soon and newsletter page template',
  description: 'A free coming soon template for a newsletter: the form is an envelope, the subject is a stamp from the sheet and the postmark knows the next posting day.',
  lang: 'en',
  key: 'next-post-look',
  palette: 'airmail',
  palettes,
  swatch: ['bg', 'stripe-a', 'stripe-b'],
  nav: [
    { href: '/index.html#stamps', label: 'Stamps' },
    { href: '/index.html#letter', label: 'The next letter' },
    { href: '/index.html#days', label: 'Posting days' },
  ],
  hero: { title: 'A letter on the first Monday', text: 'One page, one subject, no pictures of anybody’s lunch. The first round leaves soon.' },
  /* Letters leave on this day of the week, the first one in every month. */
  weekday: 1,
  subjects: [
    { id: 'rivers', name: 'Rivers', next: 'The bend that moved a village', text: 'In spring the water took four metres of Mr Aldous’s orchard. In autumn it gave him five metres of sand on the other side and he asked the council whether he may plant there.', before: ['Where a river keeps its stones', 'Three bridges with no road'] },
    { id: 'bread', name: 'Bread', next: 'A loaf that waited two days', text: 'The dough was forgotten behind the milk. It should have been thrown away. Instead it was the first loaf in our house that sounded hollow when you knocked.', before: ['What the crust is for', 'Eleven people who will not share a starter'] },
    { id: 'trains', name: 'Night trains', next: 'Why the lamps are blue', text: 'After eleven the guard turns a key and the white light goes. What stays is blue, just enough to find your shoes and not enough to read a face.', before: ['The bunk nobody wants', 'Breakfast at a closed border'] },
    { id: 'birds', name: 'Birds', next: 'The blackbird that rings', text: 'It has learned the telephone of the people at number six. They have learned not to run.', before: ['How to be boring to a heron', 'A list of birds that walk'] },
    { id: 'tools', name: 'Small tools', next: 'In praise of the bradawl', text: 'It makes a hole so small that you forget it was there. Then the screw goes in straight and you think it was you.', before: ['The drawer everybody has', 'Seven hammers, one nail'] },
    { id: 'weather', name: 'Weather', next: 'Rain with an address', text: 'It rains on our side of the street more than on yours. We have measured this with two buckets and a neighbour who disagrees.', before: ['The fog that came by bus', 'Wind you can lean on'] },
    { id: 'maps', name: 'Maps', next: 'The path that is only on paper', text: 'Every edition shows it, from the mill to the chapel. We walked it with a ruler, a compass and wet feet. There is no path. There is a very good view.', before: ['Colour of the sea, a short history', 'Who names a hill'] },
    { id: 'songs', name: 'Songs', next: 'A tune with four endings', text: 'The accordion player knows one, the choir another. The third is on a record from 1961 and the fourth is what you hum when you think you are alone.', before: ['Songs for washing up', 'The verse everyone skips'] },
  ],
  promises: [
    { title: 'Twelve a year', text: 'Never thirteen, not even in December.' },
    { title: 'Text only', text: 'It opens in every mail program and counts nothing.' },
    { title: 'Easy to leave', text: 'Answer with the word stop. A person reads it and stops.' },
  ],
  address: ['Next Post', 'Sorting Lane 4', '00-000 Sample Town'],
  email: 'post@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
