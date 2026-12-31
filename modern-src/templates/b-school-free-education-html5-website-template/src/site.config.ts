/*
 * The one file to edit first: names, texts, the books on the shelf (courses), events, fees, colours.
 * Everything is sample content. The colour of a book is the colour of its faculty in every palette.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'pistachio',
    name: 'Pistachio and oxblood',
    light: { bg: '#cfe0a6', surface: '#f7fbec', ink: '#3f0a1a', muted: '#5f3040', line: '#97b064', brand: '#7d1230', 'on-brand': '#ffffff', accent: '#ff7a2f', 'on-accent': '#2a0a00', board: '#3f0a1a', error: '#9a0f2e' },
    dark: { bg: '#28310f', surface: '#38431a', ink: '#f4f9e2', muted: '#c6d49c', line: '#5f7030', brand: '#ffb08a', 'on-brand': '#3a1000', accent: '#ffb08a', 'on-accent': '#3a1000', board: '#c9dc98', error: '#ffb9b9' },
  },
  {
    id: 'reading',
    name: 'Reading room blue',
    light: { bg: '#b5d0f0', surface: '#f2f8ff', ink: '#0c1c4a', muted: '#36487c', line: '#7fa3cf', brand: '#0c1c4a', 'on-brand': '#ffffff', accent: '#ffcf3f', 'on-accent': '#0c1c4a', board: '#0c1c4a', error: '#9a0f35' },
    dark: { bg: '#101b3f', surface: '#1c2a58', ink: '#eef4ff', muted: '#b1c3ea', line: '#40558f', brand: '#ffcf3f', 'on-brand': '#2b2000', accent: '#ffcf3f', 'on-accent': '#2b2000', board: '#a9c6ee', error: '#ffb5c2' },
  },
  {
    id: 'rose',
    name: 'Rose and bottle green',
    light: { bg: '#f5c0cb', surface: '#fff4f6', ink: '#0f2e22', muted: '#3d5a4b', line: '#d08e9d', brand: '#0f4a34', 'on-brand': '#ffffff', accent: '#0f4a34', 'on-accent': '#ffffff', board: '#0f2e22', error: '#980d2e' },
    dark: { bg: '#3a1420', surface: '#521f2f', ink: '#fff0f3', muted: '#e5b4c0', line: '#854558', brand: '#a6e6c4', 'on-brand': '#05301c', accent: '#a6e6c4', 'on-accent': '#05301c', board: '#f0b6c3', error: '#ffc2cb' },
  },
];

export const faculties = [
  { id: 'word', name: 'Word', color: '#8c1431', on: '#ffffff' },
  { id: 'number', name: 'Number', color: '#1c3fbf', on: '#ffffff' },
  { id: 'matter', name: 'Matter', color: '#ff7a2f', on: '#2a0a00' },
  { id: 'hand', name: 'Hand', color: '#0d5b45', on: '#ffffff' },
  { id: 'town', name: 'Town', color: '#f2c21b', on: '#2b1d00' },
];

/* times: day (0 is Monday) and hour of the day; a class takes two hours. tall: height of the spine in percent. */
export const books = [
  { id: 'arguing', title: 'Arguing well', faculty: 'word', credits: 6, tall: 88, times: [[0, 10], [2, 10]], room: 'The old chapel', exam: 'A debate you may lose', text: 'How to say what you think so that somebody else can use it. We read speeches, then we give them.', chapters: ['Claims and reasons', 'The other side, at its best', 'Changing your mind in public'] },
  { id: 'proof', title: 'Proof', faculty: 'number', credits: 8, tall: 72, times: [[0, 13], [3, 13]], room: 'Room 4', exam: 'Four problems, one afternoon', text: 'Ten statements everybody believes and the work it takes to be sure. No calculator, a lot of paper.', chapters: ['If and only if', 'By contradiction', 'Infinity, twice'] },
  { id: 'rivers', title: 'Rivers', faculty: 'matter', credits: 6, tall: 94, times: [[1, 9], [4, 9]], room: 'Outside, bring boots', exam: 'A map of your own', text: 'Why they bend, where they flood and who decided to straighten them. Half of the term happens on a bank.', chapters: ['Water finds a way', 'Sand, gravel, mud', 'A town and its flood'] },
  { id: 'chair', title: 'Building a chair', faculty: 'hand', credits: 6, tall: 80, times: [[2, 14], [4, 14]], room: 'Workshop', exam: 'We sit on it', text: 'One term, one chair. You draw it, you ruin the first one, you take the second one home.', chapters: ['Wood moves', 'Four joints', 'The second chair'] },
  { id: 'money', title: 'Money, a history', faculty: 'town', credits: 6, tall: 100, times: [[1, 11], [3, 11]], room: 'Room 2', exam: 'An essay', text: 'Shells, silver, trust. How people agreed that paper is worth something and what happened when they stopped.', chapters: ['Debt before coins', 'Who prints it', 'The day it fails'] },
  { id: 'novels', title: 'How novels end', faculty: 'word', credits: 4, tall: 76, times: [[3, 16]], room: 'Library, second floor', exam: 'A last page', text: 'Twelve last chapters, read slowly. The first eleven do not have to be read before, but it helps.', chapters: ['Weddings', 'Trains', 'Nothing happens'] },
  { id: 'statistics', title: 'Statistics without fear', faculty: 'number', credits: 6, tall: 96, times: [[0, 16], [2, 16]], room: 'Room 4', exam: 'A question from your life, with data', text: 'For people who count and for people who do not. We start with a jar of beans and end with an honest chart.', chapters: ['Guessing well', 'Averages and their crimes', 'How sure are you?'] },
  { id: 'bread', title: 'Bread and chemistry', faculty: 'matter', credits: 6, tall: 84, times: [[1, 14], [3, 9]], room: 'Kitchen lab', exam: 'Edible', text: 'Heat, acids, yeast and time. Everything on the board also happens in the oven.', chapters: ['Why it rises', 'Brown is a reaction', 'Sour'] },
  { id: 'drawing', title: 'Drawing what is there', faculty: 'hand', credits: 4, tall: 90, times: [[4, 11]], room: 'North studio', exam: 'Forty drawings, any size', text: 'Not what you know, what you see. We draw keys, cabbages, each other and the gaps between things.', chapters: ['Edges', 'The gap', 'Slow, fast, slower'] },
  { id: 'street', title: 'Who owns the street', faculty: 'town', credits: 6, tall: 78, times: [[2, 9], [4, 16]], room: 'Room 2 and the street', exam: 'A plan for one corner', text: 'Benches, parking, shade, noise. We choose one crossing and find out who may change it.', chapters: ['Counting feet', 'Rules nobody reads', 'Asking the shopkeepers'] },
  { id: 'machines', title: 'Machines that learn', faculty: 'number', credits: 8, tall: 86, times: [[1, 16], [3, 14]], room: 'Room 4', exam: 'A small machine and its mistakes', text: 'We build one by hand with matchboxes, then with code. The interesting part is where it goes wrong.', chapters: ['Matchboxes', 'Slopes', 'What it did not see'] },
  { id: 'languages', title: 'Small languages', faculty: 'word', credits: 6, tall: 70, times: [[0, 14], [4, 13]], room: 'Room 1', exam: 'A recording', text: 'Most languages have few speakers and no dictionary. You will learn to listen to one and write it down.', chapters: ['Sounds without letters', 'Verbs that do more', 'Who will speak it'] },
  { id: 'sound', title: 'Sound', faculty: 'hand', credits: 4, tall: 98, times: [[2, 18]], room: 'Cellar', exam: 'Three minutes, no words', text: 'Strings, rooms, microphones. The cellar has the best echo in town and the worst chairs.', chapters: ['A string', 'A room', 'Silence, recorded'] },
  { id: 'weather', title: 'Weather', faculty: 'matter', credits: 4, tall: 82, times: [[0, 9]], room: 'Roof', exam: 'One week of forecasts', text: 'Clouds have names and the names tell you what to wear. We measure on the roof every Monday, whatever comes.', chapters: ['Pressure', 'Reading clouds', 'Why it was wrong'] },
  { id: 'law', title: 'Law for neighbours', faculty: 'town', credits: 4, tall: 92, times: [[1, 18]], room: 'Room 1', exam: 'You settle a case', text: 'Hedges, noise, a shared roof. Small cases with everything that large ones have.', chapters: ['What was promised', 'The hedge', 'Writing it down'] },
];
export const beginOpen = 'money';
export const full = 30;
export const perCredit = 40;
export const weeks = 14;
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export type Book = (typeof books)[number];
export const facultyOf = (book: Book) => faculties.find((faculty) => faculty.id === book.faculty)!;
export const when = (book: Book) => book.times.map(([day, hour]) => `${days[day]} ${hour}:00`).join(' and ');

