/*
 * The one file to edit first: names, texts, the trips day by day, prices and the colours of the map.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (course -> --course).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'forest',
    name: 'Forest map',
    light: { bg: '#ffffff', surface: '#f0f6e6', ink: '#1c1a17', muted: '#575349', line: '#cfd6c0', brand: '#9b0f73', 'on-brand': '#ffffff', accent: '#ffce3d', 'on-accent': '#1c1a17', course: '#b3128a', open: '#ffdc7d', wood: '#a8d98b', wood2: '#6fbd62', water: '#5fc3e8', contour: '#b9783c', path: '#1c1a17', error: '#a8121f' },
    dark: { bg: '#141d16', surface: '#1f2c21', ink: '#f2f6ea', muted: '#b4c2ac', line: '#3b4d3d', brand: '#ff9bdd', 'on-brand': '#38062a', accent: '#ffce3d', 'on-accent': '#1c1a17', course: '#ff7fd4', open: '#4a4426', wood: '#26472c', wood2: '#1b5a34', water: '#1c5d7a', contour: '#8d6a42', path: '#dfe6d6', error: '#ffb0b0' },
  },
  {
    id: 'snow',
    name: 'Ski map',
    light: { bg: '#ffffff', surface: '#e9f3fa', ink: '#10202e', muted: '#475c6e', line: '#c0d3e1', brand: '#b81322', 'on-brand': '#ffffff', accent: '#7fe0d2', 'on-accent': '#06231f', course: '#d9182b', open: '#f3f9fd', wood: '#bcdfe0', wood2: '#8bc4c9', water: '#4aa5e0', contour: '#7f9fc0', path: '#10202e', error: '#a8121f' },
    dark: { bg: '#0c1826', surface: '#15273a', ink: '#eef6fc', muted: '#a9c0d3', line: '#2f4a63', brand: '#ff9a9a', 'on-brand': '#3d040a', accent: '#7fe0d2', 'on-accent': '#06231f', course: '#ff7676', open: '#1a3047', wood: '#1b4450', wood2: '#1f5a63', water: '#155a92', contour: '#54779a', path: '#d9e8f3', error: '#ffb0b0' },
  },
  {
    id: 'dry',
    name: 'Dry land map',
    light: { bg: '#ffffff', surface: '#fbf2dd', ink: '#26190c', muted: '#665543', line: '#e2d0ab', brand: '#1238a8', 'on-brand': '#ffffff', accent: '#ff9f6b', 'on-accent': '#2d0f00', course: '#1545d0', open: '#ffe08f', wood: '#f3c266', wood2: '#d5c47a', water: '#45b7c4', contour: '#c06a2c', path: '#26190c', error: '#a8121f' },
    dark: { bg: '#211710', surface: '#32241a', ink: '#fdf4e6', muted: '#d2bda3', line: '#584432', brand: '#a4bcff', 'on-brand': '#08163f', accent: '#ff9f6b', 'on-accent': '#2d0f00', course: '#93b0ff', open: '#55401f', wood: '#6b4a1e', wood2: '#50502a', water: '#1d6470', contour: '#a87143', path: '#f0e2cd', error: '#ffb0b0' },
  },
];

/*
 * One trip is one course on a map: every day ends at a control. x and y are its place on a sheet of
 * 800 by 560, km and up are the distance and the climb of the day. seed draws the land around it.
 */
