/*
 * The one file to edit first: name, texts, menu and colours. The posts are Markdown files in
 * src/content/posts. A palette is a pen and a paper; every name in it becomes a CSS variable.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'blue',
    name: 'Blue ink',
    light: { bg: '#ffffff', surface: '#f3f7fd', ink: '#1c2028', muted: '#565e6e', line: '#d3deef', brand: '#1d43bf', 'on-brand': '#ffffff', edge: '#e4475b', error: '#a8123a', mark: '#fff0a3' },
    dark: { bg: '#1b2336', surface: '#232d45', ink: '#e9edf6', muted: '#aab5cc', line: '#35425f', brand: '#a3bfff', 'on-brand': '#152040', edge: '#ff8c9a', error: '#ffb3c0', mark: '#4a4a1f' },
  },
  {
    id: 'red',
    name: 'Red pencil',
    light: { bg: '#fcfcfd', surface: '#f3f4f7', ink: '#22222b', muted: '#5d5e6b', line: '#dcdfe8', brand: '#b81f35', 'on-brand': '#ffffff', edge: '#4f83d6', error: '#8c1030', mark: '#ffdfe0' },
    dark: { bg: '#272530', surface: '#312f3d', ink: '#efedf5', muted: '#b9b5c7', line: '#474456', brand: '#ff9fa9', 'on-brand': '#3a0b14', edge: '#86b0f5', error: '#ffb3c0', mark: '#5c2f3a' },
  },
  {
    id: 'green',
    name: 'Green chalk',
    light: { bg: '#fafdf8', surface: '#eff7ec', ink: '#1a2a22', muted: '#50645a', line: '#cfe2d0', brand: '#17683a', 'on-brand': '#ffffff', edge: '#e08a2c', error: '#a8123a', mark: '#dcf5b4' },
    dark: { bg: '#17332b', surface: '#1f4138', ink: '#eef6ef', muted: '#abc7ba', line: '#315a4d', brand: '#b5eebf', 'on-brand': '#123022', edge: '#ffc07a', error: '#ffb3c0', mark: '#3d5a1d' },
  },
];

export const site = {
  name: 'Margin Notes',
  title: 'Margin Notes: clean blog template',
  description: 'A free blog template that looks like an exercise book: handwritten notes in the margin, search, tags and a quiet page to read.',
  lang: 'en',
  key: 'margin-notes-look',
  palette: 'blue',
  palettes,
  swatch: ['brand', 'edge', 'surface'],
  nav: [
    { href: '/index.html', label: 'Home' },
    { href: '/archive.html', label: 'All notes' },
    { href: '/about.html', label: 'About' },
    { href: '/contact.html', label: 'Write to me' },
  ],
  hero: {
    title: 'Notes on mending things',
    text: 'Small repairs, written down while my hands are still dirty.',
  },
  about: {
    title: 'Who writes this',
    text: [
      'I am a made-up person who fixes made-up things at a very real kitchen table. This page belongs to the template; put your own story here.',
      'The idea behind the notes is simple. Most broken things have one broken part. If you find it, you save the rest, and you learn how the thing was put together in the first place.',
      'I write down what I did, what it cost and what I would do differently. The last part is usually the longest.',
    ],
    rules: ['Unplug it first.', 'Take a picture before you loosen the second screw.', 'Keep the screws in the order they came out.', 'Stop when you are angry.', 'A repair that shows is still a repair.'],
  },
  contact: {
    title: 'Write to me',
    text: 'Tell me what broke. A picture of the inside helps more than a picture of the outside.',
    email: 'hello@example.com',
  },
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
