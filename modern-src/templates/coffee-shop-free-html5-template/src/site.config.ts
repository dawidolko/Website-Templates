/*
 * The one file to edit first: name, texts, menu, prices, opening hours and colours.
 * Everything here is sample content. A palette has a light and a dark set; every name in it
 * becomes a CSS variable (brand -> --brand).
 */
import type { Palette } from './lib/look';

export type Layer = 'espresso' | 'water' | 'milk' | 'foam' | 'chocolate' | 'ice' | 'tea' | 'coffee' | 'mint' | 'lemon';
export type Diet = 'vegan' | 'decaf' | 'no-gluten' | 'no-nuts';

export interface Drink {
  id: string;
  name: string;
  ml: number;
  price: number;
  text: string;
  /* From the bottom of the cup to the top; the parts add up to 100. */
  layers: [Layer, number][];
}

export interface Item {
  name: string;
  text: string;
  price: number;
  group: 'coffee' | 'tea' | 'cold' | 'oven';
  diet: Diet[];
  layers?: Drink['layers'];
}

const palettes: Palette[] = [
  {
    id: 'tile',
    name: 'Bottle green',
    light: { bg: '#eaf3ec', surface: '#ffffff', ink: '#0d3027', muted: '#446258', line: '#b9d2c3', brand: '#0c5643', 'on-brand': '#eefaf1', accent: '#ff9fb2', 'on-accent': '#3d0c1b', pop: '#ffd84f', error: '#a8123a', glass: '#8fd0b8' },
    dark: { bg: '#08271f', surface: '#0f372c', ink: '#e8f6ec', muted: '#a5c7b7', line: '#24584a', brand: '#0f6b53', 'on-brand': '#f1fbf4', accent: '#ff9fb2', 'on-accent': '#3d0c1b', pop: '#ffd84f', error: '#ffb3c0', glass: '#8fd0b8' },
  },
  {
    id: 'enamel',
    name: 'Blue enamel',
    light: { bg: '#edf2fc', surface: '#ffffff', ink: '#131f52', muted: '#4c5684', line: '#c0cbea', brand: '#2440b8', 'on-brand': '#f3f6ff', accent: '#ffcf3f', 'on-accent': '#1b2147', pop: '#ff8a70', error: '#a8123a', glass: '#a3b7f7' },
    dark: { bg: '#101a44', surface: '#18255c', ink: '#ecf0ff', muted: '#b0bce6', line: '#33438a', brand: '#3452d6', 'on-brand': '#ffffff', accent: '#ffcf3f', 'on-accent': '#1b2147', pop: '#ff9d86', error: '#ffb3c0', glass: '#a3b7f7' },
  },
  {
    id: 'cherry',
    name: 'Coffee cherry',
    light: { bg: '#fdecef', surface: '#ffffff', ink: '#40091c', muted: '#7a4353', line: '#f0c3cc', brand: '#b0143a', 'on-brand': '#fff3f5', accent: '#8fdcc8', 'on-accent': '#0a3a30', pop: '#ffc94d', error: '#8a1030', glass: '#f6a3b5' },
    dark: { bg: '#36081a', surface: '#4b1027', ink: '#ffeaee', muted: '#e0aab7', line: '#75274a', brand: '#c91f49', 'on-brand': '#ffffff', accent: '#8fdcc8', 'on-accent': '#0a3a30', pop: '#ffc94d', error: '#ffc0ca', glass: '#f6a3b5' },
  },
];

const drinks: Drink[] = [
  { id: 'espresso', name: 'Espresso', ml: 40, price: 2.4, text: 'One short, thick shot. Drink it standing up.', layers: [['espresso', 100]] },
  { id: 'cortado', name: 'Cortado', ml: 130, price: 3.1, text: 'Half coffee, half warm milk, so neither one wins.', layers: [['espresso', 48], ['milk', 44], ['foam', 8]] },
  { id: 'flat-white', name: 'Flat white', ml: 180, price: 3.6, text: 'A double shot under silky milk with hardly any foam.', layers: [['espresso', 34], ['milk', 56], ['foam', 10]] },
  { id: 'cappuccino', name: 'Cappuccino', ml: 200, price: 3.5, text: 'Even thirds. The foam is the point.', layers: [['espresso', 30], ['milk', 35], ['foam', 35]] },
  { id: 'latte', name: 'Latte', ml: 300, price: 3.8, text: 'The long, milky one. Ask for oat if you like it sweeter.', layers: [['espresso', 20], ['milk', 68], ['foam', 12]] },
  { id: 'americano', name: 'Americano', ml: 260, price: 2.9, text: 'Hot water first, then the shot, so the crema stays on top.', layers: [['water', 74], ['espresso', 26]] },
  { id: 'mocha', name: 'Mocha', ml: 300, price: 4.2, text: 'Melted dark chocolate at the bottom. Stir it, or save it for last.', layers: [['chocolate', 16], ['espresso', 20], ['milk', 48], ['foam', 16]] },
];

