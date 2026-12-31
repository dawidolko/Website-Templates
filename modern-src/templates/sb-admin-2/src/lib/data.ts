/*
 * Sample data of the panel: a made-up shop with bicycle parts. The same seed gives the same
 * orders at every build, and "today" is a fixed day, so the pages always look complete.
 * To use real data, replace the exported lists and keep their types.
 */
export type Status = 'pick' | 'picking' | 'packed' | 'sent' | 'returned';
export type Channel = 'Web shop' | 'Counter' | 'Phone';

export interface Product { sku: string; name: string; group: string; bin: string; stock: number; min: number; max: number; price: number }
export interface Customer { id: string; name: string; town: string; email: string; since: number; note: string }
export interface Line { sku: string; qty: number }
export interface Order { id: string; customer: string; date: string; hour: number; due: string; channel: Channel; status: Status; lines: Line[]; total: number; note?: string }

export const TODAY = '2027-01-14';

let seed = 20270114;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
};
const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)]!;
const between = (from: number, to: number) => from + Math.floor(random() * (to - from + 1));

export const addDays = (day: string, count: number) => {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
};

/* One bay for each group, four levels, two bins on a level. The first bin is on the top left. */
const range: [string, [string, number][]][] = [
  ['Tyres', [['Road tyre 28 mm', 34], ['City tyre 42 mm', 29], ['Gravel tyre 40 mm', 42], ['Winter tyre', 48], ['Inner tube 28 inch', 7], ['Inner tube 20 inch', 6], ['Rim tape', 4], ['Tyre levers', 5]]],
  ['Drive', [['Chain, 9 speed', 19], ['Chain, 11 speed', 28], ['Cassette 11-34', 46], ['Chainring 42T', 31], ['Pedals, flat', 27], ['Bottom bracket', 24], ['Derailleur hanger', 14], ['Chain guard', 16]]],
  ['Brakes', [['Brake pads, disc', 13], ['Brake pads, rim', 8], ['Disc rotor 160 mm', 22], ['Brake lever', 25], ['Brake cable set', 9], ['Hydraulic hose', 18], ['Bleed kit', 32], ['Rim brake caliper', 21]]],
  ['Lights', [['Front light, dynamo', 45], ['Front light, battery', 33], ['Rear light', 18], ['Rear light, rack', 23], ['Reflector set', 6], ['Light bracket', 5], ['Charging cable', 7], ['Hub dynamo wheel', 118]]],
  ['Bags', [['Pannier 20 l', 64], ['Pannier 12 l', 49], ['Handlebar bag', 39], ['Saddle bag', 19], ['Frame bag', 35], ['Top tube bag', 22], ['Rain cover', 12], ['Pannier hooks', 8]]],
  ['Tools', [['Multi-tool', 26], ['Floor pump', 38], ['Hand pump', 21], ['Patch kit', 4], ['Torque wrench', 58], ['Chain tool', 15], ['Cone spanner', 9], ['Work stand', 129]]],
];

export const bays = range.map(([group], index) => ({ letter: 'ABCDEF'[index]!, group }));
export const levels = [4, 3, 2, 1];

export const products: Product[] = range.flatMap(([group, items], bay) =>
  items.map(([name, price], index) => {
    const max = price > 60 ? 12 : price > 25 ? 24 : 60;
    const min = Math.round(max * 0.25);
    const roll = random();
    const stock = roll < 0.06 ? 0 : roll < 0.2 ? between(1, min - 1) : between(min + 1, max);
    const bin = `${'ABCDEF'[bay]}-${levels[Math.floor(index / 2)]}-${(index % 2) + 1}`;
    return { sku: `${group.slice(0, 2).toUpperCase()}${String(index + 1).padStart(2, '0')}`, name, group, bin, stock, min, max, price };
  }),
);
export const productOf = Object.fromEntries(products.map((product) => [product.sku, product])) as Record<string, Product>;

