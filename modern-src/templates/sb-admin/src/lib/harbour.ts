/*
 * A small tidal harbour: berths with their depth, boats with their draught, and the tide between
 * them. The tide is a sum of two waves with the real periods of moon and sun; the heights are made up.
 * Hours are counted from midnight of the sample day. Depths are in metres below the lowest water.
 */
export interface Berth { id: string; x: number; y: number; side: -1 | 1; long: number; wide: number; depth: number }
export interface Boat { id: string; name: string; kind: 'sail' | 'motor' | 'fishing'; long: number; wide: number; deep: number; dries: boolean; skipper: string; from: string; nights: number; season: boolean; due?: number }

export const scale = 6.4;
export const start = 9.5;
export const span = 48;
export const spare = 0.3;
const pontoons = [
  { name: 'A', x: 250, y: 208, rows: 5, step: 46, long: 9.5, wide: 3.3, depths: [0.3, 0.7, 1.1, 1.4, 1.6] },
  { name: 'B', x: 446, y: 212, rows: 6, step: 50, long: 12.5, wide: 4.1, depths: [0.6, 1, 1.4, 1.8, 2.1, 2.3] },
  { name: 'C', x: 660, y: 236, rows: 5, step: 56, long: 15, wide: 4.8, depths: [1, 1.5, 1.9, 2.3, 2.6] },
];
export const walks = pontoons.map(({ name, x, y, rows, step }) => ({ name, x, top: y - 80, end: y + (rows - 1) * step + 30 }));
export const berths: Berth[] = pontoons.flatMap(({ name, x, y, rows, step, long, wide, depths }) =>
  ([-1, 1] as const).flatMap((side, turn) => Array.from({ length: rows }, (_, row) => ({ id: `${name}${row + 1 + turn * rows}`, x, y: y + row * step, side, long, wide, depth: depths[row]! }))),
);

const boat = (id: string, name: string, kind: Boat['kind'], long: number, wide: number, deep: number, skipper: string, from: string, nights: number, more: Partial<Boat> = {}): Boat => ({ id, name, kind, long, wide, deep, dries: false, season: false, skipper, from, nights, ...more });
export const boats: Boat[] = [
  boat('heron', 'Grey Heron', 'sail', 9.2, 3, 1.5, 'M. Tarrant', 'here', 0, { season: true }),
  boat('nettle', 'Nettle', 'fishing', 6.4, 2.4, 0.7, 'O. Bragg', 'here', 0, { season: true, dries: true }),
  boat('oat', 'Oat', 'fishing', 5.8, 2.2, 0.6, 'J. Pellow', 'here', 0, { season: true, dries: true }),
  boat('jane', 'Plain Jane', 'motor', 7.6, 2.8, 0.8, 'S. Hask', 'here', 0, { season: true }),
  boat('pickle', 'Pickle', 'sail', 7.1, 2.5, 1.1, 'R. Dunmore', 'here', 0, { season: true }),
  boat('sister', 'Little Sister', 'sail', 8.4, 2.9, 1.3, 'E. Quill', 'Port Averil', 2),
  boat('quark', 'Quark', 'motor', 9, 3.2, 0.9, 'T. Wren', 'here', 0, { season: true }),
  boat('moss', 'Mrs Moss', 'fishing', 10.8, 3.9, 1.6, 'H. Moss', 'here', 0, { season: true }),
  boat('fiddler', 'Fiddler', 'sail', 11.4, 3.7, 1.9, 'A. Corey', 'Lannack', 3),
  boat('patience', 'Patience', 'sail', 10.2, 3.4, 1.7, 'D. Lorne', 'here', 0, { season: true }),
  boat('sunday', 'Sunday', 'motor', 10.5, 3.8, 1, 'P. Vesey', 'Port Averil', 1),
  boat('dipper', 'Dipper', 'sail', 9.8, 3.3, 2, 'L. Garrow', 'Stour Point', 4),
  boat('rope', 'Old Rope', 'fishing', 12.1, 4, 1.8, 'C. Penn', 'here', 0, { season: true }),
  boat('kittiwake', 'Kittiwake', 'sail', 12.6, 4, 2.1, 'N. Abery', 'Lannack', 2),
  boat('anna', 'Anna Grete', 'sail', 14.2, 4.4, 2.3, 'B. Holst', 'Sundby', 5),
  boat('marmalade', 'Marmalade', 'motor', 13.1, 4.3, 1.2, 'F. Ives', 'here', 0, { season: true }),
  boat('tern', 'Tern', 'sail', 10.9, 3.5, 1.8, 'K. Rowe', 'Stour Point', 1),
  boat('bilberry', 'Bilberry', 'sail', 11.8, 3.8, 2, 'G. Lisle', 'due', 3, { due: 13.5 }),
  boat('hush', 'Hush', 'motor', 8.7, 3.1, 0.8, 'V. Marsh', 'due', 1, { due: 15 }),
  boat('long', 'The Long Weekend', 'sail', 14.6, 4.5, 2.4, 'I. Sorrel', 'due', 2, { due: 17.25 }),
];
export const berthed: Record<string, string> = { nettle: 'A1', oat: 'A6', jane: 'A7', pickle: 'A3', heron: 'A5', quark: 'A9', sister: 'A4', moss: 'B4', fiddler: 'B5', patience: 'B10', sunday: 'B9', dipper: 'B3', rope: 'B11', tern: 'B6', kittiwake: 'C4', anna: 'C5', marmalade: 'C7' };

