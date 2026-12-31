/*
 * The one file to edit first: the street with its sixteen doors, the walks and the colours.
 * Every palette has four pavements, p1 to p4, one for each part of the day, with the ink for each.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'enamel',
    name: 'Blue enamel',
    light: { bg: '#cfe0ea', surface: '#eaf2f7', ink: '#0f1a24', muted: '#3a4a57', line: '#8ba5b5', brand: '#0a3f9c', 'on-brand': '#ffffff', road: '#4b5056', paint: '#ffffff', kerb: '#f4f6f7', kerb2: '#0a3f9c', p1: '#cfe0ea', i1: '#0f1a24', p2: '#f3ee86', i2: '#1d1b0c', p3: '#f7b7a3', i3: '#34100a', p4: '#17204a', i4: '#eef1ff', error: '#a3000f' },
    dark: { bg: '#122430', surface: '#1c3444', ink: '#e6f1f7', muted: '#a9c2d0', line: '#44606f', brand: '#8fc0ff', 'on-brand': '#04204f', road: '#16191c', paint: '#e4e7ea', kerb: '#c5ccd2', kerb2: '#2a62c4', p1: '#122430', i1: '#e6f1f7', p2: '#2d2c18', i2: '#f7f5e0', p3: '#4a1f1a', i3: '#ffe6df', p4: '#080c22', i4: '#e4e8ff', error: '#ffb7b0' },
  },
  {
    id: 'market',
    name: 'Market green',
    light: { bg: '#d3ead6', surface: '#ecf7ee', ink: '#0f2114', muted: '#39523f', line: '#8db596', brand: '#0b5b34', 'on-brand': '#ffffff', road: '#50504e', paint: '#ffffff', kerb: '#f5f6f2', kerb2: '#0b5b34', p1: '#d3ead6', i1: '#0f2114', p2: '#fbe9f0', i2: '#2b0f1b', p3: '#f49ab4', i3: '#340a18', p4: '#0f2f3a', i4: '#e6f8fd', error: '#a3000f' },
    dark: { bg: '#11271a', surface: '#1b3a27', ink: '#e5f5e9', muted: '#a8c9b1', line: '#406a4d', brand: '#8fe0ae', 'on-brand': '#052b17', road: '#171816', paint: '#e6e8e4', kerb: '#c9cec7', kerb2: '#1d7a4a', p1: '#11271a', i1: '#e5f5e9', p2: '#35202a', i2: '#fcecf2', p3: '#4d1628', i3: '#ffe3eb', p4: '#06181f', i4: '#e0f4fa', error: '#ffb7b0' },
  },
  {
    id: 'tram',
    name: 'Tram red',
    light: { bg: '#e6e1ee', surface: '#f5f2f9', ink: '#1c1526', muted: '#4c4359', line: '#aca0bf', brand: '#b80f2a', 'on-brand': '#ffffff', road: '#49474f', paint: '#ffffff', kerb: '#f6f4f8', kerb2: '#b80f2a', p1: '#e6e1ee', i1: '#1c1526', p2: '#d2f0f2', i2: '#0a2426', p3: '#ffc94f', i3: '#2c1f00', p4: '#331438', i4: '#fbeaff', error: '#a3000f' },
    dark: { bg: '#231b2e', surface: '#33283f', ink: '#f1ebf8', muted: '#c2b5d2', line: '#64557a', brand: '#ff9dab', 'on-brand': '#4b0310', road: '#17151b', paint: '#e8e5ec', kerb: '#cdc8d4', kerb2: '#c4213c', p1: '#231b2e', i1: '#f1ebf8', p2: '#11292b', i2: '#e2f7f8', p3: '#3f2f06', i3: '#fff0c8', p4: '#16071a', i4: '#f7e4fb', error: '#ffb7b0' },
  },
];

export interface Door { no: number; id: string; at: string; name: string; alt: string; text: string }
export interface Part { id: string; word: string; title: string; text: string; doors: Door[] }

export const site = {
  name: 'Street Life',
  title: 'Street Life: street photography template',
  description: 'One street, sixteen doors, one day. Walk down the middle: odd numbers on the left, even numbers on the right.',
  lang: 'en',
  key: 'street-look',
  palette: 'enamel',
  palettes,
  swatch: ['bg', 'p3', 'kerb2'],
  nav: [
    { href: '/index.html', label: 'The street' },
    { href: '/walks.html', label: 'Walk along' },
    { href: '/jo.html', label: 'Jo' },
  ],
  parts: [
    {
      id: 'morning', word: 'MORNING', title: 'Still wet', text: 'The street has been washed. Whoever is up now has a reason.',
      doors: [
        { no: 1, id: 'cafe', at: '7:10', name: 'Chairs out', alt: 'A narrow street with café tables under a tree', text: 'She carries four at a time. The fifth always stays behind.' },
        { no: 2, id: 'roses', at: '7:40', name: 'First bucket', alt: 'White roses in pink buckets at a flower stall', text: 'Open at eight. Sold the first bunch at seven forty.' },
        { no: 3, id: 'yellow', at: '8:05', name: 'Two birds', alt: 'A worn yellow house front with two painted birds beside the door', text: 'The door has not opened since the birds were painted.' },
        { no: 4, id: 'bicycle', at: '8:30', name: 'Late', alt: 'A mint green bicycle chained to a fence', text: 'Locked twice, bell bent. Somebody ran the last bit.' },
      ],
    },
    {
      id: 'noon', word: 'NOON', title: 'No shade', text: 'Everybody walks on the even side. I stand on the odd one.',
      doors: [
        { no: 5, id: 'vintage', at: '11:50', name: 'That way', alt: 'A sign on the pavement saying vintage shop with an arrow', text: 'The arrow has pointed to a bakery since March.' },
        { no: 6, id: 'tandem', at: '12:15', name: 'Room for one more', alt: 'A white bicycle with four red saddles', text: 'Four saddles, three helmets, one discussion.' },
        { no: 7, id: 'sparrows', at: '12:40', name: 'Lunch', alt: 'Three sparrows on grey paving stones', text: 'They know which bench eats sandwiches.' },
        { no: 8, id: 'shutters', at: '13:05', name: 'Closed for good', alt: 'Old shop fronts with rusty shutters', text: 'The wall still says 18. The street used to be longer.' },
      ],
    },
    {
      id: 'evening', word: 'EVENING', title: 'Lights on', text: 'Twenty good minutes. The lamps are on and the sky has not noticed.',
      doors: [
        { no: 9, id: 'ivy', at: '18:20', name: 'The green house', alt: 'A white corner house half covered with ivy', text: 'The ivy gets a haircut every second year. This is the other year.' },
        { no: 10, id: 'blue', at: '18:45', name: 'Not hers any more', alt: 'A blue and white bicycle against a peeling wall', text: 'It has stood here so long that something grows through the wheel.' },
        { no: 11, id: 'trinkets', at: '19:10', name: 'Everything, small', alt: 'A shop window full of small colourful things', text: 'I asked for the price of the owl. The owl is not for sale.' },
        { no: 12, id: 'lantern', at: '19:35', name: 'Six stools', alt: 'A dark restaurant front with a white paper lantern and a bicycle', text: 'When the lantern is lit there is soup. When it is out there was soup.' },
      ],
    },
    {
      id: 'night', word: 'NIGHT', title: 'Reflections', text: 'After the rain there are two streets, and the lower one is prettier.',
      doors: [
        { no: 13, id: 'cobbles', at: '22:05', name: 'Last round', alt: 'An empty cobbled street with yellow light at night', text: 'You hear the key before you see anybody.' },
        { no: 14, id: 'square', at: '22:30', name: 'Red umbrella', alt: 'A wet square at night with a person under a red umbrella', text: 'I waited for the umbrella. It did not know that.' },
        { no: 15, id: 'crossing', at: '23:10', name: 'Nobody crosses', alt: 'A dark wet crossing with blue neon signs', text: 'Green for four seconds, for nobody.' },
        { no: 16, id: 'bus', at: '23:58', name: 'The last bus', alt: 'Streaks of light from a passing bus', text: 'Missed it. Got the picture.' },
      ],
    },
  ] as Part[],
  walks: [
    { id: 'morning', date: '2027-03-06', from: '6:45', title: 'Before the shops', meet: 'Corner of No. 1', text: 'Low sun, long shadows, people with bread.' },
    { id: 'noon', date: '2027-03-13', from: '11:30', title: 'Hard light', meet: 'Bench at No. 7', text: 'The light nobody wants. We look for hands, hats and reflections.' },
    { id: 'evening', date: '2027-03-20', from: '17:45', title: 'Twenty good minutes', meet: 'Lamp at No. 9', text: 'We are in place before the lamps come on.' },
    { id: 'night', date: '2027-03-27', from: '21:30', title: 'After the rain', meet: 'Under the roof at No. 12', text: 'Takes place in rain. Moves by a week if the street is dry.' },
  ],
  address: ['Jo Pflaster', 'Street Life, back room of No. 12', '00-000 Sample Town'],
  email: 'jo@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
