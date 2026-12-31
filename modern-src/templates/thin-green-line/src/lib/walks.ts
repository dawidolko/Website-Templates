/* The walks, oldest first as on the line, with everything that is counted or drawn from their profile. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Walk = CollectionEntry<'walks'>;
type Line = [number, number][];

export const walks = async () => (await getCollection('walks')).sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
export const address = (walk: Walk) => `/walks/${walk.id}.html`;
export const when = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const length = (walk: Walk) => walk.data.line.at(-1)![0];
export const climb = (walk: Walk) => walk.data.line.reduce((sum, [, height], index, line) => sum + (index ? Math.max(0, height - line[index - 1][1]) : 0), 0);
export const highest = (walk: Walk) => Math.max(...walk.data.line.map(([, height]) => height));

/* Four kilometres an hour, and ten minutes more for every hundred metres up. */
export const hours = (walk: Walk) => {
  const minutes = Math.round(((length(walk) / 4) * 60 + climb(walk) / 10) / 15) * 15;
  return `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ''}`;
};

/* A point of the line in percent of a box. Low hills are drawn larger than life, or nobody would see them. */
export const points = (line: Line, top = 420, room = 0.8): [number, number][] =>
  line.map(([km, height]) => [(km / line.at(-1)![0]) * 100, 100 - (8 + Math.sqrt(height / top) * 100 * room)]);

export const path = (line: Line, top?: number, room?: number) => points(line, top, room).map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
export const summit = (line: Line, top?: number, room?: number) => Math.min(...points(line, top, room).map(([, y]) => y));

/* The shape for a photo. When it is cropped, the photo begins at the highest point and not at the top of the box. */
export const clip = (line: Line, top?: number, room?: number, cropped = false) => {
  const start = cropped ? summit(line, top, room) : 0;
  return `polygon(${points(line, top, room).map(([x, y]) => `${x.toFixed(2)}% ${(((y - start) / (100 - start)) * 100).toFixed(2)}%`).join(',')},100% 100%,0 100%)`;
};
