/*
 * The one file to edit first: the two names, the day, the programme, the guide and the two threads.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (one -> --one).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'poppy',
    name: 'Poppy and sky',
    light: { bg: '#ffffff', surface: '#e6f3fc', ink: '#13223c', muted: '#4d5d78', line: '#bfd6e8', brand: '#13223c', 'on-brand': '#ffffff', accent: '#ffd9d3', 'on-accent': '#13223c', one: '#dd2b1f', two: '#1f80cc', error: '#b3141c' },
    dark: { bg: '#0e1a30', surface: '#182a49', ink: '#f1f7ff', muted: '#aabdd8', line: '#34486b', brand: '#f1f7ff', 'on-brand': '#0e1a30', accent: '#5b2430', 'on-accent': '#f1f7ff', one: '#ff6a5a', two: '#5bb8f8', error: '#ffb1ab' },
  },
  {
    id: 'garden',
    name: 'Leaf and peony',
    light: { bg: '#ffffff', surface: '#ffeaf1', ink: '#10301f', muted: '#4a6355', line: '#efc0d1', brand: '#10301f', 'on-brand': '#ffffff', accent: '#cdeed9', 'on-accent': '#10301f', one: '#0d8249', two: '#e0357f', error: '#a8121f' },
    dark: { bg: '#0c2519', surface: '#163726', ink: '#f2fbf5', muted: '#abc9b8', line: '#315a45', brand: '#f2fbf5', 'on-brand': '#0c2519', accent: '#5b2440', 'on-accent': '#f2fbf5', one: '#58d391', two: '#ff80b3', error: '#ffb1ab' },
  },
  {
    id: 'plum',
    name: 'Plum and apricot',
    light: { bg: '#ffffff', surface: '#fff0dc', ink: '#33112b', muted: '#6d4c65', line: '#efcfa4', brand: '#33112b', 'on-brand': '#ffffff', accent: '#f1d9ec', 'on-accent': '#33112b', one: '#8c1d6e', two: '#e0620d', error: '#a8121f' },
    dark: { bg: '#2a0e24', surface: '#401a38', ink: '#fff5ea', muted: '#dab8d0', line: '#67385c', brand: '#fff5ea', 'on-brand': '#2a0e24', accent: '#6b3a16', 'on-accent': '#fff5ea', one: '#f08cd2', two: '#ffa65c', error: '#ffb9b3' },
  },
];

export const couple = { one: 'Mira', two: 'Oskar' };

export const day = { iso: '2027-06-12', start: '14:00', text: 'Saturday 12 June 2027', place: 'The Old Brewery', town: 'Sample City' };

export const programme = [
  { time: '13:15', title: 'Bus from the station', text: 'It is green and it waits for nobody. Well, for grandmothers.' },
  { time: '14:00', title: 'The knot', text: 'Under the olive tree. Twenty minutes, one song, bring a handkerchief.', knot: true },
  { time: '14:45', title: 'Lemonade and photographs', text: 'You may hide in the garden. We will find you for the big one.' },
  { time: '16:30', title: 'Dinner', text: 'Long tables, no seating plan, three soups. Speeches stop when the cake arrives.' },
  { time: '19:00', title: 'Dancing', text: 'A band until ten, then a cousin with a laptop.' },
  { time: '22:00', title: 'Lights in the tree', text: 'Hot broth outside for everybody who has lost their shoes.' },
  { time: '01:30', title: 'Last bus', text: 'Same bus, slower. It stops at both hotels.' },
];

export const story = [
  { when: 'The first evening', one: 'He was in my seat on the night train. He had already eaten my sandwich.', two: 'It was my seat. The sandwich had no name on it.' },
  { when: 'The first dinner', one: 'He made soup. It was orange. That is all I can say about it.', two: 'She had two bowls. I counted.' },
  { when: 'The first flat', one: 'Forty square metres and his bicycle.', two: 'Forty square metres and her opinion of my bicycle.' },
  { when: 'The question', one: 'I asked him. In the rain, at the tram stop.', two: 'I was about to. I had the ring in the wrong coat.' },
];

export const gifts = [
  { id: 'soup', name: 'A big soup pot', text: 'So that history can repeat itself.' },
  { id: 'tree', name: 'A cherry tree', text: 'A small one. There is a hole ready for it.' },
  { id: 'chairs', name: 'Two folding chairs', text: 'For the balcony, which is one chair deep.' },
  { id: 'train', name: 'Night train tickets', text: 'Two seats, clearly numbered.' },
  { id: 'lamp', name: 'A reading lamp', text: 'One of us reads until two.' },
  { id: 'recipe', name: 'Your best recipe', text: 'By hand, with the stains.' },
];

export const beds = [
  { name: 'Rooms in the brewery', far: 'Upstairs', text: 'Eleven rooms, old doors, no lift. First for people with small children.' },
  { name: 'Sample Station Hotel', far: '10 minutes by bus', text: 'Plain and clean. Breakfast until noon on Sunday, we asked.' },
  { name: 'The camping meadow', far: '4 minutes on foot', text: 'Bring a tent and a torch. There are proper showers.' },
];

export const questions = [
  { q: 'What do we wear?', a: 'Something you can dance and spill soup in. The garden is grass, so think about your heels.' },
  { q: 'May we bring the children?', a: 'Yes. There is a room with cushions and somebody sensible in it until ten.' },
  { q: 'Can we take pictures?', a: 'All day, only not during the twenty minutes under the tree.' },
  { q: 'What if it rains?', a: 'Then we marry in the hall where they used to roll the barrels. It smells nice.' },
  { q: 'Who do we call when we are lost?', a: 'Not us. The number at the bottom of the page belongs to a friend with a map.' },
];

export const site = {
  name: `${couple.one} and ${couple.two}`,
  title: 'Mira and Oskar tie the knot on 12 June 2027',
  description: 'A wedding page made of two threads: the programme, the story told twice, the guide for guests and the answer card.',
  lang: 'en',
  key: 'lovely-wedding-look',
  palette: 'poppy',
  palettes,
  swatch: ['one', 'two'],
  nav: [
    { href: '/index.html', label: 'The day' },
    { href: '/guide.html', label: 'Guide' },
    { href: '/rsvp.html', label: 'Are you coming?' },
  ],
  phone: '+00 000 000 000',
  email: 'knot@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
