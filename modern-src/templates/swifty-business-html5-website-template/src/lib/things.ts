/* What can go into the van: length, width and height in metres, the way movers load it. */
export interface Thing { id: string; name: string; label: string; size: [number, number, number]; kind: 'blanket' | 'kitchen' | 'box' | 'odd'; carry: number }
export const things: Thing[] = [
  { id: 'box', name: 'Boxes', label: 'box', size: [0.5, 0.4, 0.4], kind: 'box', carry: 1 },
  { id: 'bed', name: 'Double beds', label: 'bed', size: [2, 0.45, 1.5], kind: 'blanket', carry: 8 },
  { id: 'single', name: 'Single beds', label: 'bed', size: [2, 0.35, 0.95], kind: 'blanket', carry: 6 },
  { id: 'sofa', name: 'Sofas', label: 'sofa', size: [2, 0.9, 0.85], kind: 'blanket', carry: 8 },
  { id: 'armchair', name: 'Armchairs', label: 'chair', size: [0.85, 0.85, 0.9], kind: 'blanket', carry: 4 },
  { id: 'wardrobe', name: 'Wardrobes', label: 'wardrobe', size: [1.2, 0.6, 1.75], kind: 'blanket', carry: 12 },
  { id: 'drawers', name: 'Chests of drawers', label: 'drawers', size: [1, 0.5, 0.9], kind: 'blanket', carry: 6 },
  { id: 'bookcase', name: 'Bookcases', label: 'shelves', size: [0.8, 0.35, 1.8], kind: 'blanket', carry: 5 },
  { id: 'table', name: 'Tables', label: 'table', size: [1.6, 0.25, 0.9], kind: 'blanket', carry: 5 },
  { id: 'desk', name: 'Desks', label: 'desk', size: [1.4, 0.7, 0.75], kind: 'blanket', carry: 5 },
  { id: 'chairs', name: 'Pairs of chairs', label: 'chairs', size: [0.5, 0.5, 1.1], kind: 'blanket', carry: 2 },
  { id: 'washer', name: 'Washing machines', label: 'washer', size: [0.6, 0.6, 0.85], kind: 'kitchen', carry: 7 },
  { id: 'fridge', name: 'Fridges', label: 'fridge', size: [0.6, 0.65, 1.75], kind: 'kitchen', carry: 8 },
  { id: 'television', name: 'Televisions', label: 'tv', size: [1.3, 0.2, 0.8], kind: 'odd', carry: 2 },
  { id: 'bicycle', name: 'Bicycles', label: 'bicycle', size: [1.7, 0.35, 1.05], kind: 'odd', carry: 2 },
  { id: 'plant', name: 'Big plants', label: 'plant', size: [0.5, 0.5, 1.4], kind: 'odd', carry: 2 },
  { id: 'piano', name: 'Pianos', label: 'piano', size: [1.5, 0.65, 1.25], kind: 'odd', carry: 40 },
];
export type Load = Record<string, number>;
export const homes: { name: string; load: Load }[] = [
  { name: 'One room', load: { box: 14, single: 1, armchair: 1, desk: 1, bookcase: 1, chairs: 1, bicycle: 1, plant: 1 } },
  { name: 'Two rooms', load: { box: 26, bed: 1, sofa: 1, wardrobe: 1, drawers: 1, bookcase: 1, table: 1, chairs: 2, washer: 1, television: 1, plant: 2 } },
  { name: 'A house', load: { box: 60, bed: 1, single: 2, sofa: 1, armchair: 2, wardrobe: 2, drawers: 3, bookcase: 3, table: 2, desk: 1, chairs: 3, washer: 1, fridge: 1, television: 1, bicycle: 3, plant: 3 } },
];
export const volume = ([long, wide, high]: [number, number, number]) => long * wide * high;
export const sum = (load: Load) => things.reduce((all, thing) => all + (load[thing.id] ?? 0) * volume(thing.size), 0);
export const write = (load: Load) => things.filter((thing) => load[thing.id]).map((thing) => `${thing.id}.${load[thing.id]}`).join('_');
export const read = (text: string): Load => Object.fromEntries(text.split('_').flatMap((part) => {
  const [id, count] = part.split('.');
  return things.some((thing) => thing.id === id) && Number(count) > 0 ? [[id!, Math.min(99, Math.round(Number(count)))]] : [];
}));
