/*
 * The one file to edit first: the designer, the plays, the acts of the CV and the colours of the house.
 * The sets themselves are drawn in lib/sets.ts, one list of flats per play.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'green',
    name: 'Green house, red curtain',
    light: { bg: '#ffffff', surface: '#fdeee6', ink: '#16211e', muted: '#4d5f59', line: '#c9d6d1', brand: '#b8261d', 'on-brand': '#ffffff', house: '#0e5a4b', house2: '#0a4639', 'on-house': '#ffffff', trim: '#f0c25a', curtain: '#dd4035', curtain2: '#a92a22', paper: '#ffffff', error: '#a8121f' },
    dark: { bg: '#101d1a', surface: '#1a2f2a', ink: '#eef7f3', muted: '#a9c2ba', line: '#345048', brand: '#ff8d80', 'on-brand': '#330703', house: '#083a30', house2: '#052a22', 'on-house': '#f3fbf8', trim: '#dcae48', curtain: '#b93228', curtain2: '#86211a', paper: '#e9f1ee', error: '#ffb1ab' },
  },
  {
    id: 'blue',
    name: 'Blue house, pink curtain',
    light: { bg: '#ffffff', surface: '#eaf0ff', ink: '#111a35', muted: '#4b5678', line: '#c4cfeb', brand: '#20409a', 'on-brand': '#ffffff', house: '#22459f', house2: '#18347d', 'on-house': '#ffffff', trim: '#ffd0dd', curtain: '#f592b2', curtain2: '#cf6489', paper: '#ffffff', error: '#a8121f' },
    dark: { bg: '#0e1530', surface: '#1a2448', ink: '#eef2ff', muted: '#adb9de', line: '#36447a', brand: '#a9beff', 'on-brand': '#0a1640', house: '#142a68', house2: '#0d1f50', 'on-house': '#f1f5ff', trim: '#e6a9bb', curtain: '#cc6789', curtain2: '#98425f', paper: '#e8edfb', error: '#ffb1ab' },
  },
  {
    id: 'powder',
    name: 'Powder house, plum curtain',
    light: { bg: '#ffffff', surface: '#e6f1ef', ink: '#2b1220', muted: '#654757', line: '#dfc3cb', brand: '#7a1c48', 'on-brand': '#ffffff', house: '#f4b9b4', house2: '#e39c98', 'on-house': '#2b1220', trim: '#fff3e8', curtain: '#7a1c48', curtain2: '#561031', paper: '#ffffff', error: '#a8121f' },
    dark: { bg: '#200f18', surface: '#351a28', ink: '#fcf0f4', muted: '#d7b3c1', line: '#5c3547', brand: '#ffabc9', 'on-brand': '#3d0a22', house: '#6d3740', house2: '#53272f', 'on-house': '#fff3f4', trim: '#eecfc4', curtain: '#4d0f2c', curtain2: '#33071c', paper: '#f6e8ec', error: '#ffb1ab' },
  },
];

export interface Play { id: string; title: string; by: string; house: string; year: number; director: string; problem: string; answer: string; change: string; flats: string[]; light: string }

export const site = {
  name: 'John Quill',
  title: 'John Quill: stage designer portfolio and CV template',
  description: 'A portfolio in a theatre. Change the set, the light and your seat, read the playbill and print the CV as a programme.',
  lang: 'en',
  key: 'john-look',
  palette: 'green',
  palettes,
  swatch: ['house', 'curtain', 'trim'],
  nav: [
    { href: '/index.html', label: 'Stage' },
    { href: '/plays.html', label: 'Plays' },
    { href: '/cv.html', label: 'Programme' },
    { href: '/hire.html', label: 'Hire' },
  ],
  lights: [{ id: 'day', name: 'Morning' }, { id: 'dusk', name: 'Evening' }, { id: 'night', name: 'Night' }],
  plays: [
    { id: 'keeper', title: 'The Keeper’s Daughter', by: 'After a sailor’s song', house: 'Harbour Playhouse', year: 2026, director: 'R. Amsel', problem: 'A play at sea, in a house with no fly tower and one stagehand.', answer: 'Three rows of painted waves on rails. The stagehand rocks all of them with one rope.', change: 'Storm to calm in nine seconds.', flats: ['front waves', 'waves with the boat', 'back waves', 'rock and lighthouse', 'islands', 'sky cloth'], light: 'dusk' },
    { id: 'chairs', title: 'Nine Chairs', by: 'A comedy in two dinners', house: 'Studio Nine', year: 2025, director: 'T. Bell', problem: 'Nine guests, one of whom never arrives, and a stage of six by five metres.', answer: 'The chairs hang from the ceiling. Each guest lets one down on entering. The last one stays up there.', change: 'None. The room fills up instead.', flats: ['table', 'near chairs', 'far chairs', 'room with door and window'], light: 'day' },
    { id: 'wood', title: 'The Wood Moves', by: 'Three witches, one crown', house: 'Old Granary Theatre', year: 2024, director: 'S. Varga', problem: 'A wood has to come closer without the audience seeing it.', answer: 'Four rows of trunks. A row moves one step whenever everybody looks at the crown.', change: 'Twenty-two small ones that nobody noticed.', flats: ['near trunks', 'second row and the crown', 'third row', 'far wood', 'sky cloth'], light: 'night' },
    { id: 'roofs', title: 'Washing Day', by: 'A musical with a cat', house: 'City Summer Stage', year: 2023, director: 'P. Okoro', problem: 'Open air, wind, and a love story between two chimneys.', answer: 'A washing line that carries letters from one roof to the other. The wind was given a part.', change: 'The sheets close for the interval.', flats: ['near roof and cat', 'washing line', 'far roofs', 'towers', 'sky'], light: 'day' },
  ] as Play[],
  acts: [
    { act: 'Act one', years: '2008 to 2012', title: 'Student', text: 'Scenography at the Sample Academy. First set: a kitchen in which nothing worked, on purpose.' },
    { act: 'Act two', years: '2012 to 2016', title: 'Model maker', text: 'Workshop of the Old Granary Theatre. About a hundred model boxes at 1:25, and one that fell off a bicycle.' },
    { act: 'Act three', years: '2016 to 2021', title: 'Resident designer', text: 'Harbour Playhouse. Four premieres a year, one lorry, one painter, one very patient carpenter.' },
    { act: 'Act four', years: '2021 to today', title: 'On his own', text: 'Sets for houses from sixty to nine hundred seats. The first talk is about the changes, not about the colours.' },
  ],
  props: ['Model boxes at 1:25', 'Ground plans and sections', 'Scene painting', 'Drawing in Vectorworks and Blender', 'Budgets that hold until the premiere', 'Talking to carpenters'],
  others: ['Teaches model making at the Sample Academy, one term a year', 'Prize of the Small Stages 2024, for The Wood Moves (a sample prize)', 'Speaks English, Hungarian and stagehand'],
  address: ['John Quill', 'Stage Door, Paint Lane 3', '00-000 Sample Town'],
  email: 'john@example.com',
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
