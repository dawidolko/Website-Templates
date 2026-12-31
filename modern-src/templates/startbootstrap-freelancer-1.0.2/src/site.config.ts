/*
 * The one file to edit first: the freelancer, the year, the bookings, the kinds of work and the colours.
 * A booking is a first day and a last day; the planner cuts it at the end of a month by itself.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'turquoise',
    name: 'Turquoise workshop',
    light: { bg: '#3fc4ba', surface: '#ffffff', ink: '#08282a', muted: '#0f3f41', line: '#bcd9d8', brand: '#08282a', 'on-brand': '#ffffff', sheet: '#ffffff', 'sheet-ink': '#10292b', weekend: '#e2efee', window: '#ff9fb8', wall: '#8fb6ff', board: '#ffd23c', teach: '#a5e07a', off: '#cfd6d6', free: '#d3213a', 'on-free': '#ffffff', error: '#8d0d1c' },
    dark: { bg: '#0b4a4a', surface: '#125c5b', ink: '#eafaf8', muted: '#b3dcd8', line: '#2f7a78', brand: '#ffffff', 'on-brand': '#06302f', sheet: '#0a2f30', 'sheet-ink': '#e6f6f4', weekend: '#144546', window: '#e88aa3', wall: '#86aef5', board: '#e8bd35', teach: '#94cc6c', off: '#7b9192', free: '#ff7586', 'on-free': '#2c040a', error: '#ffb8b5' },
  },
  {
    id: 'cherry',
    name: 'Cherry workshop',
    light: { bg: '#c8203f', surface: '#fff0f2', ink: '#ffffff', muted: '#ffe1e6', line: '#ecc5cc', brand: '#ffffff', 'on-brand': '#8f0f29', sheet: '#ffffff', 'sheet-ink': '#321018', weekend: '#f8e6e9', window: '#ffb3a1', wall: '#9ccff0', board: '#ffd75a', teach: '#b4dd8f', off: '#dad2d4', free: '#1d3f9c', 'on-free': '#ffffff', error: '#a30f19' },
    dark: { bg: '#5b0c1d', surface: '#75152a', ink: '#ffeff2', muted: '#f3bcc7', line: '#93384c', brand: '#ffffff', 'on-brand': '#5b0c1d', sheet: '#33070f', 'sheet-ink': '#ffeaee', weekend: '#4b101c', window: '#ec9f8e', wall: '#8bbcdc', board: '#e6c050', teach: '#a1c97d', off: '#93797f', free: '#a9c0ff', 'on-free': '#0d1d52', error: '#ffc0bb' },
  },
  {
    id: 'paper',
    name: 'White workshop',
    light: { bg: '#f1f3f7', surface: '#ffffff', ink: '#151a2b', muted: '#4a526b', line: '#c9d0df', brand: '#1f3fc4', 'on-brand': '#ffffff', sheet: '#ffffff', 'sheet-ink': '#151a2b', weekend: '#e6eaf3', window: '#ffa8c5', wall: '#8fd3ef', board: '#ffe04d', teach: '#a6e3a0', off: '#d2d6df', free: '#1f3fc4', 'on-free': '#ffffff', error: '#a30f19' },
    dark: { bg: '#171c2e', surface: '#232a42', ink: '#eef1fa', muted: '#b3bcd6', line: '#46507a', brand: '#a9baff', 'on-brand': '#0f1a4d', sheet: '#101424', 'sheet-ink': '#e8ecf8', weekend: '#1e2439', window: '#e594b0', wall: '#82c0da', board: '#e4c845', teach: '#93cb8e', off: '#7f879c', free: '#a9baff', 'on-free': '#0f1a4d', error: '#ffb3b0' },
  },
];

export interface Kind { id: string; name: string; days: number; price: number; text: string; bookable: boolean }
export interface Booking { from: string; to: string; kind: string; label: string; sign?: string }

export const site = {
  name: 'Freely Signs',
  title: 'Lou Freely: freelance sign writer portfolio template',
  description: 'A freelancer’s portfolio that starts with the calendar: say what needs a sign and see the first free days of the year.',
  lang: 'en',
  key: 'freely-look',
  palette: 'turquoise',
  palettes,
  swatch: ['bg', 'free', 'board'],
  nav: [
    { href: '/index.html', label: 'Year' },
    { href: '/signs.html', label: 'Signs' },
    { href: '/lou.html', label: 'Lou' },
    { href: '/book.html', label: 'Book' },
  ],
  year: 2027,
  kinds: [
    { id: 'board', name: 'A board or an A-frame', days: 1, price: 280, text: 'board', bookable: true },
    { id: 'window', name: 'A shop window', days: 3, price: 840, text: 'window', bookable: true },
    { id: 'wall', name: 'A whole wall', days: 8, price: 2600, text: 'wall', bookable: true },
    { id: 'teach', name: 'A course for six', days: 2, price: 960, text: 'course', bookable: true },
    { id: 'off', name: 'Away', days: 0, price: 0, text: 'away', bookable: false },
  ] as Kind[],
  bookings: [
    { from: '2027-01-01', to: '2027-01-01', kind: 'off', label: 'New Year' },
    { from: '2027-01-04', to: '2027-01-06', kind: 'window', label: 'Fresh at Six', sign: 'bakery' },
    { from: '2027-01-11', to: '2027-01-20', kind: 'wall', label: 'Lux Cinema', sign: 'cinema' },
    { from: '2027-01-25', to: '2027-01-25', kind: 'board', label: 'Menu' },
    { from: '2027-01-28', to: '2027-01-29', kind: 'teach', label: 'Brush course' },
    { from: '2027-02-02', to: '2027-02-04', kind: 'window', label: 'Otto, barber', sign: 'barber' },
    { from: '2027-02-08', to: '2027-02-19', kind: 'wall', label: 'Fish hall, north side', sign: 'fish' },
    { from: '2027-02-24', to: '2027-02-24', kind: 'board', label: 'Pears' },
    { from: '2027-03-01', to: '2027-03-03', kind: 'window', label: 'Radio Repair', sign: 'radio' },
    { from: '2027-03-11', to: '2027-03-12', kind: 'teach', label: 'Brush course' },
    { from: '2027-03-22', to: '2027-04-02', kind: 'off', label: 'By the sea' },
    { from: '2027-04-07', to: '2027-04-09', kind: 'window', label: 'Bookshop' },
    { from: '2027-04-19', to: '2027-04-28', kind: 'wall', label: 'School yard' },
    { from: '2027-05-05', to: '2027-05-05', kind: 'board', label: 'Ice' },
    { from: '2027-05-11', to: '2027-05-13', kind: 'window', label: 'Flower shop' },
    { from: '2027-05-27', to: '2027-05-28', kind: 'teach', label: 'Brush course' },
    { from: '2027-06-07', to: '2027-06-16', kind: 'wall', label: 'Swimming baths' },
    { from: '2027-06-23', to: '2027-06-24', kind: 'board', label: 'Fruit stand', sign: 'fruit' },
    { from: '2027-07-12', to: '2027-07-30', kind: 'off', label: 'Too hot to paint' },
    { from: '2027-08-09', to: '2027-08-11', kind: 'window', label: 'Bicycle shop' },
    { from: '2027-09-06', to: '2027-09-15', kind: 'wall', label: 'Market hall' },
    { from: '2027-09-23', to: '2027-09-24', kind: 'teach', label: 'Brush course' },
    { from: '2027-10-12', to: '2027-10-14', kind: 'window', label: 'Tea room' },
    { from: '2027-11-08', to: '2027-11-10', kind: 'window', label: 'Toy shop' },
    { from: '2027-12-20', to: '2027-12-31', kind: 'off', label: 'Home' },
  ] as Booking[],
  signs: [
    { id: 'bakery', name: 'Fresh at Six', what: 'Bakery window, gold paint from the inside', text: 'Written in mirror image, from the warm side. The baker held the lamp.', kind: 'window' },
    { id: 'fish', name: 'Fish hall', what: 'Round board, enamel, 1.4 metres', text: 'Has to be read from the bridge. We stood on the bridge.', kind: 'board' },
    { id: 'cinema', name: 'Lux', what: 'Wall above the entrance, 9 by 3 metres', text: 'The bulbs are paint too. People still ask who changes them.', kind: 'wall' },
    { id: 'fruit', name: 'Pears, today', what: 'A-frame in chalk paint', text: 'The price is on a loose plate. Prices move, letters should not.', kind: 'board' },
    { id: 'radio', name: 'Radio repair', what: 'Shop window and door', text: 'Three colours, no gradient, no sticker. Will outlive the radios.', kind: 'window' },
    { id: 'barber', name: 'Otto', what: 'Barber, hanging sign with two sides', text: 'Otto wanted scissors on it. We agreed on a moustache.', kind: 'board' },
  ],
  cv: {
    lead: 'Letters on glass, wood and walls, with a brush. By the day, since 2016.',
    work: [
      { years: '2016 to today', title: 'Freelance sign writer', text: 'Shops, cinemas, markets and one ferry.' },
      { years: '2012 to 2016', title: 'Workshop hand at Letter & Sons', text: 'Two years of cleaning brushes, two of using them.' },
      { years: '2009 to 2012', title: 'Graphic design', text: 'Sample School of Design. Diploma about the letter R.' },
    ],
    can: ['Gilding on glass', 'Enamel and chalk paint', 'Walls up to nine metres, with a lift licence', 'Drawing the letter that no font has', 'Courses for six people, brushes included'],
    rules: ['A day is eight hours and one long coffee.', 'The price has the paint in it, not the scaffold.', 'Rain moves the wall, not the window.', 'You may move a date once, up to a week before.'],
  },
  address: ['Freely Signs', 'Brush Lane 21, back yard', '00-000 Sample Town'],
  email: 'lou@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
