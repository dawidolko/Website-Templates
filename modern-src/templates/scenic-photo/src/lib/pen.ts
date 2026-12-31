/* Lines drawn by a hand that is in a hurry: circles that do not close and crosses. All in a box of 300 by 200. */
const rings = [
  'M62 26C130 2 252 6 280 78s-52 112-140 112S14 150 20 92 90 14 190 16',
  'M40 40C96 2 236-2 276 60s-10 118-116 128S8 160 14 96 70 22 168 10',
  'M88 14C170-2 280 20 284 96s-70 98-158 94S8 140 20 78 100 6 214 22',
];
export const ring = (index: number) => rings[index % rings.length]!;
export const cross = (index: number) => (index % 2 ? 'M52 34L250 172M244 28L58 170' : 'M44 44L258 160M236 24L70 178');
