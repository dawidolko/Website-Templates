/*
 * The one file to edit first: name, languages, sayings, words on buttons, prices, people and colours.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (first -> --first).
 * What falls from the sky is drawn in lib/rain.ts.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'cloud',
    name: 'Cloud',
    light: { bg: '#b7c5f0', ink: '#141b3d', muted: '#38426f', line: '#8b9cd6', brand: '#141b3d', 'on-brand': '#ffffff', first: '#ffffff', second: '#e2442f', third: '#ffcf4a', surface: '#eef1fc', puddle: '#7f93d8', error: '#93170c' },
    dark: { bg: '#121834', ink: '#eceffd', muted: '#aeb8e2', line: '#36406f', brand: '#b7c5f0', 'on-brand': '#121834', first: '#dfe5fb', second: '#ff7a66', third: '#ffcf4a', surface: '#1c2447', puddle: '#2b3768', error: '#ffb3a8' },
  },
  {
    id: 'moss',
    name: 'Wet moss',
    light: { bg: '#c4d4a4', ink: '#17280f', muted: '#40542f', line: '#97ad71', brand: '#17280f', 'on-brand': '#ffffff', first: '#ffffff', second: '#8c2f63', third: '#ff9d3c', surface: '#f1f5e8', puddle: '#8aa562', error: '#8b1b0e' },
    dark: { bg: '#141d0e', ink: '#eff5e4', muted: '#b4c39b', line: '#3d4f2c', brand: '#c4d4a4', 'on-brand': '#17280f', first: '#eaf1dc', second: '#e88abb', third: '#ffb469', surface: '#1f2b16', puddle: '#2f4120', error: '#ffb3a8' },
  },
  {
    id: 'poppy',
    name: 'Poppy',
    light: { bg: '#f9c3b8', ink: '#3a0b1a', muted: '#6d3140', line: '#dc948c', brand: '#3a0b1a', 'on-brand': '#ffffff', first: '#ffffff', second: '#0d6b6b', third: '#c4153c', surface: '#fff3f0', puddle: '#e2867c', error: '#93170c' },
    dark: { bg: '#2a0914', ink: '#ffe9e5', muted: '#dcaaa8', line: '#643040', brand: '#f9c3b8', 'on-brand': '#3a0b1a', first: '#ffe3dd', second: '#5fc7c3', third: '#ff6f8b', surface: '#3b1220', puddle: '#5c1f30', error: '#ffb3a8' },
  },
];

export const site = {
  name: 'Agency',
  title: 'Agency: translators website template',
  description: 'A free one-page website template for a translation agency: see what falls from the sky in nine languages, watch a button grow, and count the words and the price of your own text.',
  lang: 'en',
  key: 'agency-look',
  palette: 'cloud',
  palettes,
  swatch: ['bg', 'second', 'third'],
  nav: [
    { href: '#rain', label: 'Rain' },
    { href: '#work', label: 'What we translate' },
    { href: '#buttons', label: 'Growing buttons' },
    { href: '#price', label: 'Your text' },
    { href: '#people', label: 'People' },
    { href: '#write', label: 'Write' },
  ],
  /* Sayings for heavy rain, and what they say word by word. more: price of a word in euros. */
  languages: [
    { id: 'en', name: 'English', says: 'It is raining cats and dogs', means: 'Nobody knows for sure why. Theories cost extra.', things: 'cats', word: 0.12 },
    { id: 'cs', name: 'Czech', says: 'Padají trakaře', means: 'Wheelbarrows are falling.', things: 'barrows', word: 0.13 },
    { id: 'el', name: 'Greek', says: 'Βρέχει καρεκλοπόδαρα', means: 'It is raining chair legs.', things: 'chairs', word: 0.15 },
    { id: 'da', name: 'Danish', says: 'Det regner skomagerdrenge', means: 'It is raining shoemakers’ boys.', things: 'boys', word: 0.17 },
    { id: 'nl', name: 'Dutch', says: 'Het regent pijpenstelen', means: 'It is raining pipe stems.', things: 'pipes', word: 0.15 },
    { id: 'es', name: 'Spanish', says: 'Está lloviendo a cántaros', means: 'It is raining by the jugful.', things: 'jugs', word: 0.11 },
    { id: 'de', name: 'German', says: 'Es regnet Bindfäden', means: 'It is raining bits of string.', things: 'strings', word: 0.14 },
    { id: 'pl', name: 'Polish', says: 'Leje jak z cebra', means: 'It pours as if from a wooden tub.', things: 'tubs', word: 0.12 },
    { id: 'fr', name: 'French', says: 'Il pleut des cordes', means: 'It is raining ropes.', things: 'ropes', word: 0.14 },
  ],
  buttons: [
    { en: 'Add to basket', de: 'In den Warenkorb', fr: 'Ajouter au panier', es: 'Añadir a la cesta', pl: 'Dodaj do koszyka', cs: 'Přidat do košíku', el: 'Προσθήκη στο καλάθι', da: 'Læg i kurv', nl: 'In winkelwagen' },
    { en: 'Save', de: 'Speichern', fr: 'Enregistrer', es: 'Guardar', pl: 'Zapisz', cs: 'Uložit', el: 'Αποθήκευση', da: 'Gem', nl: 'Opslaan' },
    { en: 'Settings', de: 'Einstellungen', fr: 'Paramètres', es: 'Ajustes', pl: 'Ustawienia', cs: 'Nastavení', el: 'Ρυθμίσεις', da: 'Indstillinger', nl: 'Instellingen' },
    { en: 'Sign up', de: 'Registrieren', fr: 'S’inscrire', es: 'Registrarse', pl: 'Zarejestruj się', cs: 'Registrovat se', el: 'Εγγραφή', da: 'Tilmeld dig', nl: 'Registreren' },
  ] as Record<string, string>[],
  work: [
    { name: 'Menus', text: 'So that nobody orders “fried embarrassment” again.' },
    { name: 'Manuals', text: 'By people who have built the shelf before they wrote step 4.' },
    { name: 'Websites and apps', text: 'With all their buttons, and with the plural forms. Polish has three.' },
    { name: 'Novels', text: 'Slowly. One person, one book, and a second person who reads it aloud.' },
    { name: 'Contracts and papers', text: 'With stamp and signature, for offices that want one.' },
    { name: 'Voices', text: 'For film and radio, in the length that the mouth on the screen allows.' },
  ],
  years: [
    ['1998', 'Two desks in the back of a bakery. First job: the label of a jam.'],
    ['2006', 'The ninth language. The tenth desk. The bakery wants its room back.'],
    ['2015', 'A dictionary of 212 words for bad weather, for a maker of raincoats.'],
    ['2024', 'We begin to correct machines. They are fast, and they are never ashamed.'],
  ],
  people: [
    { name: 'Berenike Holm', text: 'Runs it. Dreams in three languages and swears in a fourth.' },
    { name: 'Tomáš Vrba', text: 'Novels. Has looked for one adjective since October.' },
    { name: 'Ines Quiroga', text: 'Menus and subtitles. Always hungry, always on time.' },
  ],
  sums: { least: 45, perDay: 2000 },
  phone: '+00 000 000 039',
  email: 'words@example.com',
  address: ['Agency for Words', '12 Comma Court', '00-000 Sample Town'],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
