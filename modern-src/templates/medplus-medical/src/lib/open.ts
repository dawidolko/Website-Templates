/* Whether the practice is open at a moment, and until when or from when. */
import { week } from '../site.config';

export const clock = (hour: number) => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;

export const state = (now: Date) => {
  const today = (now.getDay() + 6) % 7;
  const hour = now.getHours() + now.getMinutes() / 60;
  const open = week[today].open;
  if (open && hour >= open[0] && hour < open[1]) return { open: true, text: `Open until ${clock(open[1])}` };
  for (let ahead = open && hour < open[0] ? 0 : 1; ahead < 8; ahead += 1) {
    const day = week[(today + ahead) % 7];
    if (day.open) return { open: false, text: `Closed. We open ${ahead === 0 ? 'today' : ahead === 1 ? 'tomorrow' : `on ${day.name}`} at ${clock(day.open[0])}` };
  }
  return { open: false, text: 'Closed' };
};
