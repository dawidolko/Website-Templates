/* Which van it takes, how long it will be and what that costs. Quarter hours are rounded up. */
import { pack, type Placed, type Van } from './pack';
import { sum, things, type Load } from './things';

export interface Truck extends Van { id: string; name: string; crew: number; hour: number }
export interface Plan { truck: Truck; placed: Placed[]; trips: number; full: number; hours: number; price: number; cubic: number }
export const plan = (load: Load, trucks: Truck[], floors: number, km: number): Plan => {
  const cubic = sum(load);
  let truck = trucks.at(-1)!;
  let packed = pack(load, truck);
  for (const one of trucks) {
    if (cubic > one.long * one.wide * one.high) continue;
    const tried = pack(load, one);
    if (!tried.left) {
      truck = one;
      packed = tried;
      break;
    }
  }
  const room = truck.long * truck.wide * truck.high;
  const trips = packed.left ? Math.ceil(cubic / (room * 0.72)) : 1;
  const work = things.reduce((all, thing) => all + (load[thing.id] ?? 0) * thing.carry, 0);
  const minutes = 30 + ((work * 2) / (truck.crew / 2)) * (1 + floors * 0.12) + trips * (km * 1.6 + 20);
  const hours = Math.max(2, Math.ceil(minutes / 15) / 4);
  return { truck, placed: packed.placed, trips: Math.max(1, trips), full: Math.min(100, Math.round((packed.placed.reduce((all, one) => all + one.l * one.w * one.h, 0) / room) * 100)), hours, cubic, price: Math.round(hours * truck.hour + km * 1.2 * 2 * trips + (load.piano ? 140 * load.piano : 0)) };
};
export const time = (hours: number) => `${Math.floor(hours)}${{ 0: '', 25: '¼', 50: '½', 75: '¾' }[Math.round((hours % 1) * 100)] ?? ''} hours`;
