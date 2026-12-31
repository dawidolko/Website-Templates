/*
 * The one file to edit first: the person, the lines of the receipt, the skills and the colours.
 * Every block of the receipt has a level from 1 to 4: 1 is printed for a glance, 4 only in full.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'counter',
    name: 'Orange counter',
    light: { bg: '#ff8250', surface: '#ffe3d6', ink: '#23100a', muted: '#4a2114', line: '#c9532a', brand: '#23100a', 'on-brand': '#ffffff', paper: '#ffffff', 'paper-ink': '#1d1512', 'paper-muted': '#5e504a', machine: '#2b1a14', machine2: '#46302a', screen: '#c8f0d2', field: '#ffffff', error: '#7d0a12' },
    dark: { bg: '#5a1f0d', surface: '#722c16', ink: '#fff1ea', muted: '#f2c3b0', line: '#a2553c', brand: '#ffffff', 'on-brand': '#3d1306', paper: '#fdf6f2', 'paper-ink': '#1d1512', 'paper-muted': '#5e504a', machine: '#1c0d08', machine2: '#3a2018', screen: '#a9dcb6', field: '#3f1509', error: '#ffc6bd' },
  },
  {
    id: 'mint',
    name: 'Mint counter',
    light: { bg: '#8fe0c0', surface: '#dcf7ec', ink: '#08261b', muted: '#1e4b3a', line: '#4bab87', brand: '#08261b', 'on-brand': '#ffffff', paper: '#ffffff', 'paper-ink': '#101a16', 'paper-muted': '#4a5b54', machine: '#12362a', machine2: '#28594a', screen: '#ffe9a8', field: '#ffffff', error: '#7d0a12' },
    dark: { bg: '#0b3d2d', surface: '#14513d', ink: '#ecfbf5', muted: '#afdccb', line: '#3c8168', brand: '#ffffff', 'on-brand': '#06281d', paper: '#f4fbf8', 'paper-ink': '#101a16', 'paper-muted': '#4a5b54', machine: '#062018', machine2: '#1c4436', screen: '#ecd58f', field: '#072b20', error: '#ffc6bd' },
  },
  {
    id: 'violet',
    name: 'Lilac counter',
    light: { bg: '#c9b8ff', surface: '#efe9ff', ink: '#1b1038', muted: '#413163', line: '#8f77d6', brand: '#1b1038', 'on-brand': '#ffffff', paper: '#ffffff', 'paper-ink': '#17131f', 'paper-muted': '#565064', machine: '#281a4d', machine2: '#453377', screen: '#ffd6e4', field: '#ffffff', error: '#7d0a12' },
    dark: { bg: '#2c1d58', surface: '#3d2b74', ink: '#f5f1ff', muted: '#cfc1f3', line: '#6f58b3', brand: '#ffffff', 'on-brand': '#1e1240', paper: '#f8f5ff', 'paper-ink': '#17131f', 'paper-muted': '#565064', machine: '#150c30', machine2: '#33235f', screen: '#e5b8ca', field: '#1f1343', error: '#ffc6bd' },
  },
];

export interface Skill { name: string; years: number; find: string }
export interface Shift { title: string; place: string; from: number; to: number | null; did: string; more: string }

export const site = {
  name: 'Ida Amsel',
  title: 'I am Ida: developer CV template',
  description: 'A CV that comes out of a till. Say how long you have, and the receipt prints a glance, half a minute, a minute or everything.',
  lang: 'en',
  key: 'iam-look',
  palette: 'counter',
  palettes,
  swatch: ['bg', 'machine', 'paper'],
  nav: [
    { href: '/index.html', label: 'Receipt' },
    { href: '/work.html', label: 'Printed' },
    { href: '/match.html', label: 'Your advert' },
    { href: '/contact.html', label: 'Contact' },
  ],
  year: 2027,
  stops: ['a glance', 'half a minute', 'a minute', 'all of it'],
  shifts: [
    { title: 'Lead, till software', place: 'Kornblum Systems', from: 2021, to: null, did: 'The till that goes on selling when the network is gone.', more: 'Six people, one release a month, no release on a Friday. We threw away a third of the code and nobody rang.' },
    { title: 'Developer, printers', place: 'Rolle & Co', from: 2017, to: 2021, did: 'Drivers and layout for receipt and label printers.', more: 'I can tell a paper jam from a full buffer by the sound. It is the one thing from this job I use at parties.' },
    { title: 'Web developer', place: 'Studio Nordlicht', from: 2014, to: 2017, did: 'Shops, from the basket to the invoice.', more: 'Learned here that the invoice is the part people really read.' },
  ] as Shift[],
  skills: [
    { name: 'TypeScript', years: 9, find: 'typescript|javascript|\\bjs\\b|\\bts\\b' },
    { name: 'Rust', years: 5, find: '\\brust\\b' },
    { name: 'C for small devices', years: 7, find: '\\bc\\b(?!#|\\+)|embedded|firmware|microcontroller' },
    { name: 'SQL and SQLite', years: 12, find: 'sql|sqlite|postgres|database' },
    { name: 'Payment terminals', years: 6, find: 'payment|terminal|emv|card reader|checkout' },
    { name: 'Offline first sync', years: 6, find: 'offline|sync' },
    { name: 'Tests that run on the device', years: 8, find: 'test(s|ing|ed)?\\b|\\bqa\\b|\\btdd\\b' },
    { name: 'Accessible interfaces', years: 8, find: 'accessib|wcag|a11y' },
    { name: 'Leading a small team', years: 5, find: 'lead(ing)?\\b|mentor|team lead' },
    { name: 'English and German', years: 20, find: 'english|german' },
  ] as Skill[],
  missing: [
    { name: 'Java', find: '\\bjava\\b' }, { name: 'PHP', find: '\\bphp\\b' }, { name: 'React', find: '\\breact\\b' }, { name: 'Kubernetes', find: 'kubernetes|\\bk8s\\b' },
    { name: 'SAP', find: '\\bsap\\b' }, { name: 'C#', find: 'c#|\\.net\\b' }, { name: 'Python', find: '\\bpython\\b' }, { name: 'Machine learning', find: 'machine learning|\\bai\\b|\\bllm' }, { name: 'Ping-pong', find: 'ping.?pong|table tennis' },
  ],
  advert: 'We make tills for bakeries and look for a developer who knows TypeScript and SQL. You have worked with payment terminals, you write tests, and offline is not a scary word for you. Some Rust and Java would be nice. Good English. We have a ping-pong table.',
  refunds: ['A label printer that printed 400 metres of nothing over a weekend. Since then: a limit, and a phone number on the limit.', 'A rounding rule that was right in one country. Money is whole numbers now.'],
  school: ['Computer science, BSc, Sample University, 2010 to 2014', 'One term of watchmaking. Dropped, but the tweezers stayed.'],
  address: ['Ida Amsel', 'Counter Street 4', '00-000 Sample Town'],
  email: 'ida@example.com',
  free: '1 March 2027',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
