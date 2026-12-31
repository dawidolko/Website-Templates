/*
 * The two sliders choose a room, the bell board writes a name, and both end in the letter to the desk.
 * People and suitcases in front of the house are drawn from the same numbers.
 */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
interface Room { id: string; name: string; visits: number; luggage: number; price: number }
const { rooms, taken, endings }: { rooms: Room[]; taken: string[]; endings: { end: string; year: number }[] } = JSON.parse(one('[data-rooms]').dataset.rooms!);
const visits = one<HTMLInputElement>('#visits');
const luggage = one<HTMLInputElement>('#luggage');

/* Both sliders grow by factors, because sites do. */
const nice = (value: number) => {
  const step = 10 ** Math.floor(Math.log10(value));
  return Math.round((value / step) * 2) / 2 * step;
};
const people = () => nice(10 ** (1 + (Number(visits.value) / 100) * 4.5));
const size = () => nice(10 ** ((Number(luggage.value) / 100) * 2.6) * 0.5);
const say = (value: number) => value.toLocaleString('en-GB', { maximumFractionDigits: 1 });
const place = (value: number, low: number, range: number) => String(Math.round(((Math.log10(value) - low) / range) * 100));

const coats = ['#b3163c', '#2c6fb8', '#2f8f5a', '#d8a114', '#7a4b9a', '#d8583f'];
const skins = ['#f2c9a4', '#b97a4f', '#7d4c2f', '#e6ad83'];
const crowd = () => {
  const count = Math.max(1, Math.round((Number(visits.value) / 100) * 38));
  const bags = Math.max(1, Math.round((Number(luggage.value) / 100) * 9));
  const person = (index: number) => {
    const x = 790 - ((index * 53) % 760) + (index % 3) * 9;
    const y = 838 - (index % 3) * 13;
    const tall = 50 + ((index * 7) % 5) * 4;
    return { y, text: `<g transform="translate(${x} ${y})"><path d="M-6 0v-16h12V0z" fill="#10162f"/><path d="M-11-14q-1-${tall - 26} 11-${tall - 24}t11 ${tall - 24}z" fill="${coats[index % coats.length]}"/><circle cy="${-tall + 6}" r="8.500" fill="${skins[index % skins.length]}"/></g>` };
  };
  const bag = (index: number) => ({ y: 842, text: `<g transform="translate(${878 - index * 31} 842)"><path d="M-12 0v-24h24V0z" fill="${coats[(index + 3) % coats.length]}" stroke="#10162f" stroke-width="2.500"/><path d="M-5-24v-7H5v7" fill="none" stroke="#10162f" stroke-width="3"/></g>` });
  one('[data-people]').innerHTML = [...Array.from({ length: count }, (_, index) => person(index)), ...Array.from({ length: bags }, (_, index) => bag(index))].sort((a, b) => a.y - b.y).map((entry) => entry.text).join('');
};

const show = () => {
  const [wanted, bags] = [people(), size()];
  const room = rooms.find((each) => (!each.visits || each.visits >= wanted) && (!each.luggage || each.luggage >= bags))!;
  one('[data-visits]').textContent = say(wanted);
  one('[data-luggage]').textContent = bags < 1 ? `${say(bags * 1000)} MB` : `${say(bags)} GB`;
  visits.setAttribute('aria-valuetext', `${say(wanted)} visits a day`);
  luggage.setAttribute('aria-valuetext', bags < 1 ? `${say(bags * 1000)} megabytes` : `${say(bags)} gigabytes`);
  one('[data-name]').textContent = room.name;
  one('[data-price]').textContent = `€${room.price} a month`;
  all('.room').forEach((each) => each.classList.toggle('room--on', room.id === 'whole' || each.dataset.kind === room.id));
  all('[data-row]').forEach((row) => row.toggleAttribute('data-on', row.dataset.row === room.id));
  const pick = one<HTMLSelectElement>('#room');
  pick.value = room.name;
  crowd();
};
const choose = (id: string) => {
  const index = rooms.findIndex((room) => room.id === id);
  const room = rooms[index]!;
  const before = rooms[index - 1];
  visits.value = place(room.visits ? room.visits * 0.8 : before!.visits * 1.6, 1, 4.5);
  luggage.value = place((room.luggage ? room.luggage * 0.7 : before!.luggage * 1.2) / 0.5, 0, 2.6);
  show();
};
visits.addEventListener('input', show);
luggage.addEventListener('input', show);
all('.room').forEach((room) => room.addEventListener('click', () => choose(room.dataset.kind!)));
all<HTMLButtonElement>('[data-look-at]').forEach((button) => button.addEventListener('click', () => {
  choose(button.dataset.lookAt!);
  one('.house').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}));
one<HTMLSelectElement>('#room').addEventListener('change', (event) => choose(rooms.find((room) => room.name === (event.target as HTMLSelectElement).value)!.id));

/* The bell board. A real site would ask the registry here. */
const bell = one<HTMLInputElement>('#plate');
const ring = () => {
  const name = bell.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  one('[data-plate]').textContent = name || 'your-name';
  one('[data-ends]').replaceChildren(...endings.map(({ end, year }, index) => {
    const row = document.createElement('li');
    const full = taken.includes(name) && index < 2;
    row.dataset.full = String(full);
    const [address, state] = [document.createElement('strong'), document.createElement('span')];
    address.textContent = `${name || 'your-name'}${end}`;
    state.textContent = full ? 'somebody lives there' : `free, €${year} a year`;
    row.append(address, state);
    return row;
  }));
  one('[data-hint]').textContent = bell.value && name !== bell.value ? `Written as ${name || 'nothing yet'}: only letters, numbers and dashes fit on the plate.` : '';
};
bell.addEventListener('input', ring);
one('[data-bell]').addEventListener('submit', (event) => { event.preventDefault(); ring(); });

show();
ring();
