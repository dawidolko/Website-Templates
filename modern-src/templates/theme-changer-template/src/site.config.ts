/*
 * The one file to edit first: names, texts and the sheets of the sample book. A palette is a pair of sheets, one for
 * light and one for dark. All other colours are worked out from the sheet in lib/colour.ts.
 */
import { inksFor } from './lib/colour';
import type { Palette } from './lib/look';

export const sheets = [
  { id: 'coal', name: 'Coal', hex: '#24262b' },
  { id: 'smoke', name: 'Smoke', hex: '#a3a9ae' },
  { id: 'salt', name: 'Salt', hex: '#e6ebef' },
  { id: 'sky', name: 'Sky', hex: '#b4d8f5' },
  { id: 'pool', name: 'Pool', hex: '#3cb2d6' },
  { id: 'ink', name: 'Ink', hex: '#1d3094' },
  { id: 'plum', name: 'Plum', hex: '#5b1f50' },
  { id: 'blotter', name: 'Blotter', hex: '#f6a6b9' },
  { id: 'post', name: 'Post box', hex: '#cf3a2b' },
  { id: 'marigold', name: 'Marigold', hex: '#f5a81c' },
  { id: 'lemon', name: 'Lemon', hex: '#f8e23e' },
  { id: 'pea', name: 'Pea', hex: '#a9cb3f' },
  { id: 'bottle', name: 'Bottle', hex: '#11513b' },
  { id: 'mint', name: 'Mint', hex: '#a5e0cc' },
  { id: 'chalk', name: 'Chalk', hex: '#fbfbf9' },
];
const sheet = (id: string) => inksFor(sheets.find((item) => item.id === id)!.hex);

export const pairs: Record<string, [string, string]> = { quiet: ['salt', 'coal'], loud: ['lemon', 'bottle'], soft: ['blotter', 'ink'] };
const palettes: Palette[] = [['quiet', 'Salt and Coal'], ['loud', 'Lemon and Bottle'], ['soft', 'Blotter and Ink']].map(([id, name]) => ({ id, name, light: sheet(pairs[id][0]), dark: sheet(pairs[id][1]) }));

export const site = {
  name: 'Recto',
  title: 'Recto: a paper sample book that dyes the whole page',
  description: 'A free website template for a paper maker: pull a sheet out of the fan and the page is printed on it with an ink that can be read, copy the CSS of six paper shadows and work out the spine of a book.',
  lang: 'en',
  key: 'recto-look',
  palette: 'quiet',
  palettes,
  swatch: ['bg', 'ink', 'brand'],
  nav: [
    { href: '/index.html#fan', label: 'Sheets' },
    { href: '/index.html#lie', label: 'Shadows' },
    { href: '/index.html#spine', label: 'Spine' },
    { href: '/index.html#samples', label: 'Samples' },
  ],
  /* Millimetres in the real size of the page, height and width. */
  formats: [['A6, a postcard', 105, 148], ['A5, a novel', 148, 210], ['A4, a report', 210, 297]] as [string, number, number][],
  weights: [
    { grams: 70, name: 'Bible', text: 'You can see the next page through it.' },
    { grams: 90, name: 'Letter', text: 'What comes out of a good printer.' },
    { grams: 120, name: 'Book', text: 'Turns quietly, takes a pen.' },
    { grams: 170, name: 'Poster', text: 'Folds once and remembers it.' },
    { grams: 300, name: 'Card', text: 'Stands up by itself.' },
  ],
  lies: [
    { id: 'flat', name: 'Flat', text: 'It lies on the table and you slide it about.' },
    { id: 'lifted', name: 'Corners up', text: 'It came out of a roll. The middle touches the table, the corners do not.' },
    { id: 'curled', name: 'One curl', text: 'Somebody has turned this page often.' },
    { id: 'leaning', name: 'Leaning', text: 'It stands, and the shadow falls behind it.' },
    { id: 'pile', name: 'A pile', text: 'Three sheets, none of them straight.' },
    { id: 'turned', name: 'Dropped', text: 'Nobody has tidied up yet.' },
  ],
  address: ['Recto Paper Mill', 'Weir Bank 2', '00-000 Sample Town'],
  email: 'mill@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
