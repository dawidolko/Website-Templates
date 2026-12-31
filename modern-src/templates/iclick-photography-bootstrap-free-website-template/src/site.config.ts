/*
 * The one file to edit first: the school, the evenings, the homework, the pictures to read and the colours.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'lime',
    name: 'Lime',
    light: { bg: '#d9ee3f', surface: '#f4fac8', ink: '#15180a', muted: '#414816', line: '#9fb21d', brand: '#15180a', 'on-brand': '#e6fa55', body: '#191b17', dial: '#2b2e28', mark: '#e6fa55', error: '#9b0f1c' },
    dark: { bg: '#1c210a', surface: '#2c3313', ink: '#f2f9cd', muted: '#c3cf86', line: '#5b6829', brand: '#d9ee3f', 'on-brand': '#15180a', body: '#0c0e07', dial: '#262b16', mark: '#e6fa55', error: '#ffb3ab' },
  },
  {
    id: 'raspberry',
    name: 'Raspberry',
    light: { bg: '#ff7a9c', surface: '#ffe3ea', ink: '#24040d', muted: '#5c1527', line: '#d8486f', brand: '#24040d', 'on-brand': '#ffd7e1', body: '#1f1418', dial: '#35232a', mark: '#ff9fb8', error: '#8a0014' },
    dark: { bg: '#3a0b1a', surface: '#551529', ink: '#ffe6ec', muted: '#efabbd', line: '#8d3350', brand: '#ff7a9c', 'on-brand': '#24040d', body: '#17060c', dial: '#3a1a25', mark: '#ff9fb8', error: '#ffc0b8' },
  },
  {
    id: 'pool',
    name: 'Swimming pool',
    light: { bg: '#6fd3e8', surface: '#dff6fa', ink: '#04222b', muted: '#114654', line: '#3a9fb6', brand: '#04222b', 'on-brand': '#c8f3fb', body: '#111d21', dial: '#22343a', mark: '#8ee6f8', error: '#8a0f1c' },
    dark: { bg: '#062f3b', surface: '#0d4454', ink: '#dff7fc', muted: '#97d0de', line: '#2b7689', brand: '#6fd3e8', 'on-brand': '#04222b', body: '#03161c', dial: '#143640', mark: '#8ee6f8', error: '#ffb7b0' },
  },
];

export interface Shot { id: 'bus' | 'osprey' | 'fiddle' | 'fall' | 'nave' | 'tree' | 'wheel' | 'flag'; alt: string; ask: string; right: string; wrong: string; why: string }

export const site = {
  name: 'Click School',
  title: 'Click School: photography course template',
  description: 'An evening school for photography with a camera in the page: turn aperture, shutter and ISO, see what each one does, and take the picture.',
  lang: 'en',
  key: 'click-look',
  palette: 'lime',
  palettes,
  swatch: ['bg', 'surface', 'ink'],
  nav: [
    { href: '/index.html', label: 'Camera' },
    { href: '/evenings.html', label: 'Evenings' },
    { href: '/read.html', label: 'Read a picture' },
    { href: '/join.html', label: 'Join' },
  ],
  rings: [
    { id: 'aperture', label: 'Aperture', says: 'How wide the hole is', values: ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'], start: 3, before: 'f/' },
    { id: 'shutter', label: 'Shutter', says: 'How long it stays open', values: ['1000', '500', '250', '125', '60', '30', '15', '8', '4', '2', '1'], start: 4, before: '1/' },
    { id: 'iso', label: 'ISO', says: 'How much the camera helps', values: ['100', '200', '400', '800', '1600', '3200', '6400', '12800'], start: 3, before: '' },
  ],
  homework: [
    { id: 'freeze', title: 'Stop the pinwheel', text: 'Every blade sharp. You will need a short shutter, and then light from somewhere.' },
    { id: 'disc', title: 'Turn it into a plate', text: 'A quarter of a second or longer. Bring the tripod, or the town will wobble too.' },
    { id: 'melt', title: 'Melt the town', text: 'Lights as big as coins. Open the aperture as far as it goes.' },
    { id: 'clean', title: 'All sharp, no grain', text: 'The town and the box in focus at ISO 200 or less. Take your time, about a second of it.' },
  ],
  evenings: [
    { date: '2027-02-02', title: 'The hole', text: 'Aperture. We photograph one egg eight times and put the prints in a row.', bring: 'Any camera with an A on the dial', topic: 'aperture' },
    { date: '2027-02-09', title: 'The clock', text: 'Shutter. A tap, a skipping rope and the number 9 tram.', bring: 'Shoes that may get wet', topic: 'shutter' },
    { date: '2027-02-16', title: 'The help', text: 'ISO. We switch the lights off one by one until somebody gives up.', bring: 'A camera and some patience', topic: 'iso' },
    { date: '2027-02-23', title: 'All three', text: 'One picture, five ways to expose it, and an argument about which is right.', bring: 'Your favourite mistake', topic: 'all' },
    { date: '2027-03-02', title: 'Out after dark', text: 'Tripods on the bridge. Tea from a flask at half time.', bring: 'Gloves without fingertips', topic: 'shutter' },
    { date: '2027-03-09', title: 'The wall', text: 'Everybody hangs one picture. Everybody says one thing about each.', bring: 'One print, any size', topic: 'all' },
  ],
  hours: '19:00 to 21:00',
  rooms: 'Room 4, the one with the blackout curtains',
  seats: 10,
  price: 180,
  shots: [
    { id: 'bus', alt: 'Bands of red, yellow and green light across a street at night', ask: 'Was the shutter open for long?', right: 'Long', wrong: 'Short', why: 'The bus had time to cross the whole frame. The paving stands still, so the camera did too.' },
    { id: 'osprey', alt: 'A bird of prey in flight against a pale sky, every feather clear', ask: 'And here?', right: 'Short', wrong: 'Long', why: 'Look at the tips of the wings. They move the fastest and they are sharp.' },
    { id: 'fiddle', alt: 'A curled fern in front of a soft green background', ask: 'Was the aperture open or closed?', right: 'Open', wrong: 'Closed', why: 'Only the curl is sharp. The wood behind it has melted into green.' },
    { id: 'nave', alt: 'The vault of a church, sharp from the front pillars to the far windows', ask: 'And in the church?', right: 'Closed', wrong: 'Open', why: 'The nearest pillar and the last window are both sharp. That needs a small hole.' },
    { id: 'wheel', alt: 'A water wheel throwing up drops, each drop to be seen', ask: 'Short or long?', right: 'Short', wrong: 'Long', why: 'You can count the drops. In half a second they would be mist.' },
    { id: 'tree', alt: 'Bare trees in black against a blue evening sky with a thin moon', ask: 'What did the camera measure, the tree or the sky?', right: 'The sky', wrong: 'The tree', why: 'The sky has its colour, the tree has gone black. Measured the other way round, the moon would be lost.' },
  ] as Shot[],
  address: ['Click School', 'Old Post Office, second floor', 'Sorting Lane 1', '00-000 Sample Town'],
  email: 'evenings@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
