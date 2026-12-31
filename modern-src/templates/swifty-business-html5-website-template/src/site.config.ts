/*
 * The one file to edit first: name, texts, vans, prices, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 * What can be loaded, with its real size, stands in lib/things.ts.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'red',
    name: 'Red van',
    light: { bg: '#d3281a', ink: '#ffffff', muted: '#ffe3de', line: '#ee7d72', surface: '#ffffff', 'surface-ink': '#1d1413', 'surface-muted': '#5f4f4d', 'surface-line': '#dccfcd', brand: '#1d1413', 'on-brand': '#ffffff', van: '#ffffff', inside: '#f3e2df', blanket: '#3b63b8', kitchen: '#e4e9ec', box: '#c99a5e', odd: '#ffd23e', error: '#a3130a' },
    dark: { bg: '#3a0d09', ink: '#fff3f1', muted: '#e6bbb5', line: '#7a342d', surface: '#22110f', 'surface-ink': '#fbeeec', 'surface-muted': '#cdb0ac', 'surface-line': '#55332f', brand: '#ff9d92', 'on-brand': '#330a06', van: '#cf3a2c', inside: '#5a1c16', blanket: '#5f86d8', kitchen: '#c9d1d6', box: '#c99a5e', odd: '#ffd23e', error: '#ffb3aa' },
  },
  {
    id: 'green',
    name: 'Green van',
    light: { bg: '#0b5f43', ink: '#ffffff', muted: '#d3efe3', line: '#4d9a7f', surface: '#ffffff', 'surface-ink': '#0f1f19', 'surface-muted': '#48594f', 'surface-line': '#cbd9d2', brand: '#0f1f19', 'on-brand': '#ffffff', van: '#fff7d6', inside: '#d8e8d8', blanket: '#d9583b', kitchen: '#e4e9ec', box: '#c99a5e', odd: '#ffd23e', error: '#a3130a' },
    dark: { bg: '#07271d', ink: '#eefaf4', muted: '#a9cfbf', line: '#2f5f4d', surface: '#0f3527', 'surface-ink': '#eefaf4', 'surface-muted': '#a9cfbf', 'surface-line': '#2f5f4d', brand: '#ffe27a', 'on-brand': '#2a2200', van: '#e9dca6', inside: '#1a4a37', blanket: '#e27a5f', kitchen: '#c9d1d6', box: '#c99a5e', odd: '#ffd23e', error: '#ffb3aa' },
  },
  {
    id: 'sky',
    name: 'Blue van',
    light: { bg: '#9fd0f5', ink: '#0c1d33', muted: '#2c4260', line: '#6da3cf', surface: '#ffffff', 'surface-ink': '#0c1d33', 'surface-muted': '#45566c', 'surface-line': '#c9d7e4', brand: '#0c1d33', 'on-brand': '#ffffff', van: '#1f4fa3', inside: '#d7ebfa', blanket: '#e0452f', kitchen: '#ffffff', box: '#c99a5e', odd: '#ffd23e', error: '#a3130a' },
    dark: { bg: '#0c2038', ink: '#eef6ff', muted: '#a9c3de', line: '#2f5177', surface: '#14304f', 'surface-ink': '#eef6ff', 'surface-muted': '#a9c3de', 'surface-line': '#35587e', brand: '#9fd0f5', 'on-brand': '#0a1a2c', van: '#3f78cf', inside: '#1b3d63', blanket: '#ee6a54', kitchen: '#d6dfe6', box: '#c99a5e', odd: '#ffd23e', error: '#ffb3aa' },
  },
];

export const site = {
  name: 'Swifty',
  title: 'Swifty: removal company website template',
  description: 'A free website template for a removal company: load your furniture into a van in 3D, see the size and the price, and get the list of the weeks before the move.',
  lang: 'en',
  key: 'swifty-look',
  palette: 'red',
  palettes,
  swatch: ['bg', 'van', 'blanket'],
  nav: [
    { href: '/index.html', label: 'Load the van' },
    { href: '/weeks.html', label: 'The weeks before' },
    { href: '/prices.html', label: 'Prices' },
    { href: '/crew.html', label: 'Crew' },
    { href: '/book.html', label: 'Book' },
  ],
  /* Inside measures in metres; price for the van with its crew, per hour. */
  vans: [
    { id: 'minnow', name: 'Minnow', long: 2.6, wide: 1.75, high: 1.85, crew: 2, hour: 55, text: 'Fits every parking space in the old town.' },
    { id: 'heron', name: 'Heron', long: 4.2, wide: 2.05, high: 2.2, crew: 2, hour: 72, text: 'Has a lift at the back, so nobody carries the washing machine.' },
    { id: 'ox', name: 'Ox', long: 7.2, wide: 2.4, high: 2.4, crew: 4, hour: 118, text: 'For houses, cellars and everything that was in the loft.' },
  ],
  extras: [
    { name: 'We pack the boxes for you', price: '€34 an hour', text: 'Two people, paper included. A kitchen takes about three hours.' },
    { name: 'Boxes, new or used', price: '€3 or €1', text: 'Used ones have had one life already and hold just as well. We buy both back.' },
    { name: 'Piano', price: '€140', text: 'Two more people, a sledge and a lot of quiet.' },
    { name: 'No-parking signs', price: '€65', text: 'We ask the city and put them up four days before.' },
    { name: 'Store it with us', price: '€9 a m³ a month', text: 'Dry, locked and on the ground floor.' },
  ],
  weeks: [
    { before: 56, title: 'Give notice for the old place', text: 'In writing. Ask for the day on which somebody comes to look at it.' },
    { before: 49, title: 'Walk through every room and count', text: 'The van on our first page does the sums. Do not forget the cellar.' },
    { before: 42, title: 'Book the van', text: 'Fridays and the last day of a month go first.' },
    { before: 35, title: 'Give away what will not come along', text: 'Everything that stays costs nothing to carry.' },
    { before: 28, title: 'Order electricity and internet for the new address', text: 'The internet takes longest. It always does.' },
    { before: 21, title: 'Start with the books', text: 'Small boxes, half full of books, the rest with something light.' },
    { before: 14, title: 'Send your new address round', text: 'Bank, doctor, work, school, insurance, the post.' },
    { before: 7, title: 'Empty the freezer', text: 'Cook what is in it. It has to be dry before it travels.' },
    { before: 3, title: 'Measure the big things and the doors', text: 'And the bend in the stairs, the thing nobody measures.' },
    { before: 1, title: 'Pack one box for the first night', text: 'Kettle, sheets, chargers, toilet paper, a screwdriver. It travels with you.' },
    { before: 0, title: 'Moving day', text: 'We ring at eight. Coffee is welcome, lifting is ours.' },
    { before: -7, title: 'Hand back the old keys', text: 'Read the meters together and take a picture of them.' },
  ],
  crew: [
    { name: 'Greta', role: 'drives the Ox', text: 'Turns seven metres of lorry in a street made for horses. Do not talk to her while she does it.' },
    { name: 'Tomek', role: 'packs', text: 'Has wrapped more than one stuffed pike. Writes on every box what is in it, and means it.' },
    { name: 'Aino', role: 'loads', text: 'Sees a gap of forty centimetres and knows which of your things it was made for.' },
    { name: 'Bruno', role: 'carries pianos', text: 'Plays them afterwards, if you ask, to prove that nothing went missing.' },
    { name: 'Lale', role: 'answers the phone', text: 'Moved eleven times before she was twenty. Knows what you forgot.' },
    { name: 'Per', role: 'takes things apart', text: 'Keeps the screws of every wardrobe in a bag on that wardrobe. Yes, always.' },
  ],
  address: ['Swifty Removals', 'Yard 3, Harness Lane', '00-000 Sample Town'],
  phone: '+00 000 000 030',
  email: 'van@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