const items: Item[] = [
  ...drinks.map<Item>(({ name, text, price, layers }) => ({ name, text, price, layers, group: 'coffee', diet: ['no-gluten', 'no-nuts'] })),
  { name: 'Batch filter', text: 'A big pot of the light roast, fresh every hour.', price: 2.7, group: 'coffee', diet: ['vegan', 'no-gluten', 'no-nuts'], layers: [['coffee', 100]] },
  { name: 'Decaf of the week', text: 'Any drink above, without the buzz.', price: 3.6, group: 'coffee', diet: ['decaf', 'no-gluten', 'no-nuts'], layers: [['espresso', 34], ['milk', 56], ['foam', 10]] },
  { name: 'Breakfast tea', text: 'Strong enough for milk. Served in a pot for two cups.', price: 2.8, group: 'tea', diet: ['vegan', 'no-gluten', 'no-nuts'], layers: [['tea', 100]] },
  { name: 'Mint and lemon', text: 'Fresh leaves, hot water, nothing else.', price: 3, group: 'tea', diet: ['vegan', 'decaf', 'no-gluten', 'no-nuts'], layers: [['mint', 100]] },
  { name: 'Masala chai', text: 'Simmered on the stove with ginger and cardamom.', price: 3.9, group: 'tea', diet: ['no-gluten', 'no-nuts'], layers: [['tea', 80], ['foam', 20]] },
  { name: 'Rooibos', text: 'Red, round and free of caffeine.', price: 2.8, group: 'tea', diet: ['vegan', 'decaf', 'no-gluten', 'no-nuts'], layers: [['tea', 100]] },
  { name: 'Cold brew', text: 'Sixteen hours in cold water, poured over ice.', price: 3.9, group: 'cold', diet: ['vegan', 'no-gluten', 'no-nuts'], layers: [['ice', 30], ['coffee', 70]] },
  { name: 'Espresso tonic', text: 'Bitter on bitter, with a slice of lemon.', price: 4.3, group: 'cold', diet: ['vegan', 'no-gluten', 'no-nuts'], layers: [['ice', 24], ['water', 46], ['espresso', 30]] },
  { name: 'Iced latte', text: 'Cold milk, two shots, plenty of ice.', price: 4.1, group: 'cold', diet: ['no-gluten', 'no-nuts'], layers: [['ice', 24], ['milk', 50], ['espresso', 26]] },
  { name: 'Cloudy lemonade', text: 'Pressed in the morning. Gone by four on hot days.', price: 3.4, group: 'cold', diet: ['vegan', 'decaf', 'no-gluten', 'no-nuts'], layers: [['lemon', 76], ['ice', 24]] },
  { name: 'Butter croissant', text: 'Baked three times a day, so there is a warm one.', price: 2.6, group: 'oven', diet: ['decaf', 'no-nuts'] },
  { name: 'Almond slice', text: 'Dense, damp and made without flour.', price: 3.4, group: 'oven', diet: ['decaf', 'no-gluten'] },
  { name: 'Banana bread', text: 'Toasted, with salted oat spread.', price: 3.3, group: 'oven', diet: ['vegan', 'decaf', 'no-nuts'] },
  { name: 'Cheese toastie', text: 'Three cheeses, leeks, mustard. Cut on the diagonal.', price: 5.8, group: 'oven', diet: ['decaf', 'no-nuts'] },
];

