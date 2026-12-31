/* Dates of the page: when the shop is back, how far the works are and what is open at this moment. */
type Back = string | { weekday: number; wait: number; hour: number };

const backDate = (rule: Back, now: Date) => {
  if (typeof rule === 'string') return new Date(rule);
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + rule.wait, rule.hour);
  while (date.getDay() !== rule.weekday) date.setDate(date.getDate() + 1);
  return date;
};

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, date.getHours());
const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const state = (hours: [number, number, number][], now: Date): { open: boolean; text: string } => {
  if (!hours.length) return { open: false, text: 'Closed until we are back' };
  if (hours.length === 7 && hours.every(([, from, to]) => from === 0 && to === 24)) return { open: true, text: 'Open all the time' };
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = hours.find(([day, from, to]) => day === now.getDay() && hour >= from && hour < to);
  if (today) return { open: true, text: `Open now, until ${today[2]}:00` };
  for (let step = 0; step < 8; step += 1) {
    const next = hours.find(([day, from]) => day === (now.getDay() + step) % 7 && (step > 0 || from > hour));
    if (next) return { open: false, text: `Opens ${step === 0 ? 'today' : step === 1 ? 'tomorrow' : names[next[0]]} at ${next[1]}:00` };
  }
  return { open: false, text: 'Closed' };
};

const now = new Date();
const back = backDate(JSON.parse(document.querySelector<HTMLElement>('[data-back]')!.dataset.back!), now);
document.querySelector('[data-back-day]')!.textContent = back.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const left = () => {
  const hours = Math.max(0, Math.floor((back.getTime() - Date.now()) / 3600000));
  const [days, rest] = [Math.floor(hours / 24), hours % 24];
  document.querySelector('[data-back-left]')!.textContent = hours ? `${days} ${days === 1 ? 'day' : 'days'} and ${rest} ${rest === 1 ? 'hour' : 'hours'} from now` : 'That is today. Come in.';
};
left();
setInterval(left, 60000);

const steps = [...document.querySelectorAll<HTMLElement>('[data-works] > li')];
const dates = steps.map((step) => addDays(back, -Number(step.dataset.before)));
steps.forEach((step, index) => {
  step.querySelector('[data-date]')!.textContent = dates[index].toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const next = dates[index + 1];
  const state = next && next <= now ? 'Done' : dates[index] <= now ? 'Now' : 'To come';
  step.dataset.step = state;
  step.querySelector('[data-state]')!.textContent = state;
});

for (const item of document.querySelectorAll<HTMLElement>('[data-hours]')) {
  const { open, text } = state(JSON.parse(item.dataset.hours!), now);
  item.dataset.open = String(open);
  item.querySelector('[data-state]')!.textContent = text;
}

export {};