export const events = [
  { day: 'Monday', time: '18:00', name: 'Open lecture', text: 'Someone from one faculty explains something to all the others. Guests are welcome.' },
  { day: 'Tuesday', time: '20:00', name: 'Bad film club', text: 'Chosen by vote. Popcorn from the kitchen lab.' },
  { day: 'Wednesday', time: '13:00', name: 'Soup', text: 'One pot, long table. Pay what you can.' },
  { day: 'Thursday', time: '17:00', name: 'Repair hour', text: 'Bicycles, zips, essays.' },
  { day: 'Saturday', time: '10:00', name: 'Walk along the river', text: 'With the people from Rivers. Three hours, one stop for cake.' },
];

export const steps = [
  ['Pull out some books', 'Put up to thirty credits on your pile. You may change it until the second week.'],
  ['Write one page', 'Not a letter of praise. Tell us about something you once got wrong and what you did then.'],
  ['Come for a day', 'You sit in two classes, eat soup and ask us things. We ask you things too.'],
  ['Hear from us', 'Within two weeks, by post, because it is nice to get a letter.'],
];

export const site = {
  name: 'B-School',
  title: 'B-School: a small college with one long shelf',
  description: 'Fifteen courses stand on the shelf as books. Pull one out, read what is inside and build the pile for your term.',
  lang: 'en',
  key: 'bschool-look',
  palette: 'pistachio',
  palettes,
  swatch: ['bg', 'brand', 'accent'],
  currency: '€',
  nav: [
    { href: '/courses.html', label: 'Courses' },
    { href: '/pile.html', label: 'Your pile' },
    { href: '/campus.html', label: 'Campus' },
    { href: '/apply.html', label: 'Apply' },
  ],
  address: ['3 Sample Square', '00-000 Sample Town'],
  email: 'library@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
