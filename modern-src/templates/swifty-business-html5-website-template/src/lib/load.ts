/* The first page: every plus and minus loads the van again. */
import { plan, time, type Truck } from './cost';
import { boxes, van } from './draw';
import { homes, read, write, type Load } from './things';

export const load = () => {
  const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
  const trucks: Truck[] = JSON.parse(one('[data-vans]').dataset.vans!);
  const rows = [...document.querySelectorAll<HTMLElement>('[data-thing]')];
  const presets = [...document.querySelectorAll<HTMLButtonElement>('[data-home]')];
  const svg = one<SVGSVGElement>('[data-van]');
  let load: Load = { ...homes[1]!.load };
  let seen = new Set<string>();
  let shown = '';
  const asked = read(new URLSearchParams(location.search).get('load') ?? '');
  if (Object.keys(asked).length) load = asked;

  const show = () => {
    const floors = Number(one<HTMLSelectElement>('#floor').value);
    const km = Number(one<HTMLInputElement>('#km').value);
    const { truck, placed, trips, full, hours, price, cubic } = plan(load, trucks, floors, km);
    if (shown !== truck.id) {
      const { back, front, view } = van(truck, 'Swifty');
      one('[data-back]').innerHTML = back;
      one('[data-front]').innerHTML = front;
      svg.setAttribute('viewBox', view);
      shown = truck.id;
    }
    one('[data-load]').innerHTML = boxes(placed, seen);
    seen = new Set(placed.map((each) => each.key));
    for (const row of rows) {
      const count = load[row.dataset.thing!] ?? 0;
      row.querySelector('output')!.textContent = String(count);
      row.querySelector<HTMLButtonElement>('[data-less]')!.disabled = !count;
      row.toggleAttribute('data-on', count > 0);
    }
    presets.forEach((button, index) => button.setAttribute('aria-pressed', String(write(homes[index]!.load) === write(load))));
    one('[data-km]').textContent = `${km} km`;
    const some = cubic > 0;
    one('[data-name]').textContent = !some ? 'An empty van' : trips > 1 ? `${truck.name}, ${trips} times` : truck.name;
    one('[data-full]').textContent = some ? `${cubic.toFixed(1)} m³, ${trips > 1 ? 'more than one van holds' : `${full} % full`}` : 'Put something in it.';
    one('[data-price]').textContent = some ? `about €${price}` : '€0';
    one('[data-time]').textContent = some ? `${time(hours)} with ${truck.crew} people` : 'nothing to carry';
    one<HTMLAnchorElement>('[data-book]').href = `./book.html${some ? `?load=${write(load)}&floor=${floors}&km=${km}` : ''}`;
  };
  const add = (id: string, by: number) => {
    load = { ...load, [id]: Math.min(99, Math.max(0, (load[id] ?? 0) + by)) };
    show();
  };
  for (const row of rows) {
    const step = row.dataset.thing === 'box' ? 5 : 1;
    row.querySelector('[data-less]')!.addEventListener('click', () => {
      const was = load[row.dataset.thing!] ?? 0;
      add(row.dataset.thing!, -(was % step || step));
      if (!load[row.dataset.thing!]) row.querySelector<HTMLButtonElement>('[data-more]')!.focus();
    });
    row.querySelector('[data-more]')!.addEventListener('click', () => add(row.dataset.thing!, step - ((load[row.dataset.thing!] ?? 0) % step)));
  }
  presets.forEach((button, index) => button.addEventListener('click', () => { load = { ...homes[index]!.load }; show(); }));
  one('[data-none]').addEventListener('click', () => { load = {}; show(); });
  one('#floor').addEventListener('change', show);
  one('#km').addEventListener('input', show);
  show();
};
