/*
 * The one file to edit first: name, effects, shows, prices, people and colours.
 * A palette has a light and a dark set. The sky is a night sky in both, --s1 to --s4 are the sparks.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    light: { bg: '#e6eaf6', ink: '#0b1240', muted: '#414a78', line: '#b3bbdb', brand: '#0b1240', 'on-brand': '#ffffff', sky: '#0b1240', 'sky-low': '#26337f', 'on-sky': '#ffffff', 'sky-line': '#4a58a6', town: '#050823', window: '#ffd36b', s1: '#ff5d73', s2: '#ffd36b', s3: '#6ff0d0', s4: '#a9c4ff', surface: '#f7f8fd', error: '#a3123a' },
    dark: { bg: '#070b26', ink: '#eef1ff', muted: '#a9b2dc', line: '#2f3a70', brand: '#ffd36b', 'on-brand': '#1c1500', sky: '#050823', 'sky-low': '#18225c', 'on-sky': '#ffffff', 'sky-line': '#3b478a', town: '#02030f', window: '#ffd36b', s1: '#ff5d73', s2: '#ffd36b', s3: '#6ff0d0', s4: '#a9c4ff', surface: '#10163d', error: '#ffb1c0' },
  },
  {
    id: 'harbour',
    name: 'Harbour',
    light: { bg: '#d9ebe6', ink: '#04282b', muted: '#335a5b', line: '#a1c4bd', brand: '#04282b', 'on-brand': '#ffffff', sky: '#04282b', 'sky-low': '#0f5a59', 'on-sky': '#ffffff', 'sky-line': '#2f7674', town: '#011315', window: '#ffe9a8', s1: '#ff8a4c', s2: '#fff0b8', s3: '#8cff9e', s4: '#ff9ed0', surface: '#f1f8f6', error: '#9a1c08' },
    dark: { bg: '#021719', ink: '#e6f7f3', muted: '#9bc3bb', line: '#1d4a49', brand: '#8cff9e', 'on-brand': '#03260c', sky: '#011315', 'sky-low': '#0b4342', 'on-sky': '#ffffff', 'sky-line': '#245e5c', town: '#000808', window: '#ffe9a8', s1: '#ff8a4c', s2: '#fff0b8', s3: '#8cff9e', s4: '#ff9ed0', surface: '#062a2b', error: '#ffb8a3' },
  },
  {
    id: 'berry',
    name: 'Berry night',
    light: { bg: '#f8e0e4', ink: '#330a22', muted: '#6d3a53', line: '#dcaebb', brand: '#330a22', 'on-brand': '#ffffff', sky: '#330a22', 'sky-low': '#7a1f45', 'on-sky': '#ffffff', 'sky-line': '#9b4769', town: '#17030e', window: '#ffc98a', s1: '#ffffff', s2: '#ffc14d', s3: '#ff7fae', s4: '#8fe3ff', surface: '#fff5f6', error: '#a3123a' },
    dark: { bg: '#1c0512', ink: '#ffeaf0', muted: '#d6a3b6', line: '#592a41', brand: '#ff9dc0', 'on-brand': '#330a1c', sky: '#17030e', 'sky-low': '#541430', 'on-sky': '#ffffff', 'sky-line': '#7b3651', town: '#080104', window: '#ffc98a', s1: '#ffffff', s2: '#ffc14d', s3: '#ff7fae', s4: '#8fe3ff', surface: '#300d20', error: '#ffb1c0' },
  },
];

export const site = {
  name: 'Rocket',
  title: 'Rocket: fireworks company website template',
  description: 'A free one-page website template for people who make fireworks: compose twelve minutes of sky, watch them, and read the price and the distance that has to stay empty.',
  lang: 'en',
  key: 'rocket-look',
  palette: 'midnight',
  palettes,
  swatch: ['sky', 's1', 's2'],
  nav: [
    { href: '#compose', label: 'Compose a show' },
    { href: '#effects', label: 'What goes up' },
    { href: '#quiet', label: 'Dogs and neighbours' },
    { href: '#shows', label: 'Shows' },
    { href: '#people', label: 'People' },
    { href: '#ask', label: 'Ask us' },
  ],
  /* One field of the score is one minute. far: metres that have to stay empty around it. loud: 0 to 3. */
  effects: [
    { id: 'peony', name: 'Peony', price: 95, high: 120, far: 100, loud: 3, text: 'A ball of stars that opens all at once. What everybody draws when they draw fireworks.' },
    { id: 'willow', name: 'Willow', price: 120, high: 150, far: 125, loud: 2, text: 'Gold that hangs in the air and comes down slowly, almost to the ground.' },
    { id: 'ring', name: 'Ring', price: 80, high: 90, far: 75, loud: 2, text: 'A circle, seen from the side an ellipse. Two at once look like a planet.' },
    { id: 'comet', name: 'Comet', price: 40, high: 60, far: 45, loud: 1, text: 'One star with a long tail. Goes up with a hiss, ends without a bang.' },
    { id: 'fountain', name: 'Fountain', price: 60, high: 8, far: 20, loud: 0, text: 'Stays on the ground and sprays silver. The only one that children may stand near, at 20 metres.' },
  ],
  /* One line per effect in the order above, one sign per minute, x means that something goes up. */
  shows: [
    { name: 'Harbour birthday', place: 'Port Alder, 4,000 people', text: 'From a barge. The harbour master counted down on channel 12.', score: ['..x..x..xx.x', '...x..x....x', '.x..x...x..x', 'x.x.x.x.x.x.', 'x..........x'] },
    { name: 'Wedding at the mill', place: 'Lower Tarn, 90 people', text: 'Gold only. The miller’s horses slept through it, we asked.', score: ['............', '.....x...x.x', '............', '..x.x.x.x.x.', 'xx.x.x.x.x.x'] },
    { name: 'The quiet one', place: 'Hospital garden, 60 people', text: 'No bang at all, seen from the beds on two floors.', score: ['............', '............', '............', 'x.x.x.x.x.xx', 'xxxxxxxxxxxx'] },
    { name: 'New bridge', place: 'Weir Town, 11,000 people', text: 'Twelve minutes, both banks, and one long second of nothing before the end.', score: ['.x.x.x.x.x.x', '..x..x..x..x', 'x...x...x..x', 'xx.xx.xx.x.x', 'x...x...x..x'] },
  ],
  steps: [
    ['8 weeks before', 'We walk over the place with you and look for wires, roofs and nests.'],
    ['6 weeks before', 'We ask the town, the fire brigade and, near an airfield, the tower.'],
    ['1 week before', 'Your neighbours find a letter with the hour, and a number that somebody answers.'],
    ['On the day', 'Six hours to build it up. If the wind is over 40 km/h, we wait or come another day.'],
    ['The morning after', 'We come back at sunrise and pick up every piece of paper.'],
  ],
  people: [
    { name: 'Marguerite Sol', text: 'Writes the shows, at a piano, with a stopwatch.' },
    { name: 'Teun', text: 'Lays the cables. 4 kilometres for the bridge, and not one of them wrong.' },
    { name: 'Adaeze', text: 'Speaks with towns and fire brigades. Has never had to say the word “explosion”.' },
  ],
  fixed: 850,
  phone: '+00 000 000 037',
  email: 'fuse@example.com',
  address: ['Rocket Fireworks', 'Hut 7, Old Quarry', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
