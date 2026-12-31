/*
 * The one file to edit first: names, texts, rides, nights and the colours of the sky.
 * The drawing of a ride is in components/Stall.astro under the same id.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (sky -> --sky).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'opening',
    name: 'Opening night',
    light: { bg: '#ffffff', surface: '#ffffff', ink: '#1b1446', muted: '#575079', line: '#c9c4e0', sky: '#ff8264', night: '#1b1446', 'on-night': '#ffffff', a: '#e0263f', b: '#ffd33d', c: '#ffffff', d: '#1b1446', e: '#2d8fd5', brand: '#1b1446', 'on-brand': '#ffffff', board: '#ffd33d', 'on-board': '#1b1446', error: '#a30d2a' },
    dark: { bg: '#15103a', surface: '#221b52', ink: '#f5f1ff', muted: '#bdb5e0', line: '#463d80', sky: '#7c2438', night: '#0c0826', 'on-night': '#ffffff', a: '#ff5468', b: '#ffd33d', c: '#fff6e8', d: '#0c0826', e: '#58b4f2', brand: '#ffd33d', 'on-brand': '#1b1446', board: '#3a2f7d', 'on-board': '#ffffff', error: '#ffb0bc' },
  },
  {
    id: 'matinee',
    name: 'Matinee',
    light: { bg: '#ffffff', surface: '#ffffff', ink: '#0c2f4a', muted: '#47647a', line: '#bcd0de', sky: '#86cdf5', night: '#0c2f4a', 'on-night': '#ffffff', a: '#e8432e', b: '#ffcf33', c: '#ffffff', d: '#0c2f4a', e: '#17977f', brand: '#0c2f4a', 'on-brand': '#ffffff', board: '#ff9d8a', 'on-board': '#0c2f4a', error: '#a1161c' },
    dark: { bg: '#0b2233', surface: '#13324a', ink: '#eaf6ff', muted: '#a9c5d8', line: '#2f5571', sky: '#17537a', night: '#061521', 'on-night': '#ffffff', a: '#ff6b57', b: '#ffcf33', c: '#f4fbff', d: '#061521', e: '#39c4a8', brand: '#ffcf33', 'on-brand': '#0c2f4a', board: '#6e2b24', 'on-board': '#ffffff', error: '#ffb4ad' },
  },
  {
    id: 'lime',
    name: 'Lime and plum',
    light: { bg: '#ffffff', surface: '#ffffff', ink: '#3a0b3d', muted: '#6d4a70', line: '#d9c3db', sky: '#cbe34f', night: '#3a0b3d', 'on-night': '#ffffff', a: '#d81e78', b: '#ffd84a', c: '#ffffff', d: '#3a0b3d', e: '#2a7fc9', brand: '#3a0b3d', 'on-brand': '#ffffff', board: '#ffb3d6', 'on-board': '#3a0b3d', error: '#a30d3a' },
    dark: { bg: '#240826', surface: '#36113a', ink: '#fbeefc', muted: '#d2b0d5', line: '#5f3364', sky: '#52610f', night: '#150317', 'on-night': '#ffffff', a: '#ff5ba4', b: '#ffd84a', c: '#fff8ea', d: '#150317', e: '#62b3f5', brand: '#cbe34f', 'on-brand': '#240826', board: '#6b1d49', 'on-board': '#ffffff', error: '#ffb3cc' },
  },
];

export const site = {
  name: 'The Midway',
  title: 'The Midway: a funfair on a field, ten nights in June',
  description: 'A free website template for a fair or a festival: a big wheel that turns with the page, twelve rides you pay with a strip of tokens, the order for your evening and ten nights to choose from.',
  lang: 'en',
  key: 'midway-look',
  palette: 'opening',
  palettes,
  swatch: ['sky', 'a', 'b'],
  nav: [
    { href: '/index.html#rides', label: 'Rides' },
    { href: '/index.html#nights', label: 'Nights' },
    { href: '/index.html#field', label: 'The field' },
    { href: '/index.html#showmen', label: 'Bring a ride' },
  ],
  strip: 24,
  packs: [{ tokens: 1, price: 1 }, { tokens: 10, price: 9 }, { tokens: 24, price: 20 }],
  /* `when` is the place in a good evening: aim first, spin, eat, then sit down. Minutes include the queue. */
  rides: [
    { id: 'wheel', name: 'Big Wheel', tokens: 4, minutes: 20, kind: 'slow', when: 9, text: 'Three turns, best after sunset' },
    { id: 'waltzer', name: 'Waltzer', tokens: 3, minutes: 12, kind: 'spin', when: 4, text: 'Spins while it spins' },
    { id: 'dodgems', name: 'Dodgems', tokens: 3, minutes: 14, kind: 'bump', when: 3, text: 'Two in a car, no manners' },
    { id: 'ghost', name: 'Ghost Train', tokens: 3, minutes: 12, kind: 'dark', when: 7, text: 'Built in 1961, still coughs' },
    { id: 'helter', name: 'Helter-Skelter', tokens: 2, minutes: 8, kind: 'slow', when: 2, text: 'Ninety steps up, one mat down' },
    { id: 'pigs', name: 'Pig Carousel', tokens: 2, minutes: 8, kind: 'slow', when: 8, text: 'No horses since the paint ran out' },
    { id: 'chairs', name: 'Flying Chairs', tokens: 3, minutes: 12, kind: 'spin', when: 5, text: 'Keep your shoes on' },
    { id: 'ducks', name: 'Hook a Duck', tokens: 1, minutes: 5, kind: 'aim', when: 0, text: 'Every duck wins a small thing' },
    { id: 'coconuts', name: 'Coconut Shy', tokens: 2, minutes: 5, kind: 'aim', when: 1, text: 'Three balls. They are not glued' },
    { id: 'floss', name: 'Candy Floss', tokens: 2, minutes: 5, kind: 'food', when: 6.4, text: 'Bigger than your head' },
    { id: 'chips', name: 'Hot Chips', tokens: 2, minutes: 10, kind: 'food', when: 6, text: 'Salt, vinegar, wooden fork' },
    { id: 'striker', name: 'High Striker', tokens: 1, minutes: 4, kind: 'aim', when: 0.5, text: 'Hit it square, not hard' },
  ],
  first: ['ducks', 'waltzer', 'chips', 'wheel'],
  nights: [
    { day: 'Friday', date: '4 June', from: 18, to: 23, tags: ['late'], text: 'First night. The first turn of the wheel is free.' },
    { day: 'Saturday', date: '5 June', from: 14, to: 23, tags: ['late'], text: 'Brass band in the coconut shy, as long as they last.' },
    { day: 'Sunday', date: '6 June', from: 14, to: 21, tags: ['quiet'], text: 'Quiet until four: no music, no flashing lights, no horns.' },
    { day: 'Monday', date: '7 June', from: 16, to: 21, tags: ['cheap'], text: 'Every ride is one token. Yes, the wheel too.' },
    { day: 'Tuesday', date: '8 June', from: 16, to: 21, tags: ['quiet'], text: 'Quiet from four to six, and the ghost train keeps its lights on.' },
    { day: 'Wednesday', date: '9 June', from: 16, to: 21, tags: ['cheap'], text: 'Grandparents ride for nothing, with or without a child.' },
    { day: 'Thursday', date: '10 June', from: 16, to: 22, tags: [], text: 'Pig race at eight. The pigs are wooden and still cheat.' },
    { day: 'Friday', date: '11 June', from: 16, to: 23, tags: ['late'], text: 'Dodgems for grown-ups after nine.' },
    { day: 'Saturday', date: '12 June', from: 14, to: 23, tags: ['late'], text: 'Fireworks at half past ten. Dogs would rather stay at home.' },
    { day: 'Sunday', date: '13 June', from: 14, to: 20, tags: ['cheap'], text: 'Last night. Tokens you still have are worth two.' },
  ],
  field: [
    { title: 'Getting here', text: 'The field is behind the old mill, twelve minutes on foot from the station. Follow the light, or the smell of onions.' },
    { title: 'On wheels', text: 'There is a hard path along the whole alley. The wheel has a cabin with a ramp, and Marlo at the gate has the key.' },
    { title: 'If it rains', text: 'We stay open. In a storm the wheel and the chairs stop first, and your tokens keep until next June.' },
  ],
  address: ['The Midway', 'Mill Field', '00-000 Sample Town'],
  email: 'gate@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
