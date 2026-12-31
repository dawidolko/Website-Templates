/*
 * The one file to edit first: names, texts, homes and colours. at is the corner of the street grid where the front door is.
 * A palette is a season: grass, water, the trees and the walls of the blocks change with it.
 */
import type { Palette } from './lib/look';
import type { Spot } from './lib/city';

const palettes: Palette[] = [
  {
    id: 'spring',
    name: 'Spring',
    light: { bg: '#ffffff', surface: '#f0f4ec', ink: '#122a1e', muted: '#4b6055', line: '#c9d5c9', brand: '#1c6b45', 'on-brand': '#ffffff', accent: '#ff8ab8', 'on-accent': '#3b0420', error: '#b3122e', land: '#e4e9e0', court: '#cfe3c4', wall: '#ffffff', grass: '#66b36a', water: '#7cc4ee', tree: '#ff9fc4', leaf: '#ffd3e4', bark: '#2f8a52' },
    dark: { bg: '#0b1a13', surface: '#15291f', ink: '#e8f5ec', muted: '#a4bfb0', line: '#30493c', brand: '#ff9fc4', 'on-brand': '#3b0420', accent: '#ff9fc4', 'on-accent': '#3b0420', error: '#ffb0b8', land: '#13231b', court: '#1b3a2a', wall: '#3a5146', grass: '#225c3c', water: '#1d4e74', tree: '#c4608a', leaf: '#ef9bbf', bark: '#3d8a5b' },
  },
  {
    id: 'summer',
    name: 'Summer',
    light: { bg: '#ffffff', surface: '#eef7fb', ink: '#06283d', muted: '#446273', line: '#c2d8e2', brand: '#005c8a', 'on-brand': '#ffffff', accent: '#ffd000', 'on-accent': '#2b2300', error: '#b3122e', land: '#dfeef0', court: '#c6e8cb', wall: '#ffffff', grass: '#35a35a', water: '#2fa9e0', tree: '#127a44', leaf: '#5cc46b', bark: '#ffd000' },
    dark: { bg: '#071823', surface: '#0f2a3b', ink: '#e4f4fc', muted: '#9dbdcd', line: '#29495b', brand: '#ffd84a', 'on-brand': '#2b2300', accent: '#ffd84a', 'on-accent': '#2b2300', error: '#ffb0b8', land: '#0f2430', court: '#17392f', wall: '#3a5463', grass: '#1b5a3a', water: '#155c86', tree: '#2f8d56', leaf: '#6fce82', bark: '#d8b52e' },
  },
  {
    id: 'autumn',
    name: 'Autumn',
    light: { bg: '#ffffff', surface: '#f5f1fa', ink: '#2a1140', muted: '#625073', line: '#d9cee4', brand: '#5d2a91', 'on-brand': '#ffffff', accent: '#ff9d2e', 'on-accent': '#331800', error: '#b3122e', land: '#ebe6f0', court: '#dfe0b8', wall: '#ffffff', grass: '#a9b84a', water: '#8ea6e8', tree: '#e8641b', leaf: '#ffb23e', bark: '#b33a16' },
    dark: { bg: '#170b24', surface: '#27163a', ink: '#f3ebfb', muted: '#bfa9d3', line: '#47325d', brand: '#ffb35c', 'on-brand': '#331800', accent: '#ffb35c', 'on-accent': '#331800', error: '#ffb0b8', land: '#211331', court: '#3a3520', wall: '#514164', grass: '#5a6327', water: '#33498f', tree: '#c4561c', leaf: '#f59a38', bark: '#8b3216' },
  },
];

