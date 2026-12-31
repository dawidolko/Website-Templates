/*
 * The one file to edit first: the person, the tools in the knife, the jobs, the dates of the CV and the colours.
 * A job names the tools it needed; the knife, the list and the CV are made from that.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'sky',
    name: 'Red on sky',
    light: { bg: '#b9def6', surface: '#ffffff', ink: '#10202e', muted: '#2f4a5e', line: '#7fb3d3', brand: '#c4141f', 'on-brand': '#ffffff', scale: '#d3202c', scale2: '#ee4a52', steel: '#f7fafc', steel2: '#9fb1bf', error: '#a30f19' },
    dark: { bg: '#0f2a3d', surface: '#183a52', ink: '#eef7fd', muted: '#b4cfe0', line: '#3d6480', brand: '#ff8087', 'on-brand': '#2b0508', scale: '#d3202c', scale2: '#ef5058', steel: '#dfe8ee', steel2: '#8195a3', error: '#ffb3b0' },
  },
  {
    id: 'meadow',
    name: 'Blue on grass',
    light: { bg: '#c3e59a', surface: '#ffffff', ink: '#14230a', muted: '#37501f', line: '#8ebd5c', brand: '#1c3fa8', 'on-brand': '#ffffff', scale: '#2148bd', scale2: '#4f74e6', steel: '#fbfdf7', steel2: '#a3b38e', error: '#a30f19' },
    dark: { bg: '#1b3010', surface: '#29451a', ink: '#f3fbe9', muted: '#c2d8ab', line: '#527a36', brand: '#a9bfff', 'on-brand': '#0b1a4a', scale: '#3a62dd', scale2: '#6f91f5', steel: '#e4ebdc', steel2: '#8b9a7b', error: '#ffb3b0' },
  },
  {
    id: 'candy',
    name: 'Black on pink',
    light: { bg: '#ffc4d6', surface: '#ffffff', ink: '#2a0a17', muted: '#66303f', line: '#e58fa9', brand: '#2a0a17', 'on-brand': '#ffffff', scale: '#26121b', scale2: '#54323f', steel: '#fffafb', steel2: '#c29aa8', error: '#a30f19' },
    dark: { bg: '#4a1529', surface: '#632039', ink: '#fff0f4', muted: '#f0bccb', line: '#92405c', brand: '#ffd3df', 'on-brand': '#3a0d1f', scale: '#1a0b12', scale2: '#4c2a37', steel: '#f4e6eb', steel2: '#a98592', error: '#ffc2be' },
  },
];

export interface Tool { id: string; tool: string; skill: string; since: number; text: string }
export interface Job { id: string; year: number; title: string; client: string; short: string; stuck: string; steps: Record<string, string>; end: string }

export const tools: Tool[] = [
  { id: 'blade', tool: 'Blade', skill: 'Cutting text', since: 2014, text: 'Forms, labels, manuals. Half the words, then half again.' },
  { id: 'lens', tool: 'Lens', skill: 'Finding out', since: 2013, text: 'Watching people use the thing before anybody draws a new one.' },
  { id: 'pen', tool: 'Pen', skill: 'Drawing screens and signs', since: 2011, text: 'Interfaces, pictograms, plans. On paper first.' },
  { id: 'saw', tool: 'Saw', skill: 'Building in wood', since: 2016, text: 'Counters, drawers, stands. Full size and good for ten years.' },
  { id: 'driver', tool: 'Screwdriver', skill: 'Front-end code', since: 2012, text: 'HTML, CSS, TypeScript, and small boards with buttons on them.' },
  { id: 'cork', tool: 'Corkscrew', skill: 'Opening a meeting', since: 2018, text: 'Workshops for people who have not agreed for a year.' },
  { id: 'scissors', tool: 'Scissors', skill: 'Paper models', since: 2011, text: 'Wrong versions, cheap and before lunch.' },
];

export const site = {
  name: 'Sam Arden',
  title: 'Sam Arden: portfolio and CV template',
  description: 'A portfolio built like a pocket knife. Fold out the skills you need; the jobs and the printed CV follow.',
  lang: 'en',
  key: 'sam-look',
  palette: 'sky',
  palettes,
  swatch: ['bg', 'scale', 'steel'],
  nav: [
    { href: '/index.html', label: 'Knife' },
    { href: '/cv.html', label: 'CV' },
    { href: '/write.html', label: 'Write to Sam' },
  ],
  open: ['blade', 'saw', 'cork', 'scissors'],
  jobs: [
    { id: 'ferry', year: 2026, title: 'A timetable for a ferry that is often late', client: 'Lower Sound Ferries', short: 'A board at the pier that says when, and also why.', stuck: 'The board showed the plan. The ferry did something else. People stood in the rain and asked the man with the rope.', steps: { lens: 'Four mornings at the pier. Nobody asked “when does it leave”. Everybody asked “is it still coming”.', pen: 'One line for the ferry, one dot for where it is now. The planned time became small print.', driver: 'The page reads the position of the boat and works on a phone with one bar of signal.' }, end: 'The man with the rope says good morning again.' },
    { id: 'drawer', year: 2025, title: 'Forty drawers you may open', client: 'Museum of Small Things', short: 'A wall of drawers for a room where nothing could be touched.', stuck: 'A collection of buttons, keys and stamps lay under glass, and children walked straight through the room.', steps: { scissors: 'A wall of shoe boxes for one afternoon. The boxes at knee height won.', saw: 'Forty drawers in birch, eight sizes, with soft stops so that no finger gets hurt.', driver: 'A light goes on in the drawer when it opens and off when it is forgotten.' }, end: 'The room is the loud one now.' },
    { id: 'seeds', year: 2025, title: 'Labels for a seed library', client: 'Town Library', short: 'Two hundred bags, one label, readable with muddy hands.', stuck: 'The volunteers wrote everything they knew on every bag. That was a lot, and in pencil.', steps: { blade: 'Six facts were left: name, sow, plant out, depth, height, who gave it.', pen: 'A ring of twelve months, filled where you sow. No words needed.' }, end: 'A new label takes a minute. The stories moved to a book on the table.' },
    { id: 'form', year: 2024, title: 'One form instead of five', client: 'Housing Office', short: 'A form that asks only what the office does not know yet.', stuck: 'Five forms asked for the date of birth five times. Most of them came back with a mistake.', steps: { lens: 'Two days behind the counter, writing down each question people asked aloud.', blade: 'Ninety questions became thirty-one. The office found that nobody read the others.', scissors: 'The paper version was cut into strips and put in order by people from the queue.', cork: 'One morning with all five departments and one very long table.' }, end: 'The counter opens an hour later now, because the queue is shorter.' },
    { id: 'signs', year: 2023, title: 'The way to room 12', client: 'Harbour Clinic', short: 'Signs for people who are worried and in a hurry.', stuck: 'Room 12 was behind room 31. The staff drew maps on napkins.', steps: { lens: 'We walked with nine visitors and wrote down where they stopped.', pen: 'A sign at every stopping place, and nowhere else.', saw: 'Boards that hang on one rail, so the clinic can move them when the rooms move.' }, end: 'The napkins are used for coffee.' },
    { id: 'radio', year: 2022, title: 'A radio with one knob', client: 'A family', short: 'For a grandfather who wanted his station and nothing else.', stuck: 'The new radio had a touch screen. It was used as a shelf.', steps: { scissors: 'Seven fronts in cardboard, tried with closed eyes.', saw: 'A case in walnut, the size of a loaf.', driver: 'One knob: off, quiet, loud. The station is set inside, with a real screwdriver.' }, end: 'It has been on since.' },
    { id: 'archive', year: 2021, title: 'Search for people who do not know the word', client: 'Regional Archive', short: 'A search that starts with a place and a year.', stuck: 'The search wanted the exact title. Visitors had a photo of a street and a rough idea.', steps: { lens: 'We read a month of letters to the archive. Most began with “around”.', driver: 'A map and a slider for the years. Words come last.' }, end: 'The archive gets better letters: “I found it, and here is one more.”' },
    { id: 'retreat', year: 2020, title: 'Three days without slides', client: 'A software company', short: 'A company learns to explain its own product.', stuck: 'Everybody could present the product. Nobody could explain it to the baker.', steps: { cork: 'We invited the baker.', scissors: 'Every feature on one card. The baker sorted them.', blade: 'The sentence that was left is still on their start page.' }, end: 'They sell the same thing and need fewer words for it.' },
  ] as Job[],
  past: [
    { from: '2019', to: 'today', title: 'Own workshop', place: 'Sample Town', text: 'Design and building for museums, offices and transport.' },
    { from: '2015', to: '2019', title: 'Designer at Studio Plank', place: 'Sample Town', text: 'Exhibitions and the screens inside them.' },
    { from: '2012', to: '2015', title: 'Front-end developer at Northpage', place: 'Old Harbour', text: 'Shops and timetables, mostly for small screens.' },
  ],
  school: [
    { from: '2008', to: '2012', title: 'Product design, BA', place: 'Sample University of Arts' },
    { from: '2016', to: '2016', title: 'Joinery, evening course', place: 'Guild School' },
  ],
  languages: 'English, German, enough Danish to order a sandwich',
  address: ['Sam Arden', 'Back Yard 7', '00-000 Sample Town'],
  email: 'sam@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
