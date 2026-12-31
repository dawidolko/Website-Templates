/*
 * The one file to edit first: names, texts, programs, prices and the two colours of the screen.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (paper -> --paper).
 * The whole template uses two colours at a time. Greys are made of dots.
 */
import type { Palette, Tokens } from './lib/look';

const two = (paper: string, ink: string): Tokens => ({ bg: paper, surface: paper, paper, ink, muted: ink, line: ink, brand: ink, 'on-brand': paper, error: ink });

const palettes: Palette[] = [
  { id: 'pocket', name: 'Pocket', light: two('#c8d6a4', '#1c3320'), dark: two('#17291b', '#c0d39a') },
  { id: 'office', name: 'Office', light: two('#ffffff', '#111111'), dark: two('#0b0b0b', '#f2f2f2') },
  { id: 'plasma', name: 'Plasma', light: two('#ffc9b0', '#4a0f12'), dark: two('#230709', '#ff9873') },
];

export const site = {
  name: 'Droll',
  title: 'Droll: small programs that do one thing',
  description: 'A free website template for a small software company: the page is a desktop in two colours with five programs that work, windows you can move and resize, and a manual.',
  lang: 'en',
  key: 'droll-look',
  palette: 'pocket',
  palettes,
  swatch: ['paper', 'ink'],
  nav: [
    { href: '/index.html', label: 'Desktop' },
    { href: '/manual.html', label: 'Manual' },
  ],
  windows: [
    { id: 'welcome', title: 'Read me first', icon: 'face' },
    { id: 'either', title: 'Either', icon: 'coin' },
    { id: 'split', title: 'Split', icon: 'bill' },
    { id: 'enough', title: 'Enough', icon: 'page' },
    { id: 'nap', title: 'Nap', icon: 'moon' },
    { id: 'cats', title: 'In Cats', icon: 'cat' },
    { id: 'price', title: 'What it costs', icon: 'key' },
    { id: 'complain', title: 'Complain', icon: 'mail' },
  ],
  prices: [
    { name: 'One program', price: '€3', text: 'Once. Not a month, not a year.' },
    { name: 'All five', price: '€12', text: 'You save three euros and gain In Cats.' },
    { name: 'Schools', price: '€0', text: 'Write to us. A photo of the cat is welcome.' },
  ],
  manual: [
    { id: 'either', title: 'Either', does: 'Decides between things.', steps: ['Write one thing on each line. Two are enough, twenty are too many.', 'Press Decide.', 'Look at your own face. If you are disappointed, you wanted the other one.'], not: 'It does not remember what it said before. Neither should you.' },
    { id: 'split', title: 'Split', does: 'Divides a bill to the last cent.', steps: ['Write the sum and the number of people.', 'Add a tip if the soup was good.', 'If the cents do not come out even, Split says how many people pay one cent more. You choose who.'], not: 'It does not ask who had the lobster.' },
    { id: 'enough', title: 'Enough', does: 'Counts words until there are enough.', steps: ['Say how many words you need.', 'Write.', 'When the bar is full, stop. The rest is for the next text.'], not: 'It does not say whether the words are good.' },
    { id: 'nap', title: 'Nap', does: 'Says when to get up.', steps: ['Choose how long.', 'Lie down.', 'Set an alarm for the time on the screen. Nap itself is silent, because we do not like alarms.'], not: 'It does not work on people with small children.' },
    { id: 'cats', title: 'In Cats', does: 'Turns any length into cats.', steps: ['Write a number and choose the unit.', 'Read how many cats, in a row, nose to tail.', 'One cat is 46 centimetres. The tail is free of charge.'], not: 'It does not convert dogs. There is no standard dog.' },
  ],
  questions: [
    { ask: 'Why only one thing?', say: 'Because the second thing is where programs start to go wrong.' },
    { ask: 'Will there be updates?', say: 'If we find a mistake. Otherwise the program is finished. We are proud of that word.' },
    { ask: 'What do you know about me?', say: 'Nothing. The programs run in this window and send nothing anywhere.' },
  ],
  address: ['Droll Software', 'Third door on the left', '00-000 Sample Town'],
  email: 'hello@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
