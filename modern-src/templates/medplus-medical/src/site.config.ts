/*
 * The one file to edit first: names, texts, opening hours, services, the prices of the plan and the
 * colours. Everything is sample content. led is the light of the sign, off is a dot without light.
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'green',
    name: 'White wall, green light',
    light: { bg: '#f3f8f4', surface: '#ffffff', ink: '#07110c', muted: '#42544a', line: '#b4c7bb', brand: '#00683a', 'on-brand': '#ffffff', accent: '#2bff88', 'on-accent': '#07110c', sign: '#07110c', led: '#2bff88', off: '#17291f', error: '#a40f35' },
    dark: { bg: '#15211b', surface: '#1f3027', ink: '#ecfaf1', muted: '#a8c4b4', line: '#3c5748', brand: '#2bff88', 'on-brand': '#00250f', accent: '#2bff88', 'on-accent': '#00250f', sign: '#030805', led: '#2bff88', off: '#13241a', error: '#ffb0c0' },
  },
  {
    id: 'blue',
    name: 'Pale wall, blue light',
    light: { bg: '#e3edff', surface: '#f8fbff', ink: '#0a1030', muted: '#404a75', line: '#a3b6e2', brand: '#1a35c9', 'on-brand': '#ffffff', accent: '#74d7ff', 'on-accent': '#0a1030', sign: '#0a1030', led: '#74d7ff', off: '#1c2550', error: '#a10f3c' },
    dark: { bg: '#141b3d', surface: '#202a57', ink: '#edf2ff', muted: '#b0bce8', line: '#424f8c', brand: '#74d7ff', 'on-brand': '#022235', accent: '#74d7ff', 'on-accent': '#022235', sign: '#050818', led: '#74d7ff', off: '#161e44', error: '#ffb1c4' },
  },
  {
    id: 'pink',
    name: 'Rose wall, pink light',
    light: { bg: '#ffe6f0', surface: '#fff8fb', ink: '#2b0518', muted: '#6c3a52', line: '#e6a9c3', brand: '#a3075a', 'on-brand': '#ffffff', accent: '#ff8fcb', 'on-accent': '#2b0518', sign: '#2b0518', led: '#ff9ad0', off: '#4a1530', error: '#9b0d2c' },
    dark: { bg: '#38102a', surface: '#4d1a3b', ink: '#fff0f7', muted: '#e2b2cb', line: '#7d3f62', brand: '#ff9ad0', 'on-brand': '#3a001f', accent: '#ff9ad0', 'on-accent': '#3a001f', sign: '#14030d', led: '#ff9ad0', off: '#33101f', error: '#ffb9c0' },
  },
];

/* Monday is 0. Times are hours of the day; null means closed. */
export const week: { name: string; open: [number, number] | null }[] = [
  { name: 'Monday', open: [7.5, 19] },
  { name: 'Tuesday', open: [7.5, 19] },
  { name: 'Wednesday', open: [7.5, 19] },
  { name: 'Thursday', open: [7.5, 19] },
  { name: 'Friday', open: [7.5, 17] },
  { name: 'Saturday', open: [8, 14] },
  { name: 'Sunday', open: null },
];

export const people = [
  { id: 'adult', one: 'adult', many: 'adults', price: 19, text: 'from 18' },
  { id: 'child', one: 'child', many: 'children', price: 8, text: 'the third is free' },
  { id: 'senior', one: 'over 65', many: 'over 65', price: 15, text: 'the nurse comes to you' },
];
export const most = 6;
export const single = 45;
export const freeFrom = 3;

export const services = [
  { id: 'talk', name: 'A visit with a family doctor', text: 'Twenty minutes, one person, as many questions as fit.', who: ['adult', 'senior'], how: 'here', minutes: 20, price: 45, plan: true },
  { id: 'call', name: 'A visit by phone', text: 'For results, repeats and things you can describe in words.', who: ['adult', 'child', 'senior'], how: 'phone', minutes: 10, price: 25, plan: true },
  { id: 'kid', name: 'A visit with the children’s doctor', text: 'There is a box of dinosaurs. They have been washed.', who: ['child'], how: 'here', minutes: 25, price: 45, plan: true },
  { id: 'school', name: 'Papers for school and sport', text: 'Bring the form, we bring the stamp.', who: ['child'], how: 'here', minutes: 15, price: 20, plan: true },
  { id: 'home', name: 'A visit at home', text: 'When the stairs are the problem.', who: ['senior', 'child'], how: 'home', minutes: 30, price: 80, plan: false },
  { id: 'blood', name: 'Blood test', text: 'Before breakfast, until 10:00. The result comes the next day.', who: ['adult', 'child', 'senior'], how: 'here', minutes: 10, price: 30, plan: true },
  { id: 'heart', name: 'ECG', text: 'Lying down, five minutes, cold at first.', who: ['adult', 'senior'], how: 'here', minutes: 15, price: 35, plan: true },
  { id: 'jab', name: 'Vaccination', text: 'The price of the vaccine comes on top. A plaster with a pattern does not.', who: ['adult', 'child', 'senior'], how: 'here', minutes: 15, price: 15, plan: true },
  { id: 'wound', name: 'Small wounds', text: 'Cleaning, stitches, a new dressing.', who: ['adult', 'child', 'senior'], how: 'here', minutes: 20, price: 40, plan: true },
  { id: 'physio', name: 'Physiotherapy', text: 'A back, a knee, homework for both.', who: ['adult', 'senior'], how: 'here', minutes: 45, price: 55, plan: false },
  { id: 'food', name: 'Talking about food', text: 'With a dietician. You will not be weighed unless you want to.', who: ['adult', 'child', 'senior'], how: 'phone', minutes: 40, price: 50, plan: false },
  { id: 'nurse', name: 'The nurse comes round', text: 'Dressings and injections at your kitchen table.', who: ['senior'], how: 'home', minutes: 30, price: 45, plan: true },
];

export const site = {
  name: 'MedPlus',
  title: 'MedPlus: a family practice that adds up',
  description: 'Add your people and see one price for all of them, look up services and prices, and find out if the door is open now.',
  lang: 'en',
  key: 'medplus-look',
  palette: 'green',
  palettes,
  swatch: ['bg', 'sign', 'led'],
  currency: '€',
  nav: [
    { href: '/services.html', label: 'Services' },
    { href: '/plan.html', label: 'Plan' },
    { href: '/visit.html', label: 'Hours' },
  ],
  address: ['24 Sample Road', '00-000 Sample Town'],
  email: 'plus@example.com',
  phone: '+00 000 000 000',
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
