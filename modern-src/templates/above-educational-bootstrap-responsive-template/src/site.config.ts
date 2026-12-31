/*
 * The one file to edit first: names, texts, courses with their weeks, prices and colours.
 * Everything is sample content. voice is how Recursive is set for a course: weight, slant, casual, mono.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'lime',
    name: 'Lime and violet',
    light: { bg: '#c8ff2f', surface: '#efffc0', ink: '#0d0d0f', muted: '#3c4718', line: '#0d0d0f', brand: '#5a16e0', 'on-brand': '#ffffff', accent: '#ff8ade', 'on-accent': '#0d0d0f', error: '#a30a2c' },
    dark: { bg: '#15170d', surface: '#252a15', ink: '#efffc0', muted: '#b9c98a', line: '#efffc0', brand: '#c8ff2f', 'on-brand': '#15170d', accent: '#c9a6ff', 'on-accent': '#1d0a40', error: '#ffb0b8' },
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    light: { bg: '#2443e0', surface: '#1a33b8', ink: '#ffffff', muted: '#dde4ff', line: '#ffffff', brand: '#ffe93b', 'on-brand': '#12121c', accent: '#8ff5ff', 'on-accent': '#0a1238', error: '#ffd0d6' },
    dark: { bg: '#0b1238', surface: '#17214f', ink: '#eef1ff', muted: '#b2bdf0', line: '#eef1ff', brand: '#ffe93b', 'on-brand': '#12121c', accent: '#8ff5ff', 'on-accent': '#0a1238', error: '#ffb3bf' },
  },
  {
    id: 'gum',
    name: 'Gum and tomato',
    light: { bg: '#ffb4e4', surface: '#ffe6f6', ink: '#200a24', muted: '#5b2e55', line: '#200a24', brand: '#b80f22', 'on-brand': '#ffffff', accent: '#3df0b0', 'on-accent': '#062a1c', error: '#9a0a1c' },
    dark: { bg: '#26091f', surface: '#3f1636', ink: '#ffe6f6', muted: '#e0a9cf', line: '#ffe6f6', brand: '#ffb4e4', 'on-brand': '#33071f', accent: '#3df0b0', 'on-accent': '#062a1c', error: '#ffb9b9' },
  },
];

export const courses = [
  {
    id: 'web', name: 'Web development', short: 'Web', voice: [720, 0, 0, 1], weeks: 14, price: 1280, start: 'first Monday in March',
    text: 'You leave with a page that works without a mouse, without a good connection and without you.',
    needs: 'A laptop, some patience',
    plan: [['1 to 3', 'HTML, slowly', 'Most mistakes are made here and found in month six.'], ['4 to 6', 'CSS, properly', 'Grid, cascade, one evening only about margins.'], ['7 to 10', 'JavaScript, little', 'What the browser already does, then the rest.'], ['11 to 13', 'Your own page', 'With a review every week by somebody who did not write it.'], ['14', 'It goes online', 'And breaks, and you fix it.']],
  },
  {
    id: 'ui', name: 'Interface design', short: 'Interface', voice: [950, 0, 1, 0], weeks: 10, price: 980, start: 'second Tuesday in March',
    text: 'Type, space and colour until a screen explains itself, and then one more round.',
    needs: 'A pencil. The program comes later',
    plan: [['1 to 2', 'Letters', 'One typeface, five sizes, no boxes.'], ['3 to 4', 'Space', 'You remove lines until somebody complains.'], ['5 to 6', 'Colour', 'With a contrast meter next to the taste.'], ['7 to 9', 'One small app', 'Eight screens, all states, also the empty one.'], ['10', 'On the wall', 'We print it and stand in front of it.']],
  },
  {
    id: 'motion', name: 'Interaction', short: 'Interaction', voice: [560, -15, 1, 0], weeks: 8, price: 820, start: 'second Thursday in March',
    text: 'What happens between the press and the answer. Two hundred milliseconds can hold a lot.',
    needs: 'You can write a little CSS',
    plan: [['1 to 2', 'Press, hold, let go', 'Everyday things: door handles, lifts, kettles.'], ['3 to 4', 'Curves', 'Why nothing in the world moves in a straight line.'], ['5 to 6', 'Without looking', 'Keyboard, screen reader, reduced motion.'], ['7 to 8', 'One good gesture', 'Built, tried by ten people, built again.']],
  },
  {
    id: 'people', name: 'User research', short: 'Research', voice: [360, 0, 0, 0], weeks: 8, price: 820, start: 'first Wednesday in March',
    text: 'How to ask, how to watch, and how to tell a team kindly that nobody found the button.',
    needs: 'Curiosity about strangers',
    plan: [['1 to 2', 'Asking', 'Questions that do not already know the answer.'], ['3 to 4', 'Watching', 'Five people, one task, you say nothing. It is hard.'], ['5 to 6', 'Sorting', 'Three hundred notes on a wall become four sentences.'], ['7 to 8', 'Telling', 'One page that a busy person reads to the end.']],
  },
];

export const paces = [
  { id: 'evening', name: 'Two evenings', text: '18:00 to 21:00', factor: 1, length: 1 },
  { id: 'saturday', name: 'Saturdays', text: '10:00 to 16:00', factor: 0.95, length: 1 },
  { id: 'online', name: 'Online, live', text: '12:00 to 14:00', factor: 0.85, length: 1.5 },
];
export const parts = [1, 3, 6];
export const second = 0.8;

export const site = {
  name: 'Above',
  title: 'Above: evening courses for people who make websites',
  description: 'The headline is the first lesson: change its shape, colour and motion and take the CSS home. Four courses for web, interface, interaction and research.',
  lang: 'en',
  key: 'above-look',
  palette: 'lime',
  palettes,
  swatch: ['bg', 'ink', 'brand'],
  currency: '€',
  nav: [
    { href: '/courses.html', label: 'Courses' },
    { href: '/try.html', label: 'Try three' },
    { href: '/prices.html', label: 'Prices' },
    { href: '/contact.html', label: 'Say hello' },
  ],
  address: ['18 Sample Lane, top floor', '00-000 Sample Town'],
  email: 'upstairs@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
