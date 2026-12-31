/* Reads the load from the address and shows it beside the form. Days in the past cannot be chosen. */
import { plan, time, type Truck } from './cost';
import { read, things, write } from './things';

export const book = () => {
  const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
  const asked = new URLSearchParams(location.search);
  const load = read(asked.get('load') ?? '');
  const now = new Date();
  one<HTMLInputElement>('#date').min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  if (Object.keys(load).length) {
    const trucks: Truck[] = JSON.parse(one('[data-vans]').dataset.vans!);
    const limit = (value: string | null, most: number) => Math.min(most, Math.max(0, Number(value) || 0));
    const { truck, trips, hours, price, cubic } = plan(load, trucks, limit(asked.get('floor'), 5), limit(asked.get('km'), 120));
    one('[data-sum]').textContent = `${truck.name}${trips > 1 ? `, ${trips} times` : ''}: ${cubic.toFixed(1)} m³, ${time(hours)}, about €${price}.`;
    one('[data-list]').replaceChildren(...things.filter((thing) => load[thing.id]).map((thing) => {
      const row = document.createElement('li');
      const count = document.createElement('b');
      count.textContent = String(load[thing.id]);
      row.append(count, ` ${thing.name.toLowerCase()}`);
      return row;
    }));
    const back = one<HTMLAnchorElement>('[data-back]');
    back.textContent = 'Change the list';
    back.href = `./index.html?load=${write(load)}`;
  }
};
