/*
 * A plain model of speech in an open office. Reverberation after Sabine; speech starts with 57.4 dB(A)
 * at one metre and gets quieter with every doubling of the distance. Good for a first idea, a measurement
 * replaces it.
 */
export interface Room { long: number; wide: number; ceiling: boolean; carpet: boolean; curtains: boolean; screens: boolean }
const high = 2.8;
const noise = 38;

export const desks = ({ long, wide }: Room) => {
  const [columns, rows] = [Math.floor((long - 1) / 2.6), Math.floor((wide - 1) / 2.4)];
  const [left, top] = [(long - columns * 2.6) / 2 + 1.3, (wide - rows * 2.4) / 2 + 1.2];
  return Array.from({ length: columns * rows }, (_, index) => ({ x: left + (index % columns) * 2.6, y: top + Math.floor(index / columns) * 2.4 }));
};
export const wallArea = ({ long }: Room) => long * high;

export const reverb = (room: Room) => {
  const floor = room.long * room.wide;
  const walls = 2 * (room.long + room.wide) * high;
  const hung = room.curtains ? wallArea(room) : 0;
  const soft = floor * (room.carpet ? 0.25 : 0.02) + floor * (room.ceiling ? 0.8 : 0.04) + (walls - hung) * 0.05 + hung * 0.5 + floor * 0.12 + (room.screens ? desks(room).length * 0.9 : 0);
  return (0.161 * floor * high) / soft;
};
/* 1 means that every syllable arrives, 0 that nothing does. Below 0.5 a voice stops to distract. */
export const clear = (room: Room, metres: number) => {
  const drop = 3.5 + (room.ceiling ? 2.4 : 0) + (room.screens ? 1.8 : 0) + (room.curtains ? 0.6 : 0) + (room.carpet ? 0.4 : 0);
  const level = Math.min(1, Math.max(0, (57.4 - drop * Math.log2(Math.max(1, metres)) - noise + 15) / 30));
  const blur = 1 - 1 / (1 + reverb(room) * 0.25);
  return level * (1 - blur * Math.min(1, metres / 6));
};
export const reach = (room: Room) => {
  let metres = 1;
  while (metres < 40 && clear(room, metres) > 0.5) metres += 0.1;
  return metres;
};
/* How many letters of a hundred arrive. */
export const share = (quality: number) => Math.min(1, Math.max(0, (quality - 0.12) / 0.5));

/* The quiet, high sounds go first: s, f, t, k, p and h. Vowels carry furthest. */
export const heard = (text: string, part: number) =>
  [...text].map((letter, index) => {
    const luck = Math.abs(Math.sin((index + 1) * 78.233) * 43758.5453) % 1;
    const weak = /[sftkphcxz]/i.test(letter) ? 0.35 : /[aeiou]/i.test(letter) ? -0.2 : 0.08;
    return !/\p{L}|\p{N}/u.test(letter) || luck * 0.62 + 0.19 + weak < part || part > 0.985;
  });
