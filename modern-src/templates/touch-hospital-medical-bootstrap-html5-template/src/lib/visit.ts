/* Whether a visit is possible: the hours of the ward, the age of the guests and a cold. */
import { clock, type Floor } from '../site.config';

export const hoursOf = (floor: Floor, weekday: number) => floor.visit[weekday === 0 || weekday === 6 ? 1 : 0];

export const answer = (floor: Floor, weekday: number, hour: number, child: boolean, cold: boolean, guests: number) => {
  const [from, to] = hoursOf(floor, weekday);
  const no: string[] = [];
  if (cold && floor.level !== 0) no.push('Not with a cold. A call is a visit too, and the ward will carry the phone to the bed.');
  if (child && !floor.children) no.push('Children under 12 wait with the frog downstairs. The café has crayons.');
  if (hour < from) no.push(`The ward opens for guests at ${clock(from)}.`);
  if (hour >= to) no.push(`Visits end at ${clock(to)}. Try tomorrow.`);
  if (guests > floor.guests) no.push(`No more than ${floor.guests} at a bed at once. Take turns.`);
  return { ok: !no.length, reasons: no.length ? no : [`Until ${clock(to)}. Wash your hands at the door, then follow the ${floor.animal.toLowerCase()}.`] };
};
