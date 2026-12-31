/*
 * The one file to edit first: names, the day in ten hops, lessons, clubs, dinners, prices and the colour of the yard.
 * The page is a yard: bg is the ground, ink the white paint, sun, sky, leaf and rose the coloured paints, on-paint the letters on them.
 */
import type { Palette } from './lib/look';

const paint = { ink: '#ffffff', line: '#ffffff', brand: '#ffffff', sun: '#ffd23c', sky: '#a5dcff', leaf: '#b4ec9a', rose: '#ffc0cb', 'on-paint': '#15181b', 'on-accent': '#15181b' };
const palettes: Palette[] = [
  {
    id: 'asphalt',
    name: 'Asphalt',
    light: { ...paint, bg: '#434a52', surface: '#363c43', muted: '#dfe4e8', 'on-brand': '#15181b', accent: '#ffd23c', error: '#ffd0d0' },
    dark: { ...paint, bg: '#15181b', surface: '#23282d', muted: '#c3cbd1', 'on-brand': '#15181b', accent: '#ffd23c', error: '#ffb9b9' },
  },
  {
    id: 'court',
    name: 'Red court',
    light: { ...paint, bg: '#a03325', surface: '#852719', muted: '#ffe6e0', 'on-brand': '#2a0b06', accent: '#ffd23c', error: '#ffe08a' },
    dark: { ...paint, bg: '#33100a', surface: '#4a1a12', muted: '#f0c9c1', 'on-brand': '#2a0b06', accent: '#ffd23c', error: '#ffe08a' },
  },
  {
    id: 'pitch',
    name: 'Blue pitch',
    light: { ...paint, bg: '#1b58a0', surface: '#134580', muted: '#dcebff', 'on-brand': '#051b36', accent: '#ffd23c', error: '#ffd0d0' },
    dark: { ...paint, bg: '#0a1f3a', surface: '#143157', muted: '#bcd2ef', 'on-brand': '#051b36', accent: '#ffd23c', error: '#ffb9b9' },
  },
];

/* Ten hops of the day. Two squares side by side happen at the same time: one foot in each. */
export const hops = [
  { from: '07:30', name: 'The gate', text: 'Somebody stands at the gate and knows your name. Until eight there is tea, a carpet and the quiet corner.', paint: 'sun' },
  { from: '08:00', name: 'The circle', text: 'Everybody sits so that everybody can be seen. Who has a loose tooth? What is the weather? Then we start.', paint: '' },
  { from: '08:20', name: 'Numbers', text: 'Shops, bridges, football tables. A wrong answer goes on the board, because it is usually the interesting one.', paint: 'sky' },
  { from: '09:55', name: 'Break, loud side', text: 'Balls, ropes, shouting. The yard is yours, all of it, also when it rains a little.', paint: 'rose' },
  { from: '09:55', name: 'Break, quiet side', text: 'Benches, chalk, two trees. Nobody asks why you are sitting here.', paint: 'leaf' },
  { from: '10:20', name: 'Reading', text: 'Twenty minutes, any book, comics too. The teacher reads as well and does not check the phone.', paint: '' },
  { from: '11:55', name: 'Dinner, first table', text: 'Classes 1 to 3 eat first. You may leave the peas, you may not throw them.', paint: 'sun' },
  { from: '11:55', name: 'Garden', text: 'Classes 4 to 6 water, dig and count snails. After half an hour the two swap.', paint: 'leaf' },
  { from: '13:00', name: 'The workshop', text: 'Wood, thread, clay or a play. Something that was not there in the morning goes home in the bag.', paint: 'sky' },
  { from: '14:00', name: 'Home, or a club', text: 'The gate opens again. Whoever stays has a club until four, or homework with company until five.', paint: 'rose' },
];

export const subjects = {
  N: { name: 'Numbers', paint: 'sky', bag: 'ruler' },
  R: { name: 'Reading', paint: 'sun', bag: 'your book' },
  L: { name: 'English', paint: 'rose', bag: 'blue folder' },
  W: { name: 'Why?', paint: 'leaf', bag: 'one question' },
  A: { name: 'Workshop', paint: 'sky', bag: 'old shirt' },
  M: { name: 'Music', paint: 'sun', bag: 'your voice' },
  G: { name: 'Games', paint: 'leaf', bag: 'gym shoes' },
};
export type Subject = keyof typeof subjects;
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const slots = [['08:20', '09:05'], ['09:10', '09:55'], ['10:20', '11:05'], ['11:10', '11:55'], ['13:00', '13:55']];
/* Five letters are the five lessons of a day. No two classes have games or music at the same time. */
export const lessons: Record<string, string[]> = {
  '1': ['NGRWA', 'RNMRG', 'NRGLA', 'NMRWA', 'RNRGA'],
  '2': ['GNRWA', 'NMRLA', 'RNWGA', 'GNRWA', 'NRMRA'],
  '3': ['NRGLA', 'RGNWA', 'MNRLA', 'NRGWA', 'NGRLA'],
  '4': ['RNLGA', 'NRGWA', 'GNRLA', 'RNLMG', 'NLRWA'],
  '5': ['LNWRG', 'GNLRA', 'NLRWA', 'LGNRA', 'GNLMA'],
  '6': ['NMLRA', 'LNRGA', 'RGNLM', 'NLWRA', 'MNLRA'],
};