export const tide = (hour: number) => 2.35 + 1.5 * Math.cos(((hour - 5.6) / 12.42) * Math.PI * 2) + 0.42 * Math.cos(((hour - 6.4) / 12) * Math.PI * 2);
export const clock = (hour: number) => {
  const all = Math.round(hour * 60);
  return `${String(Math.floor(all / 60) % 24).padStart(2, '0')}:${String(all % 60).padStart(2, '0')}`;
};
export const day = (hour: number) => (hour < 24 ? 'today' : hour < 48 ? 'tomorrow' : 'the day after');
export const metres = (value: number) => `${value.toFixed(1)} m`;

export interface Turn { hour: number; height: number; high: boolean }
export const turns: Turn[] = (() => {
  const list: Turn[] = [];
  for (let hour = 0.05; hour < span; hour += 0.05) {
    const [before, here, after] = [tide(hour - 0.05), tide(hour), tide(hour + 0.05)];
    if (here >= before && here > after) list.push({ hour, height: here, high: true });
    if (here <= before && here < after) list.push({ hour, height: here, high: false });
  }
  return list;
})();

/* The lowest water between now and the end of the curve. */
export const lowest = (from: number) => {
  let best = { hour: from, height: tide(from) };
  for (let hour = from; hour <= span; hour += 0.1) if (tide(hour) < best.height) best = { hour, height: tide(hour) };
  return best;
};
export const under = (one: Pick<Boat, 'deep'>, berth: Berth, hour: number) => berth.depth + tide(hour) - one.deep;
/* When the keel first comes closer to the ground than the spare water allows. */
export const touches = (one: Pick<Boat, 'deep'>, berth: Berth, from: number) => {
  for (let hour = from; hour <= span; hour += 0.1) if (under(one, berth, hour) < 0) return hour;
  return undefined;
};

export type Size = Pick<Boat, 'long' | 'wide' | 'deep' | 'dries'>;
/* Why a boat cannot lie in a berth. An empty answer means it can. */
export const against = (one: Size, berth: Berth, from: number) => {
  if (one.long > berth.long) return `too long by ${metres(one.long - berth.long)}`;
  if (one.wide > berth.wide) return `too wide by ${metres(one.wide - berth.wide)}`;
  const low = lowest(from);
  const water = under(one, berth, low.hour);
  if (water < spare && !one.dries) return water < 0 ? `aground at low water, ${metres(-water)} short` : `only ${metres(water)} under the keel at low water`;
  return '';
};

/* What a night costs: by the metre, the sample harbour has one price. */
export const rate = 2.4;
export const price = (one: Boat) => Math.round(one.long * rate * one.nights * 100) / 100;
export const money = (value: number) => `€${value.toFixed(2)}`;

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((name, index) => ({ name, visitors: [2, 3, 9, 28, 61, 104, 187, 203, 88, 24, 5, 3][index]!, water: [34, 31, 40, 66, 98, 131, 176, 184, 120, 71, 42, 36][index]! }));

/* A hull from above, bow to the right, drawn to scale. */
export const hull = (one: Pick<Boat, 'long' | 'wide' | 'kind'>) => {
  const l = one.long * scale;
  const w = (one.wide * scale) / 2;
  return one.kind === 'sail'
    ? `M0 ${-w * 0.62}Q${l * 0.35} ${-w * 1.22} ${l * 0.62} ${-w * 0.86}Q${l * 0.86} ${-w * 0.5} ${l} 0Q${l * 0.86} ${w * 0.5} ${l * 0.62} ${w * 0.86}Q${l * 0.35} ${w * 1.22} 0 ${w * 0.62}Z`
    : `M0 ${-w * 0.9}L${l * 0.62} ${-w}Q${l * 0.9} ${-w * 0.75} ${l} 0Q${l * 0.9} ${w * 0.75} ${l * 0.62} ${w}L0 ${w * 0.9}Z`;
};
