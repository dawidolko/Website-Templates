/*
 * The one file to edit first: name, texts, cities, plans and colours.
 * The twelve thread colours follow the order of the standard TIA-598 for real cables: blue, orange, green, brown, slate,
 * white, red, black, yellow, violet, rose, aqua.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 */
import type { Palette, Tokens } from './lib/look';

const threads = (list: string[]): Tokens => Object.fromEntries(list.map((colour, index) => [`t${index + 1}`, colour]));
const day = threads(['#1457d6', '#f07800', '#1f9a4c', '#87552c', '#7d8a96', '#c9d2d9', '#d9202e', '#15181c', '#f2c500', '#7c3fc4', '#f07aa8', '#12b0c4']);
const night = threads(['#5b93ff', '#ff9a3d', '#4fd07f', '#c08a58', '#9fadba', '#ffffff', '#ff5b66', '#5a6675', '#ffdd4a', '#b286f2', '#ff9cc2', '#4fdcee']);

const palettes: Palette[] = [
  {
    id: 'daylight',
    name: 'Daylight',
    light: { bg: '#ffffff', surface: '#eef2f5', ink: '#10202c', muted: '#4a5a66', line: '#c3ced6', brand: '#1457d6', 'on-brand': '#ffffff', sheath: '#10202c', 'on-sheath': '#ffffff', yarn: '#f2c500', error: '#b01226', ...day },
    dark: { bg: '#0f1d29', surface: '#1a2c3a', ink: '#f0f5f8', muted: '#aabac6', line: '#3a4f5f', brand: '#8ab4ff', 'on-brand': '#081a38', sheath: '#05090d', 'on-sheath': '#ffffff', yarn: '#ffdd4a', error: '#ffadb4', ...night },
  },
  {
    id: 'duct',
    name: 'Duct',
    light: { bg: '#c8d6dc', surface: '#e6eef1', ink: '#0f2228', muted: '#3b5058', line: '#97acb5', brand: '#a51522', 'on-brand': '#ffffff', sheath: '#a51522', 'on-sheath': '#ffffff', yarn: '#f2c500', error: '#9c0f22', ...day, t5: '#66747f', t6: '#ffffff' },
    dark: { bg: '#1c2b31', surface: '#293c44', ink: '#eff6f8', muted: '#afc3cb', line: '#4a626c', brand: '#ff9aa0', 'on-brand': '#3a060b', sheath: '#7d1420', 'on-sheath': '#ffffff', yarn: '#ffdd4a', error: '#ffb3b8', ...night },
  },
  {
    id: 'meadow',
    name: 'Meadow',
    light: { bg: '#e2f0c8', surface: '#f7fceb', ink: '#14290f', muted: '#435a3a', line: '#b0c793', brand: '#1d5e2b', 'on-brand': '#ffffff', sheath: '#e36a00', 'on-sheath': '#1d0d00', yarn: '#f7f7ee', error: '#a01424', ...day, t6: '#ffffff' },
    dark: { bg: '#15290f', surface: '#223b1b', ink: '#f1f9e4', muted: '#b6cda5', line: '#44633a', brand: '#a9e08c', 'on-brand': '#0f260a', sheath: '#e36a00', 'on-sheath': '#1d0d00', yarn: '#f7f7ee', error: '#ffb2b2', ...night },
  },
];

