/* The school clock: minutes of the day, the school day nearest to today, and which week of the menu it is. */
export const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
export const now = () => {
  const date = new Date();
  return { day: date.getDay() - 1, minute: date.getHours() * 60 + date.getMinutes() };
};
/* From two in the afternoon the next school day counts. Saturday and Sunday lead to Monday. */
export const nextDay = () => {
  const { day, minute } = now();
  const next = minute >= 14 * 60 ? day + 1 : day;
  return next < 0 || next > 4 ? 0 : next;
};
export const menuWeek = () => {
  const date = new Date();
  const monday = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7)) / 864e5;
  return Math.floor((monday + 3) / 7) % 2;
};
