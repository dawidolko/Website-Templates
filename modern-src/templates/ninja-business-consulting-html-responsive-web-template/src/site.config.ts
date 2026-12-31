/*
 * The one file to edit first: name, the sentence, rooms, projects, prices, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (mark -> --mark).
 * The sums about sound stand in lib/room.ts.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'plum',
    name: 'Plum on felt',
    light: { bg: '#cfccca', ink: '#3b0d2e', muted: '#5e4155', line: '#a59aa2', brand: '#3b0d2e', 'on-brand': '#ffffff', mark: '#ffe03d', 'on-mark': '#2b0721', surface: '#e6e4e2', felt: '#b9b4b3', error: '#94170c' },
    dark: { bg: '#231820', ink: '#f3e9ef', muted: '#bfa9b7', line: '#574450', brand: '#ffe03d', 'on-brand': '#2b0721', mark: '#ffe03d', 'on-mark': '#2b0721', surface: '#31232d', felt: '#3d2e38', error: '#ffb3a8' },
  },
  {
    id: 'pine',
    name: 'Coral on pine',
    light: { bg: '#174a47', ink: '#f3f8f3', muted: '#bfd6cf', line: '#4d7d77', brand: '#ffb59d', 'on-brand': '#3a1106', mark: '#ffb59d', 'on-mark': '#3a1106', surface: '#0f3a38', felt: '#215a56', error: '#ffd0c4' },
    dark: { bg: '#0a2221', ink: '#eaf4ee', muted: '#a3c0b8', line: '#2f5551', brand: '#ff9f80', 'on-brand': '#3a1106', mark: '#ff9f80', 'on-mark': '#3a1106', surface: '#113130', felt: '#17403d', error: '#ffd0c4' },
  },
  {
    id: 'chalk',
    name: 'Mint on chalk',
    light: { bg: '#ffffff', ink: '#101418', muted: '#50585f', line: '#c3cacf', brand: '#101418', 'on-brand': '#ffffff', mark: '#8df0bf', 'on-mark': '#062617', surface: '#f0f3f4', felt: '#dfe5e7', error: '#94170c' },
    dark: { bg: '#0c0f12', ink: '#f2f5f6', muted: '#a8b2b9', line: '#3a434a', brand: '#8df0bf', 'on-brand': '#062617', mark: '#8df0bf', 'on-mark': '#062617', surface: '#171c20', felt: '#22292e', error: '#ffb3a8' },
  },
];

export const site = {
  name: 'Ninja',
  title: 'Ninja: acoustics consultants website template',
  description: 'A free website template for consultants who make offices quiet: read your own sentence as it is heard at 2, 5, 9 and 14 metres, change the room and hear a clap in it.',
  lang: 'en',
  key: 'ninja-look',
  palette: 'plum',
  palettes,
  swatch: ['bg', 'ink', 'mark'],
  nav: [
    { href: '/index.html', label: 'Your office' },
    { href: '/rooms.html', label: 'Rooms' },
    { href: '/work.html', label: 'Before and after' },
    { href: '/visit.html', label: 'Let us listen' },
  ],
  sentence: 'We will have to let somebody go in March',
  distances: [2, 5, 9, 14],
  fixes: [
    { id: 'ceiling', name: 'Ceiling panels', cost: 78, by: 'floor' },
    { id: 'carpet', name: 'Carpet', cost: 42, by: 'floor' },
    { id: 'curtains', name: 'Curtains', cost: 65, by: 'wall' },
    { id: 'screens', name: 'Screens at the desks', cost: 290, by: 'desk' },
  ],
  rooms: [
    { name: 'Open office', aim: '0.5 s', wrong: 'Everybody hears everybody, so everybody wears headphones.', first: 'Ceiling, then screens. Then a room for calls, because no ceiling stops a person who shouts at a laptop.' },
    { name: 'Meeting room', aim: '0.6 s', wrong: 'The far side of the call says “sorry, again?” all day.', first: 'One soft wall behind the screen and one behind the chairs. Glass on two sides needs a curtain.' },
    { name: 'Room for calls', aim: '0.3 s', wrong: 'Your voice comes out through the gap below the door.', first: 'Seals for the door before anything else. They cost less than a chair.' },
    { name: 'Canteen', aim: '0.8 s', wrong: 'It gets louder because it is loud. After ten minutes all shout.', first: 'Absorbers high up, felt below the chair legs, trays that are not metal.' },
    { name: 'Classroom', aim: '0.5 s', wrong: 'The last row hears vowels and guesses the rest.', first: 'The back wall and the edges of the ceiling. The middle stays hard and carries the teacher’s voice.' },
    { name: 'Stairwell', aim: '1.2 s', wrong: 'Every goodbye is heard on five floors.', first: 'The underside of the stairs. Nobody sees it, and there is a lot of it.' },
  ],
  projects: [
    { name: 'A call centre in a former swimming hall', size: '640 m², 58 desks', before: 3.4, after: 0.6, text: 'The tiles had to stay, and the echo wanted to stay as well. 210 felt sails now hang where the water used to be, and the diving board is a shelf for plants.' },
    { name: 'A law office with thin walls', size: '180 m², 11 rooms', before: 0.9, after: 0.4, text: 'The walls were fine. The voices went over them, through the empty space above the ceiling. We closed eleven gaps in two nights.' },
    { name: 'A school canteen', size: '260 m², 190 children', before: 1.9, after: 0.7, text: 'The children painted the panels. The cook says that she can hear the radio again, the children say that she sings.' },
  ],
  offers: [
    { name: 'Listening', price: '€480', text: 'Half a day with a loudspeaker and a microphone at your desks. You get two pages that anybody can read.' },
    { name: 'Plan', price: 'from €1,900', text: 'What goes where, what it costs, in which order. With one version for half the money.' },
    { name: 'Watching over the work', price: '€95 an hour', text: 'We come while it is built and measure again at the end. If the number is wrong, we come back.' },
  ],
  people: [
    { name: 'Noor Achterberg', text: 'Physicist. Claps in every room that she enters, including restaurants.' },
    { name: 'Silvan Frey', text: 'Built theatre stages for ten years. Knows what a felt panel weighs at the top of a ladder.' },
  ],
  phone: '+00 000 000 033',
  email: 'quiet@example.com',
  address: ['Ninja Acoustics', 'Back building, 21 Weaver Street', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