export interface Home { id: string; street: string; at: Spot; deal: 'buy' | 'rent'; price: number; rooms: number; size: number; floors: number; floor: number; tint: string; text: string; has: string[] }
export const homes: Home[] = [
  { id: 'cherry-lane-4', street: '4 Cherry Lane', at: [3, 1], deal: 'buy', price: 298000, rooms: 3, size: 68, floors: 4, floor: 2, tint: '#f3b7a4', text: 'In April the light in the bedroom is pink. It lasts nine days and people come to see it.', has: ['Lift', 'Cellar'] },
  { id: 'garden-row-11', street: '11 Garden Row', at: [1, 3], deal: 'rent', price: 890, rooms: 2, size: 47, floors: 3, floor: 1, tint: '#f6d57a', text: 'You step out of the kitchen and stand on grass. The gate has no lock, only a stone.', has: ['Terrace', 'No steps'] },
  { id: 'lime-square-2', street: '2 Lime Square', at: [4, 4], deal: 'buy', price: 264000, rooms: 2, size: 55, floors: 5, floor: 4, tint: '#a9d3e8', text: 'Fourth floor over the chess table. You will learn the openings whether you like it or not.', has: ['Lift', 'Balcony'] },
  { id: 'mill-street-19', street: '19 Mill Street', at: [2, 5], deal: 'rent', price: 1240, rooms: 4, size: 88, floors: 3, floor: 3, tint: '#d8c1ef', text: 'Top floor with a corridor long enough for a scooter. The tenants below know and agree.', has: ['Pets welcome', 'Cellar'] },
  { id: 'orchard-gate-1', street: '1 Orchard Gate', at: [3, 8], deal: 'buy', price: 412000, rooms: 5, size: 124, floors: 2, floor: 1, tint: '#ef9a86', text: 'A house of its own. Three apple trees lean over the wall and nobody has complained yet.', has: ['Garden', 'Garage'] },
  { id: 'quay-7', street: '7 East Quay', at: [7, 6], deal: 'buy', price: 356000, rooms: 3, size: 74, floors: 6, floor: 5, tint: '#8fd0c0', text: 'Water in front, station behind. You hear one of them, and it is not the trains.', has: ['Lift', 'Balcony'] },
  { id: 'station-road-30', street: '30 Station Road', at: [8, 4], deal: 'rent', price: 760, rooms: 1, size: 34, floors: 6, floor: 3, tint: '#f6d57a', text: 'One room, one window, four minutes to a train to anywhere.', has: ['Lift', 'Furnished'] },
  { id: 'meadow-end-6', street: '6 Meadow End', at: [11, 4], deal: 'buy', price: 338000, rooms: 4, size: 91, floors: 3, floor: 2, tint: '#a9d3e8', text: 'The last street before the meadow. In the morning there are hares and one jogger.', has: ['Balcony', 'Pets welcome'] },
  { id: 'kite-hill-3', street: '3 Kite Hill', at: [10, 1], deal: 'rent', price: 1580, rooms: 4, size: 102, floors: 4, floor: 4, tint: '#ef9a86', text: 'Under the roof, with a view over the hill. In October you count kites at breakfast.', has: ['Lift', 'Terrace'] },
  { id: 'depot-yard-8', street: '8 Depot Yard', at: [9, 8], deal: 'buy', price: 229000, rooms: 2, size: 51, floors: 4, floor: 1, tint: '#d8c1ef', text: 'Tram rails still run through the yard. The ceiling is as high as a tram, too.', has: ['No steps', 'Allotment'] },
  { id: 'west-quay-12', street: '12 West Quay', at: [5, 3], deal: 'rent', price: 1090, rooms: 3, size: 70, floors: 5, floor: 2, tint: '#f3b7a4', text: 'Between the school and the bridge. Useful for exactly eleven years of life.', has: ['Lift', 'Pets welcome'] },
  { id: 'north-gate-21', street: '21 North Gate', at: [6, 1], deal: 'buy', price: 185000, rooms: 1, size: 38, floors: 5, floor: 3, tint: '#8fd0c0', text: 'Small and calm. A little further from the green, and you see that in the price.', has: ['Balcony', 'Cellar'] },
];

export const site = {
  name: 'Park City',
  title: 'Park City: homes by the minutes to a tree',
  description: 'Say where you go every day and how far you like to walk to a park. The map finds homes along real street routes, not in a circle.',
  lang: 'en',
  key: 'park-city-look',
  palette: 'spring',
  palettes,
  swatch: ['grass', 'tree', 'water'],
  currency: '€',
  nav: [
    { href: '/index.html', label: 'Map' },
    { href: '/parks.html', label: 'Six parks' },
    { href: '/contact.html', label: 'Meet us' },
  ],
  address: ['Bench 14, Lime Square', '00-000 Park City'],
  email: 'bench@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
export const money = (value: number) => site.currency + value.toLocaleString('en').replaceAll(',', ' ');
export const cost = (home: Home) => money(home.price) + (home.deal === 'rent' ? ' a month' : '');
export const roomsOf = (count: number) => (count === 1 ? '1 room' : `${count} rooms`);