export const trips = [
  {
    id: 'volcano', name: 'Round the volcano', photo: 'volcano', alt: 'A green volcano with a small plume of smoke', level: 'steady', months: 'December to April', price: 118, seed: 11,
    text: 'You walk a full circle and the mountain never looks the same twice. Two nights are on farms, the rest in small inns.',
    days: [
      { name: 'Coffee farm', text: 'A short walk between the rows, a long supper.', km: 7, up: 180, x: 210, y: 440 },
      { name: 'Old lava field', text: 'Black stone, orchids, and wind that smells of matches.', km: 13, up: 420, x: 120, y: 280 },
      { name: 'Hanging bridges', text: 'Six bridges. You may cross them slowly.', km: 11, up: 350, x: 214, y: 118 },
      { name: 'Hot springs', text: 'The day the boots stay off after two.', km: 9, up: 160, x: 410, y: 70 },
      { name: 'Cloud ridge', text: 'The highest night. Bring the warm layer.', km: 14, up: 780, x: 606, y: 142 },
      { name: 'Lake shore', text: 'Down through the trees and into the water.', km: 15, up: 120, x: 664, y: 330 },
    ],
  },
  {
    id: 'bay', name: 'Bay of small towns', photo: 'bay', alt: 'A narrow bay between steep mountains with towns on the shore', level: 'easy', months: 'April to June, September', price: 96, seed: 27,
    text: 'A path above the water, a town every evening, and a boat for anyone who has had enough of stairs.',
    days: [
      { name: 'The walls', text: 'Up the old steps before the sun reaches them.', km: 6, up: 260, x: 150, y: 150 },
      { name: 'Two islands', text: 'Rowed across, walked around, rowed back.', km: 8, up: 60, x: 300, y: 262 },
      { name: 'Chestnut village', text: 'Shade all day, honey at the end of it.', km: 12, up: 390, x: 470, y: 170 },
      { name: 'Fishing pier', text: 'Flat and lazy. Supper is what the boats brought.', km: 9, up: 40, x: 640, y: 260 },
      { name: 'The saddle', text: 'One real climb, and the whole bay below it.', km: 13, up: 710, x: 560, y: 440 },
    ],
  },
  {
    id: 'ice', name: 'Along the ice', photo: 'glacier', alt: 'The blue front of a glacier above green water', level: 'hard', months: 'July and August', price: 164, seed: 43,
    text: 'Short days in distance, long ones in effort. A guide leads every step on the ice.',
    days: [
      { name: 'Last road', text: 'The bus turns back, we do not.', km: 6, up: 210, x: 130, y: 470 },
      { name: 'Moraine camp', text: 'Tents on gravel, soup in the big pot.', km: 10, up: 540, x: 250, y: 350 },
      { name: 'First ice', text: 'Learning to walk again, with spikes.', km: 7, up: 260, x: 384, y: 262 },
      { name: 'Blue wall', text: 'We stop where it is safe and listen to it crack.', km: 9, up: 310, x: 536, y: 200 },
      { name: 'Refuge', text: 'Beds. A stove. Very bad playing cards.', km: 8, up: 420, x: 660, y: 110 },
      { name: 'Pass', text: 'The top of the trip in every sense.', km: 12, up: 690, x: 700, y: 290 },
      { name: 'Green valley', text: 'Grass again. It feels loud.', km: 16, up: 90, x: 590, y: 450 },
    ],
  },
  {
    id: 'dunes', name: 'Four nights of sand', photo: 'dunes', alt: 'Red sand with ripples under a pale sky', level: 'steady', months: 'October to March', price: 132, seed: 58,
    text: 'We walk early and late and do nothing at all in between. Camels carry the water, you carry a hat.',
    days: [
      { name: 'Last palms', text: 'Dates for the pocket, water for the camels.', km: 9, up: 40, x: 170, y: 400 },
      { name: 'Stone plain', text: 'Nothing grows, everything echoes.', km: 16, up: 90, x: 330, y: 300 },
      { name: 'First dune', text: 'Up on all fours, down on your back.', km: 11, up: 240, x: 450, y: 420 },
      { name: 'The well', text: 'Forty metres of rope and a lot of patience.', km: 14, up: 130, x: 640, y: 330 },
    ],
  },
  {
    id: 'lagoon', name: 'The red lagoon', photo: 'lagoon', alt: 'A red mineral lake in front of mountains', level: 'hard', months: 'May to October', price: 149, seed: 71,
    text: 'High, dry and strange. The first two days are for breathing, and we mean that.',
    days: [
      { name: 'Salt town', text: 'Slow steps, much tea.', km: 4, up: 60, x: 120, y: 200 },
      { name: 'Cactus island', text: 'An island with no sea around it.', km: 8, up: 150, x: 262, y: 116 },
      { name: 'Red shore', text: 'Algae do that. The flamingos do not mind.', km: 12, up: 220, x: 430, y: 190 },
      { name: 'Steam field', text: 'Up before dawn, when the ground smokes.', km: 10, up: 380, x: 604, y: 130 },
      { name: 'Two lakes', text: 'One green, one white, one bench.', km: 13, up: 300, x: 650, y: 330 },
      { name: 'Stone forest', text: 'Wind has been carving here for a while.', km: 15, up: 110, x: 430, y: 450 },
    ],
  },
  {
    id: 'canyon', name: 'Narrow light', photo: 'canyon', alt: 'Purple and orange walls of a narrow canyon seen from below', level: 'easy', months: 'March to May, October', price: 104, seed: 90,
    text: 'Three days between walls you can touch with both hands. The light is best at eleven, so nobody gets up early.',
    days: [
      { name: 'Dry river', text: 'Flat sand and the first turn.', km: 8, up: 70, x: 200, y: 160 },
      { name: 'The slot', text: 'Sideways in places. Leave the big bag.', km: 7, up: 120, x: 410, y: 300 },
      { name: 'The rim', text: 'Out, up, and suddenly all that sky.', km: 11, up: 430, x: 620, y: 200 },
    ],
  },
];

export const ways = [
  { name: 'On your own', factor: 1, text: 'The map, the beds and a number to call.', has: [true, true, false, false, true] },
  { name: 'With a guide', factor: 1.45, text: 'Somebody who knows which door to knock on.', has: [true, true, true, false, true] },
  { name: 'Bags carried', factor: 1.8, text: 'You carry a sandwich. We carry the rest.', has: [true, true, true, true, true] },
];
export const parts = ['Beds and breakfast', 'Printed map and course file', 'A guide on every walking day', 'Bags moved from bed to bed', 'A phone number that is answered at night'];

export const site = {
  name: 'Traveller',
  title: 'Traveller: walking trips drawn as courses on a map',
  description: 'Say how many days you have and see how far you get. Six walking trips, day by day, on hand-drawn maps.',
  lang: 'en',
  key: 'traveller-look',
  palette: 'forest',
  palettes,
  swatch: ['wood', 'open', 'course'],
  currency: '€',
  nav: [
    { href: '/index.html', label: 'Map' },
    { href: '/index.html#trips', label: 'Trips' },
    { href: '/prices.html', label: 'Prices' },
    { href: '/contact.html', label: 'Ask us' },
  ],
  address: ['Platform 4, Sample Station', '00-000 Sample City'],
  email: 'walk@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
export type Trip = (typeof trips)[number];