export const clubs = [
  { id: 'chess', name: 'Chess and shouting', day: 0, slot: 0, from: 2, to: 6, price: 12, text: 'Whoever loses explains why. Loudly.' },
  { id: 'clay', name: 'Clay', day: 0, slot: 1, from: 1, to: 4, price: 18, text: 'Bowls, dragons, bowls for dragons.' },
  { id: 'goal', name: 'Football', day: 1, slot: 0, from: 1, to: 6, price: 12, text: 'Teams change every ten minutes.' },
  { id: 'radio', name: 'School radio', day: 1, slot: 1, from: 4, to: 6, price: 10, text: 'On air on Friday at the long break.' },
  { id: 'bike', name: 'Bicycle repair', day: 2, slot: 0, from: 4, to: 6, price: 14, text: 'Bring a bicycle that makes a noise.' },
  { id: 'choir', name: 'Choir for growlers', day: 2, slot: 0, from: 1, to: 6, price: 8, text: 'You do not have to hit the note today.' },
  { id: 'cook', name: 'Soup of the week', day: 3, slot: 0, from: 3, to: 6, price: 20, text: 'We cook, we eat, we wash up.' },
  { id: 'code', name: 'Robots that turn left', day: 3, slot: 1, from: 3, to: 6, price: 16, text: 'Turning right is for class 7.' },
  { id: 'stage', name: 'Theatre', day: 4, slot: 0, from: 2, to: 6, price: 14, text: 'One play in December, one in June.' },
  { id: 'snail', name: 'Garden and snails', day: 4, slot: 1, from: 1, to: 3, price: 8, text: 'The snails are counted and let go.' },
];
export const clubSlots = ['14:05 to 15:00', '15:05 to 16:00'];

/* What is in it: m meat, d milk, g gluten, e egg, n nuts. instead is served to whoever does not eat that. */
export const dinners = [
  [
    { name: 'Tomato soup, then pancakes with apples', has: 'dge', instead: 'Rice pancakes with apples, made with oat drink' },
    { name: 'Chicken, potatoes, cucumber salad', has: 'md', instead: 'Baked beans, potatoes, cucumber without cream' },
    { name: 'Lentil stew with bread', has: 'g', instead: 'Lentil stew with rice' },
    { name: 'Pasta with cheese and peas', has: 'dg', instead: 'Corn pasta with tomato and peas' },
    { name: 'Fish fingers, mash, carrots', has: 'mdge', instead: 'Carrot fritters, potatoes, beetroot' },
  ],
  [
    { name: 'Vegetable soup, then rice with cinnamon', has: 'd', instead: 'Rice with cinnamon and coconut drink' },
    { name: 'Meatballs, buckwheat, beetroot', has: 'mge', instead: 'Bean balls, buckwheat, beetroot' },
    { name: 'Potato pancakes with yoghurt', has: 'de', instead: 'Potato pancakes without egg, apple sauce' },
    { name: 'Chickpea curry with rice', has: '', instead: '' },
    { name: 'Pizza that classes 5 and 6 bake', has: 'dg', instead: 'Rice base with tomato, courgette and corn' },
  ],
];
export const without = { m: 'Meat and fish', d: 'Milk', g: 'Gluten', e: 'Egg' };

export const steps = [
  { name: 'Come and look', text: 'Any Thursday at nine. You sit at the back of a lesson, on a small chair.' },
  { name: 'Send the form', text: 'One page. We ask what your child likes before we ask what your child can do.' },
  { name: 'One morning', text: 'Your child comes for a morning. Nobody writes a test. We play and we watch.' },
  { name: 'An answer', text: 'After two weeks at the latest, on paper, also when it is no.' },
];
export const fees = [
  { name: 'Lessons, books, the workshop', price: 'Nothing' },
  { name: 'Dinner, each day', price: '€4' },
  { name: 'Homework with company until five, a month', price: '€25' },
  { name: 'A club, a month', price: '€8 to €20' },
];

export const site = {
  name: 'Sample Street School',
  title: 'Sample Street School: a day in ten hops',
  description: 'A primary school as its own yard: hop through the day, find the lesson that is on now, pack the bag, choose clubs and dinners.',
  lang: 'en',
  key: 'school-look',
  palette: 'asphalt',
  palettes,
  swatch: ['bg', 'sun', 'sky'],
  currency: '€',
  nav: [
    { href: '/lessons.html', label: 'Lessons' },
    { href: '/clubs.html', label: 'Clubs' },
    { href: '/dinner.html', label: 'Dinner' },
    { href: '/admission.html', label: 'New here' },
    { href: '/contact.html', label: 'Office' },
  ],
  address: ['2 Sample Street, the gate with the bell', '00-000 Sample Town'],
  email: 'office@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
