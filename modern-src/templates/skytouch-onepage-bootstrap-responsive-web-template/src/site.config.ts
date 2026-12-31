/*
 * The one file to edit first: name, floors, prices, buildings, wind limits, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (pane -> --pane).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'glass',
    name: 'White tower',
    light: { bg: '#ffffff', ink: '#0d1b24', muted: '#435561', line: '#bccad2', brand: '#0d1b24', 'on-brand': '#ffffff', frame: '#0d1b24', pane: '#4fb4e6', 'pane-low': '#bfe6f7', dust: '#a79f86', inside: '#0d3b57', suit: '#f0401c', street: '#33424b', surface: '#eef5f8', error: '#a3200f' },
    dark: { bg: '#0d161c', ink: '#eaf3f7', muted: '#a3b6c1', line: '#33454f', brand: '#8bd3f4', 'on-brand': '#06202e', frame: '#000000', pane: '#16364a', 'pane-low': '#25546e', dust: '#6a6350', inside: '#ffd98a', suit: '#ff6a45', street: '#1b262d', surface: '#15222a', error: '#ffb3a4' },
  },
  {
    id: 'brick',
    name: 'Brick mill',
    light: { bg: '#96301f', ink: '#ffffff', muted: '#ffe0d8', line: '#c4695a', brand: '#ffffff', 'on-brand': '#7a2214', frame: '#3b0f08', pane: '#bfe0e6', 'pane-low': '#eaf6f7', dust: '#8f8468', inside: '#42606a', suit: '#ffd21f', street: '#2c1a17', surface: '#7d2415', error: '#ffd8cf' },
    dark: { bg: '#2d110c', ink: '#ffece7', muted: '#dcb0a6', line: '#643027', brand: '#ffc3b4', 'on-brand': '#3b0f08', frame: '#120503', pane: '#2f4a52', 'pane-low': '#48686f', dust: '#5c5340', inside: '#ffd98a', suit: '#ffd21f', street: '#160907', surface: '#3d1912', error: '#ffb8ac' },
  },
  {
    id: 'copper',
    name: 'Green copper',
    light: { bg: '#a3dcc4', ink: '#07261d', muted: '#23503f', line: '#6cb397', brand: '#07261d', 'on-brand': '#ffffff', frame: '#07261d', pane: '#f5fbf8', 'pane-low': '#d7efe5', dust: '#8d8a68', inside: '#2e7a60', suit: '#d6246a', street: '#1d4a3a', surface: '#bfe9d7', error: '#8e1507' },
    dark: { bg: '#08231b', ink: '#e4f6ee', muted: '#9fc7b6', line: '#2a5a48', brand: '#a3dcc4', 'on-brand': '#07261d', frame: '#02100b', pane: '#1b4a3b', 'pane-low': '#2b6a55', dust: '#5d5b42', inside: '#ffd98a', suit: '#ff6fa5', street: '#04150f', surface: '#0f3227', error: '#ffb3a4' },
  },
];

export const site = {
  name: 'SkyTouch',
  title: 'SkyTouch: façade climbers website template',
  description: 'A free one-page website template for climbers who clean and mend tall buildings: scroll down the tower, watch the windows get clean, and work out ropes, days and price.',
  lang: 'en',
  key: 'skytouch-look',
  palette: 'glass',
  palettes,
  swatch: ['bg', 'pane', 'suit'],
  /* One floor of our tower is 3.6 metres high. */
  floor: 3.6,
  floors: { top: 38, work: 31, yours: 24, seen: 17, crew: 11, wind: 5, street: 0 },
  nav: [
    { href: '#work', label: 'What we do' },
    { href: '#yours', label: 'Your building' },
    { href: '#seen', label: 'Buildings' },
    { href: '#crew', label: 'Crew' },
    { href: '#wind', label: 'Wind' },
    { href: '#street', label: 'Contact' },
  ],
  work: [
    { name: 'Windows', text: 'With water, a squeegee and a cloth on the belt. No cradle on the roof, no lorry in the yard.' },
    { name: 'Concrete and brick', text: 'We tap the whole wall with a small hammer and mark what sounds hollow. Then we mend it.' },
    { name: 'Joints', text: 'Old ones out, new ones in. You notice it in the heating bill and when it rains from the side.' },
    { name: 'Signs, lights, nets', text: 'If it hangs, we hang it. If a falcon nests there, we come in autumn.' },
  ],
  /* Square metres of front that one climber does in a day, and the price of a climber per day. */
  sums: { glass: 260, wall: 150, day: 460, trip: 180 },
  buildings: [
    { name: 'Harbour Tower', metres: 142, text: '3,100 windows, twice a year', shape: 'tower' },
    { name: 'Grain silo', metres: 58, text: 'New paint, 900 m of cracks', shape: 'silo' },
    { name: 'Lighthouse', metres: 41, text: 'Lens cleaned with 300 cloths', shape: 'light' },
    { name: 'Hospital', metres: 33, text: 'On Sundays, very quietly', shape: 'block' },
    { name: 'Station hall', metres: 24, text: 'Glass roof, between two trains', shape: 'hall' },
  ],
  crew: [
    { name: 'Ilka Storm', text: 'Rope access level 3, which means that she plans and that she fetches you if something happens. Nothing has.' },
    { name: 'Bas', text: 'Was a tree surgeon. Says that buildings are easier, because they do not move so much.' },
    { name: 'Yusra', text: 'Mends concrete. Has a hammer with a name, and will not tell you the name.' },
    { name: 'Finn', text: 'Stands below with the radio and keeps the pavement free. The most important of us.' },
  ],
  wind: { climb: 30, shelter: 45 },
  phone: '+00 000 000 036',
  email: 'rope@example.com',
  address: ['SkyTouch', 'Depot 4, Crane Road', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