const places = ['Hill Road', 'Canal Street', 'Old Mill', 'North Gate', 'Station Square', 'Harbour', 'Blue Door', 'Long Meadow', 'Quarry Lane', 'Bridge End', 'Market Yard', 'Lower Town'];
const kinds = ['Cycling Club', 'Repairs', 'Couriers', 'School', 'Rentals', 'Bike Kitchen'];
const notes = ['Collects at the counter on Fridays.', 'Wants one invoice a month.', 'Ring before delivery, the gate is locked.', '', 'Prefers paper over plastic.', ''];
export const customers: Customer[] = Array.from({ length: 24 }, (_, index) => {
  const place = places[index % places.length]!;
  const name = `${place} ${kinds[(index + Math.floor(index / 12) * 2) % kinds.length]}`;
  return { id: `C${String(index + 1).padStart(3, '0')}`, name, town: `Sampleton ${1 + (index % 9)}`, email: `${name.toLowerCase().replaceAll(' ', '.')}@example.com`, since: 2019 + (index % 8), note: notes[index % notes.length]! };
});
export const customerOf = Object.fromEntries(customers.map((customer) => [customer.id, customer])) as Record<string, Customer>;

const hours = [9, 9, 10, 10, 10, 11, 11, 12, 13, 14, 15, 15, 16, 16, 16, 17, 17, 18];
const list: Order[] = [];
let number = 2300;
for (let back = 179; back >= 0; back -= 1) {
  const date = addDays(TODAY, -back);
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (weekday === 0) continue;
  const busy = weekday === 1 ? 5 : weekday === 6 ? 2 : 3;
  const season = 1 + 0.35 * Math.cos((back / 180) * Math.PI * 2);
  const count = back === 0 ? 7 : Math.max(1, Math.round(busy * season * (0.6 + random() * 0.8)));
  const day = Array.from({ length: count }, () => (back === 0 ? between(8, 11) : pick(hours))).sort((a, b) => a - b);
  for (const hour of day) {
    const lines: Line[] = [];
    for (let line = between(1, 4); line > 0; line -= 1) {
      const product = pick(products);
      if (!lines.some((entry) => entry.sku === product.sku)) lines.push({ sku: product.sku, qty: product.price > 40 ? 1 : between(1, 4) });
    }
    const roll = random();
    const status: Status = back === 0 ? (roll < 0.7 ? 'pick' : 'picking') : back === 1 ? pick(['pick', 'picking', 'packed', 'packed', 'sent']) : back === 2 ? pick(['packed', 'sent', 'sent', 'pick']) : roll < 0.04 ? 'returned' : 'sent';
    list.push({
      id: String((number += 1)),
      customer: customers[Math.floor(random() ** 1.5 * customers.length)]!.id,
      date,
      hour,
      due: addDays(date, back === 1 && roll < 0.6 ? 1 : weekday === 6 ? 2 : weekday === 5 && random() < 0.5 ? 3 : between(1, 2)),
      channel: random() < 0.62 ? 'Web shop' : random() < 0.6 ? 'Counter' : 'Phone',
      status,
      lines,
      total: lines.reduce((sum, line) => sum + productOf[line.sku]!.price * line.qty, 0),
      note: random() < 0.12 ? pick(['Leave with the neighbour.', 'Needs an invoice.', 'Gift, no price on the slip.']) : undefined,
    });
  }
}
export const orders = list.reverse();
export const orderOf = Object.fromEntries(orders.map((order) => [order.id, order])) as Record<string, Order>;

export const steps: { id: Status; label: string; icon: 'clock' | 'hand' | 'box' | 'truck' | 'back' }[] = [
  { id: 'pick', label: 'To pick', icon: 'clock' },
  { id: 'picking', label: 'Picking', icon: 'hand' },
  { id: 'packed', label: 'Packed', icon: 'box' },
  { id: 'sent', label: 'Sent', icon: 'truck' },
  { id: 'returned', label: 'Returned', icon: 'back' },
];
export const stepOf = Object.fromEntries(steps.map((step) => [step.id, step])) as Record<Status, (typeof steps)[number]>;

const money = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
export const euro = (value: number) => money.format(value);
export const day = (date: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });
export const pieces = (order: Order) => order.lines.reduce((sum, line) => sum + line.qty, 0);
export const count = (value: number, one: string, many = `${one}s`) => `${value} ${value === 1 ? one : many}`;
