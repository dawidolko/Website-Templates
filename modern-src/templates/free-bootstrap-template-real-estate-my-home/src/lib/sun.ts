/*
 * Where the sun stands and where it falls on the floor. Plans are in metres, north is up; the place is at 50 degrees north.
 * A window lies in an outer wall from a to b. Its light on the floor is the window pushed along the rays, cut at the walls of the room.
 */
export type Side = 'n' | 'e' | 's' | 'w';
export interface Room { name: string; x: number; y: number; w: number; h: number }
export interface Pane { room: number; side: Side; a: number; b: number; tall?: boolean }
export interface Plan { w: number; h: number; rooms: Room[]; panes: Pane[]; gaps: string[] }

export const seasons = [
  { id: 'june', name: 'June', tilt: 23.4 },
  { id: 'march', name: 'March', tilt: 0 },
  { id: 'december', name: 'December', tilt: -23.4 },
];
const rad = Math.PI / 180;

export const sunAt = (hour: number, tilt: number) => {
  const place = 50 * rad;
  const lean = tilt * rad;
  const turn = (hour - 12) * 15 * rad;
  const height = Math.asin(Math.sin(place) * Math.sin(lean) + Math.cos(place) * Math.cos(lean) * Math.cos(turn));
  const east = -Math.cos(lean) * Math.sin(turn);
  const north = Math.sin(lean) * Math.cos(place) - Math.cos(lean) * Math.sin(place) * Math.cos(turn);
  const length = Math.hypot(east, north) || 1;
  return { height: height / rad, x: east / length, y: -north / length };
};

const inward: Record<Side, [number, number]> = { n: [0, 1], s: [0, -1], w: [1, 0], e: [-1, 0] };
export const ends = (plan: Plan, { side, a, b }: Pane): [[number, number], [number, number]] =>
  side === 'n' ? [[a, 0], [b, 0]] : side === 's' ? [[a, plan.h], [b, plan.h]] : side === 'w' ? [[0, a], [0, b]] : [[plan.w, a], [plan.w, b]];

export const patch = (plan: Plan, pane: Pane, hour: number, tilt: number) => {
  const sun = sunAt(hour, tilt);
  const [ix, iy] = inward[pane.side];
  const into = -(sun.x * ix + sun.y * iy);
  if (sun.height < 2 || into < 0.06) return '';
  const reach = (z: number) => Math.min(30, z / Math.tan(sun.height * rad));
  const [one, two] = ends(plan, pane);
  const push = ([x, y]: [number, number], z: number) => `${(x - sun.x * reach(z)).toFixed(2)},${(y - sun.y * reach(z)).toFixed(2)}`;
  const low = pane.tall ? 0 : 0.8;
  const room = plan.rooms[pane.room];
  const depth = pane.side === 'n' || pane.side === 's' ? room.h : room.w;
  if (reach(low) * into > depth) return '';
  return [push(one, low), push(two, low), push(two, 2.2), push(one, 2.2)].join(' ');
};

export const lit = (plan: Plan, hour: number, tilt: number) => [...new Set(plan.panes.filter((pane) => patch(plan, pane, hour, tilt)).map((pane) => plan.rooms[pane.room].name))];
export const clock = (hour: number) => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;
export const sentence = (plan: Plan, hour: number, tilt: number) => {
  if (sunAt(hour, tilt).height < 0) return 'It is dark. Time to see how the lamps do.';
  const rooms = lit(plan, hour, tilt).map((name) => name.toLowerCase());
  if (!rooms.length) return 'The sun is on the roof or behind the house. No room has it now.';
  return `Sun in the ${rooms.length > 1 ? `${rooms.slice(0, -1).join(', the ')} and the ${rooms.at(-1)}` : rooms[0]}.`;
};