export const site = {
  name: 'Fiber Twelve',
  title: 'Fiber Twelve: hosting website template',
  description: 'A free website template for a hosting company with several pages: twelve glass threads to twelve cities with the real time of light, a plan finder, a network page and help with a search.',
  lang: 'en',
  key: 'fiber-twelve-look',
  palette: 'daylight',
  palettes,
  swatch: ['bg', 'sheath', 'brand'],
  nav: [
    { href: '/plans.html', label: 'Plans' },
    { href: '/network.html', label: 'Network' },
    { href: '/help.html', label: 'Help' },
  ],
  /* Where the servers stand, and twelve cities with their place on earth. */
  home: { name: 'Kraków', at: [50.06, 19.94] as [number, number] },
  cities: [
    { name: 'Vienna', at: [48.21, 16.37] },
    { name: 'Berlin', at: [52.52, 13.4] },
    { name: 'Stockholm', at: [59.33, 18.07] },
    { name: 'Paris', at: [48.86, 2.35] },
    { name: 'London', at: [51.51, -0.13] },
    { name: 'Madrid', at: [40.42, -3.7] },
    { name: 'Dubai', at: [25.2, 55.27] },
    { name: 'New York', at: [40.71, -74.01] },
    { name: 'Tokyo', at: [35.68, 139.69] },
    { name: 'Cape Town', at: [-33.92, 18.42] },
    { name: 'São Paulo', at: [-23.55, -46.63] },
    { name: 'Sydney', at: [-33.87, 151.21] },
  ] as { name: string; at: [number, number] }[],
  plans: [
    { id: 'thread', name: 'One thread', threads: 1, price: 4, sites: 1, space: 10, mail: 5, text: 'For one site that should simply be there.' },
    { id: 'pair', name: 'A pair', threads: 2, price: 9, sites: 5, space: 50, mail: 25, text: 'One to work on, one for the visitors.' },
    { id: 'half', name: 'Half a cable', threads: 6, price: 22, sites: 25, space: 200, mail: 150, text: 'For studios that look after other people’s sites.' },
    { id: 'cable', name: 'The whole cable', threads: 12, price: 60, sites: 200, space: 1000, mail: 1000, text: 'Your own machine, with us holding the other end.' },
  ],
  included: ['Certificates that renew themselves', 'A copy every night, kept for 30 days', 'PHP, Node and Python, side by side', 'SSH, Git and a plain control panel', 'One person who answers, not a queue number'],
  works: [
    { date: '2027-01-12', thread: 3, title: 'New splice on the green thread', text: 'Stockholm goes the long way round from 02:00 to 04:00. Pages to the north are about a blink slower.' },
    { date: '2027-01-26', thread: 0, title: 'Batteries in the second room', text: 'We swap them one by one. Nothing goes dark.' },
    { date: '2027-02-09', thread: 7, title: 'More light to Dubai', text: 'A stronger laser on the red thread. Ten minutes at 03:30 without this route.' },
  ],
  questions: [
    { group: 'Start', q: 'How do I bring my old site over?', a: 'Give us the login of the old place. We copy files, database and mail, you check it at a hidden address, then the domain moves. The old site stays up until you say stop.' },
    { group: 'Start', q: 'Do I need to buy a domain from you?', a: 'No. Keep it where it is and point it to us. If you want one bill, you can move it here for the price of one year.' },
    { group: 'Speed', q: 'Why is my site slow in Australia?', a: 'Light needs about 150 milliseconds through glass to Sydney and back, whatever anybody sells you. We keep copies of pictures and styles nearer to the reader, so that it happens once and not forty times.' },
    { group: 'Speed', q: 'Is fibre faster than copper?', a: 'Hardly, over a short distance. A signal in copper is about as quick as light in glass. Glass carries far more at the same time, and it reaches eighty kilometres before anybody has to make it louder.' },
    { group: 'Mail', q: 'Which settings does my mail program need?', a: 'Your address as the user name, imap on port 993 and smtp on port 465, both with TLS. The panel has a button that sends them to your phone.' },
    { group: 'Mail', q: 'My letters land in spam. Why?', a: 'Mostly a missing record in the domain. The panel checks SPF, DKIM and DMARC and tells you which line to copy where.' },
    { group: 'Money', q: 'What happens when I need more than my plan has?', a: 'Nothing on that day. We write to you, and if it stays that way for a month, you choose the next plan or tidy up.' },
    { group: 'Money', q: 'How do I leave?', a: 'With one button. You get an archive with files, database and mail, and we refund the months you have not used.' },
    { group: 'Trouble', q: 'The site shows an error 500. What now?', a: 'Open the log in the panel, the last line usually names the file. If you changed something today, put yesterday’s copy back with one click and look in peace.' },
    { group: 'Trouble', q: 'Somebody got into my site. What do I do first?', a: 'Call us, at any hour. We take it offline, keep a copy as evidence and put back the last clean night. Then we look for the door together.' },
  ],
  desk: { phone: '+00 000 000 012', from: 7, to: 22 },
  address: ['Fiber Twelve', 'Cable Yard 12', '00-000 Sample Town'],
  email: 'light@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
