/* The car park: who fits, what it costs, and which car pulls out. Below it: a car of your own, and the places. */
import { car } from './cars';
import { site } from '../site.config';

type Car = (typeof site.cars)[number];
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const euro = (value: number, cents = true) => `€${value.toLocaleString('en-GB', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })}`;
const field = (id: string) => one<HTMLInputElement>(`#${id}`);
const picks = all<HTMLInputElement>('[name="car"]');
const note = one<HTMLTextAreaElement>('#note');
/* The slider for the time goes from one hour to seven days in useful steps. */
const times = [1, 2, 3, 4, 6, 8, 12, 24, 48, 72, 96, 120, 144, 168];
const said = (hours: number) => (hours < 24 ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : `${hours / 24} ${hours === 24 ? 'day' : 'days'}`);
let own = false;
let wrote = '';

const trip = () => ({
  people: Number(field('people').value),
  hours: times[Number(field('hours').value)]!,
  km: Number(field('km').value),
  things: site.things.filter((thing) => one<HTMLInputElement>(`[name="thing"][value="${thing.id}"]`).checked),
});
const price = (item: Car, hours: number, km: number) => Math.min(item.hour * hours, item.day * Math.ceil(hours / 24)) + item.km * km;
const lacks = (item: Car) => {
  const { people, things, km, hours } = trip();
  if (people > item.seats) return people - item.seats === 1 ? '1 seat short' : `${people - item.seats} seats short`;
  const free = item.boot + (item.seats - people) * item.fold;
  const long = things.find((thing) => thing.long > item.long);
  if (long) return 'too short';
  if (things.reduce((sum, thing) => sum + thing.litres, 0) > free) return 'too small';
  if (item.id === 'bean' && km > 12 * Math.max(1, hours / 4)) return 'too far to pedal';
  return '';
};
const park = () => {
  const { people, hours, km, things } = trip();
  const fitting = site.cars.filter((item) => !lacks(item)).sort((a, b) => price(a, hours, km) - price(b, hours, km));
  const now = site.cars[picks.findIndex((pick) => pick.checked)];
  if (!own || !now || lacks(now)) {
    own = false;
    picks.forEach((pick, index) => (pick.checked = site.cars[index] === fitting[0]));
  }
  const chosen = site.cars[picks.findIndex((pick) => pick.checked)];
  picks.forEach((pick, index) => {
    const item = site.cars[index]!;
    const why = lacks(item);
    pick.disabled = Boolean(why);
    const bay = pick.closest<HTMLElement>('label')!;
    bay.toggleAttribute('data-off', Boolean(why));
    bay.querySelector('[data-cost]')!.textContent = why || euro(price(item, hours, km));
  });
  one('[data-people]').textContent = String(people);
  one('[data-hours]').textContent = said(hours);
  field('hours').setAttribute('aria-valuetext', said(hours));
  one('[data-km]').textContent = `${km} km`;
  one('[data-best]').textContent = chosen ? chosen.name : 'Nothing fits';
  one('[data-line]').textContent = chosen
    ? `${euro(price(chosen, hours, km))} for ${said(hours)} and ${km} km. ${chosen === fitting[0] ? 'The cheapest that fits.' : `${fitting[0]!.name} would do it for ${euro(price(fitting[0]!, hours, km))}.`}`
    : 'Leave somebody at home, go twice, or take two cars.';
  one('[data-book]').hidden = !chosen;
  if (!note.value || note.value === wrote) {
    wrote = chosen ? `${chosen.name} for ${said(hours)}, about ${km} km, ${people} ${people === 1 ? 'person' : 'people'}${things.length ? `, with: ${things.map((thing) => thing.name.toLowerCase()).join(', ')}` : ''}.` : '';
    note.value = wrote;
  }
};
all('[data-step]').forEach((button) => button.addEventListener('click', () => {
  field('people').value = String(Math.min(9, Math.max(1, Number(field('people').value) + Number(button.dataset.step))));
  park();
}));
['people', 'hours', 'km'].forEach((id) => field(id).addEventListener('input', park));
all('[name="thing"]').forEach((thing) => thing.addEventListener('input', park));
picks.forEach((pick) => pick.addEventListener('input', () => { own = true; park(); }));

/* A car of your own: money for a year, and the day of a car on a parking disc. */
const point = (part: number, r: number) => `${(Math.sin(part * Math.PI * 2) * r).toFixed(1)} ${(-Math.cos(part * Math.PI * 2) * r).toFixed(1)}`;
const compare = () => {
  const [cost, days, far, drive] = ['cost', 'days', 'far', 'drive'].map((id) => Number(field(id).value)) as [number, number, number, number];
  const radish = site.cars.find((item) => item.id === 'radish')!;
  const mine = cost * 12;
  const ours = days * 12 * price(radish, 4, far);
  one('[data-cost-out]').textContent = euro(cost, false);
  one('[data-days-out]').textContent = String(days);
  one('[data-far-out]').textContent = `${far} km`;
  one('[data-drive-out]').textContent = `${drive} min`;
  one('[data-mine]').textContent = euro(mine, false);
  one('[data-ours]').textContent = euro(ours, false);
  const most = Math.max(mine, ours, 1);
  one('[data-lane="mine"]').style.setProperty('--long', String(mine / most));
  one('[data-lane="ours"]').style.setProperty('--long', String(ours / most));
  one('[data-verdict]').textContent = ours < mine * 0.95 ? `Sharing leaves you ${euro(mine - ours, false)} a year.` : ours > mine * 1.05 ? `Keep your own car. It costs you ${euro(ours - mine, false)} less a year.` : 'It makes no difference. Decide by who scrapes the ice.';
  const part = drive / 1440;
  one('[data-disc]').innerHTML = `<path class="disc__drive" d="M0 0L${point(0, 92)}A92 92 0 ${part > 0.5 ? 1 : 0} 1 ${point(part, 92)}z"/>${Array.from({ length: 24 }, (_, index) => `<path class="disc__tick" d="M${point(index / 24, 92)}L${point(index / 24, index % 6 ? 84 : 76)}"/>`).join('')}`;
  one('[data-stands]').textContent = `Your car would stand still for ${Math.floor((1440 - drive) / 60)} hours and ${(1440 - drive) % 60} minutes a day.`;
};
['cost', 'days', 'far', 'drive'].forEach((id) => field(id).addEventListener('input', compare));

const place = () => {
  const chosen = site.places.find((item) => item.id === one<HTMLInputElement>('[name="place"]:checked').value)!;
  all('[data-sign]').forEach((sign) => sign.toggleAttribute('data-on', sign.dataset.sign === chosen.id));
  one('[data-place]').textContent = chosen.text;
  one('[data-there]').innerHTML = chosen.cars.map((id) => `<li><svg viewBox="-120 -285 240 570" aria-hidden="true">${car(id)}</svg>${site.cars.find((item) => item.id === id)!.name}</li>`).join('');
};
all('[name="place"]').forEach((item) => item.addEventListener('input', place));
park();
compare();
place();
