/*
 * The one file to edit first: name, acts, evenings, dates, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (coat -> --coat).
 * The drawings of the acts stand in lib/acts.ts.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'top',
    name: 'Big top',
    light: { bg: '#ff8a4f', ink: '#1f0b2e', muted: '#47201f', line: '#cf5e25', brand: '#1f0b2e', 'on-brand': '#ffffff', hall: '#ffe9dc', slab: '#1f0b2e', coat: '#d3154e', second: '#0c6fa8', skin: '#8a4b2f', tool: '#1f0b2e', surface: '#ffffff', error: '#8a0c10' },
    dark: { bg: '#2a1023', ink: '#ffeee4', muted: '#ddb3a8', line: '#63384f', brand: '#ff8a4f', 'on-brand': '#2a0d05', hall: '#3d1a33', slab: '#120511', coat: '#ff5a86', second: '#5fc0f2', skin: '#c98a66', tool: '#ffeee4', surface: '#371629', error: '#ffb1a8' },
  },
  {
    id: 'sea',
    name: 'Sea lion',
    light: { bg: '#5cc3c0', ink: '#06222b', muted: '#143f47', line: '#2f9793', brand: '#06222b', 'on-brand': '#ffffff', hall: '#e2f6f4', slab: '#06222b', coat: '#c42a1c', second: '#5a2a8a', skin: '#8a4b2f', tool: '#06222b', surface: '#ffffff', error: '#7d0c0c' },
    dark: { bg: '#062028', ink: '#e4f7f6', muted: '#9ccac9', line: '#24545c', brand: '#5cc3c0', 'on-brand': '#04191f', hall: '#0e333c', slab: '#020d11', coat: '#ff7a66', second: '#c3a0f5', skin: '#c98a66', tool: '#e4f7f6', surface: '#0c2b34', error: '#ffb1a8' },
  },
  {
    id: 'saw',
    name: 'Sawdust',
    light: { bg: '#f2f0ea', ink: '#1b1a17', muted: '#5a564c', line: '#c9c3b3', brand: '#1746c7', 'on-brand': '#ffffff', hall: '#ffffff', slab: '#1b1a17', coat: '#1746c7', second: '#e03c1f', skin: '#8a4b2f', tool: '#1b1a17', surface: '#ffffff', error: '#a3200f' },
    dark: { bg: '#191816', ink: '#f5f2ea', muted: '#bfb9aa', line: '#48443a', brand: '#9db7ff', 'on-brand': '#0a1c56', hall: '#26241f', slab: '#090908', coat: '#8fabff', second: '#ff8a6c', skin: '#c98a66', tool: '#f5f2ea', surface: '#242219', error: '#ffb1a8' },
  },
];

export const site = {
  name: 'Agile',
  title: 'Agile: agency for acrobats website template',
  description: 'A free one-page website template for an agency that sends acrobats to your event: set the height of your ceiling, see which act fits, and put an evening together.',
  lang: 'en',
  key: 'agile-look',
  palette: 'top',
  palettes,
  swatch: ['bg', 'coat', 'second'],
  nav: [
    { href: '#room', label: 'Your room' },
    { href: '#evening', label: 'Your evening' },
    { href: '#dates', label: 'See them live' },
    { href: '#us', label: 'Us' },
    { href: '#write', label: 'Write' },
  ],
  /* high and wide in centimetres, minutes on stage, price for one evening. */
  acts: [
    { id: 'tower', name: 'Three-high', who: 'The Kowal sisters', high: 490, wide: 300, minutes: 9, price: 1450, text: 'Three women, one on the shoulders of the other. The top one reads out the raffle, if you ask.' },
    { id: 'fold', name: 'Folded', who: 'Min', high: 180, wide: 220, minutes: 6, price: 520, text: 'Puts her feet beside her ears and has a normal conversation. Works on a dinner table.' },
    { id: 'hands', name: 'On two canes', who: 'Ferran', high: 330, wide: 220, minutes: 7, price: 640, text: 'Stands on his hands on two sticks and takes his time. The room gets very quiet.' },
    { id: 'juggle', name: 'Five and a coffee', who: 'Odile', high: 440, wide: 260, minutes: 8, price: 560, text: 'Five balls in the air and a cup on her head. The cup is full.' },
    { id: 'wheel', name: 'The wheel', who: 'Yaro', high: 230, wide: 800, minutes: 6, price: 780, text: 'One man in one big ring that turns like a coin on a table. Needs a floor without a carpet.' },
    { id: 'pole', name: 'Six metres of pole', who: 'Tavo and Ruth', high: 640, wide: 420, minutes: 8, price: 1180, text: 'They run up it. One of them comes down head first and stops a hand above the floor.' },
    { id: 'silk', name: 'Silk', who: 'Ama', high: 820, wide: 420, minutes: 7, price: 990, text: 'Two lengths of cloth and no net. We need one hook that carries a small car.' },
    { id: 'board', name: 'The board', who: 'Trio Bascule', high: 760, wide: 760, minutes: 9, price: 1890, text: 'One jumps down, one flies up. For big halls, old barns and railway stations.' },
    { id: 'wire', name: 'Low wire', who: 'Madame Ilse, 71', high: 400, wide: 980, minutes: 10, price: 1100, text: 'Walks two metres above you with an umbrella and tells what went wrong in 1974.' },
  ],
  dates: [
    { date: '2027-02-12', what: 'Silk and Folded', where: 'Tram depot, Port Alder' },
    { date: '2027-03-06', what: 'Low wire', where: 'Market hall, Lower Tarn' },
    { date: '2027-04-17', what: 'All nine', where: 'Our own barn, Weir Town' },
    { date: '2027-05-22', what: 'The board', where: 'Station forecourt, Mill Bay' },
  ],
  plans: [
    { name: 'One act', price: 'from €520', text: 'Twenty minutes in the building, seven of them on stage. Music and a mat come along.' },
    { name: 'An evening', price: 'from €1,600', text: 'Two to four acts between your courses, and one person of ours who looks at the clock.' },
    { name: 'A whole festival', price: 'ask us', text: 'Stage, light, riggers, insurance and nine people who eat a lot.' },
  ],
  people: [
    { name: 'Petra Lund', text: 'Flew on the board for sixteen years. Now she measures ceilings and says no.' },
    { name: 'Osman', text: 'Rigger. Hangs on every hook himself before anybody else may.' },
    { name: 'Coco', text: 'Books, contracts, trains. Can juggle three, but only on the phone.' },
  ],
  phone: '+00 000 000 038',
  email: 'hup@example.com',
  address: ['Agile Agency', 'The Barn, Hoop Lane', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