export const site = {
  name: 'Second Crack',
  title: 'Second Crack: coffee shop website template',
  description: 'A free coffee shop template with a drink explorer, a menu you can filter, a bean shop, opening hours and a table form.',
  lang: 'en',
  key: 'second-crack-look',
  palette: 'tile',
  palettes,
  swatch: ['brand', 'accent', 'pop'],
  currency: '€',
  nav: [
    { href: '/menu.html', label: 'Menu' },
    { href: '/beans.html', label: 'Beans' },
    { href: '/visit.html', label: 'Visit' },
  ],
  hero: {
    title: 'What’s in the cup?',
    text: 'Pick a drink and see how we build it. Then come in and we will make it for you.',
  },
  drinks,
  items,
  groups: { coffee: 'Coffee', tea: 'Tea', cold: 'Cold', oven: 'From the oven' },
  diets: { vegan: 'Vegan', decaf: 'No caffeine', 'no-gluten': 'No gluten', 'no-nuts': 'No nuts' } as Record<Diet, string>,
  special: {
    title: 'On the counter today',
    text: 'The oven goes on at five. What comes out of it depends on the season and on who is baking.',
    items: ['Butter croissants, first tray at seven', 'Rhubarb buns until they run out', 'Leek and cheese toasties from eleven'],
  },
  about: {
    title: 'A small room with a loud grinder',
    text: [
      'Second Crack is the moment in roasting when the beans snap for the second time. We stop just before it. That keeps the sweetness in and the smoke out.',
      'We roast on Mondays behind the glass wall. Come and watch, the bench on the left is the warm one.',
    ],
  },
  stations: [
    { name: 'The roaster', text: 'Twelve kilos at a time, every Monday. Ask to smell the green beans.', tool: 'drum' },
    { name: 'The bar', text: 'Two baristas, one old lever machine and a scale under every cup.', tool: 'lever' },
    { name: 'The oven', text: 'Starts first and finishes first. Flour comes from a mill in the next town.', tool: 'pin' },
  ],
  beans: [
    { id: 'morning', name: 'Monday Morning', origin: 'Brazil and Colombia', roast: 'Dark', taste: 'Cocoa, walnut, brown sugar', price: 9.5, sweet: 4, body: 5, bright: 1, colour: 'brand', shape: 'sun' },
    { id: 'hillside', name: 'Hillside', origin: 'Ethiopia', roast: 'Light', taste: 'Apricot, black tea, honey', price: 12.5, sweet: 4, body: 2, bright: 5, colour: 'accent', shape: 'hills' },
    { id: 'long-table', name: 'Long Table', origin: 'Guatemala', roast: 'Medium', taste: 'Plum, almond, toffee', price: 11, sweet: 5, body: 4, bright: 3, colour: 'pop', shape: 'stripes' },
    { id: 'rain', name: 'Rain Check', origin: 'Sumatra', roast: 'Dark', taste: 'Cedar, molasses, clove', price: 10.5, sweet: 2, body: 5, bright: 1, colour: 'ink', shape: 'rain' },
    { id: 'evening', name: 'Early Evening', origin: 'Mexico, decaf', roast: 'Medium', taste: 'Milk chocolate, red apple', price: 11.5, sweet: 4, body: 3, bright: 2, colour: 'surface', shape: 'moon' },
  ],
  sizes: [{ grams: 250, factor: 1 }, { grams: 500, factor: 1.9 }, { grams: 1000, factor: 3.6 }],
  grinds: ['Whole beans', 'Espresso', 'Moka pot', 'Filter', 'French press'],
  /* Sunday is 0, as in JavaScript dates. An empty list means closed. */
  hours: [
    { day: 'Sunday', open: [9, 16] },
    { day: 'Monday', open: [] },
    { day: 'Tuesday', open: [7, 18] },
    { day: 'Wednesday', open: [7, 18] },
    { day: 'Thursday', open: [7, 20] },
    { day: 'Friday', open: [7, 20] },
    { day: 'Saturday', open: [8, 18] },
  ] as { day: string; open: number[] }[],
  address: ['12 Sample Street', '00-000 Sample Town'],
  phone: '+00 000 000 000',
  email: 'hello@example.com',
  faq: [
    { q: 'Can I bring a dog?', a: 'Yes. There is a water bowl by the door and a jar of biscuits behind the bar.' },
    { q: 'Is there a quiet place to work?', a: 'The long table at the back has sockets. At weekends we keep it for groups.' },
    { q: 'Do you have a step-free entrance?', a: 'Yes, from the courtyard. The toilet on the ground floor has handrails and a wide door.' },
    { q: 'Can I buy one cup to take away?', a: 'You can, and it costs less if you bring your own.' },
  ],
  credit: { text: 'Free template by Dawid Olko', href: 'https://templateswebsite.dawidolko.pl/' },
};
