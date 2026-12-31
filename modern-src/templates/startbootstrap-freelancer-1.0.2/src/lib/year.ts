/* Days, months and gaps. Dates are plain texts like 2027-03-01, so no time zone can move them. */
export interface Span { from: string; to: string }
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const text = (date: Date) => date.toISOString().slice(0, 10);
export const next = (day: string, by = 1) => {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + by);
  return text(date);
};
export const weekday = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay();
export const working = (day: string) => weekday(day) % 6 !== 0;
export const daysIn = (year: number, month: number) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const say = (day: string, long = true) => `${long ? `${names[weekday(day)]} ` : ''}${Number(day.slice(8))} ${months[Number(day.slice(5, 7)) - 1]}`;

/** Cuts a span where the month ends. */
export const pieces = ({ from, to }: Span) => {
  const list: { month: number; first: number; last: number }[] = [];
  for (let day = from; day <= to; day = next(day)) {
    const [month, date] = [Number(day.slice(5, 7)), Number(day.slice(8))];
    const last = list.at(-1);
    if (last?.month === month) last.last = date;
    else list.push({ month, first: date, last: date });
  }
  return list;
};

/** The first run of working days without a booking. Weekends may lie inside it; Lou does not work on them. */
export const gap = (booked: Span[], days: number, start: string, end: string): Span | undefined => {
  let [from, count] = ['', 0];
  for (let day = start; day <= end; day = next(day)) {
    if (booked.some((span) => day >= span.from && day <= span.to)) {
      count = 0;
      continue;
    }
    if (!working(day)) continue;
    if (!count) from = day;
    count += 1;
    if (count === days) return { from, to: day };
  }
  return undefined;
};
