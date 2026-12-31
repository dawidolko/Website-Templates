/* The stones in the grass, the sums for your own wall and the parts of the cut. */
import { build, paint } from './wall';

const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];

const say = one('[data-say]');
const loose = all<SVGGElement>('[data-stone]');
const words = ['Five stones are missing. Put them back.', 'Four to go.', 'Three to go.', 'Two to go.', 'One more.', 'It holds. Nothing is glued, every stone sits on two others.'];
for (const stone of loose) {
  const put = () => {
    if (stone.dataset.in !== undefined) return;
    const last = stone === document.activeElement;
    stone.dataset.in = '';
    stone.removeAttribute('role');
    stone.removeAttribute('tabindex');
    stone.removeAttribute('aria-label');
    const left = loose.filter((other) => other.dataset.in === undefined);
    say.textContent = words[5 - left.length]!;
    if (last && left.length) left[0]!.focus();
  };
  stone.addEventListener('click', put);
  stone.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    put();
  });
}

interface Kind { id: string; name: string; stone: number; work: number }
const sums: { foot: number; top: number; density: number; filled: number; face: number; day: number; tonne: number; kinds: Kind[] } = JSON.parse(one('[data-sums]').dataset.sums!);
const long = one<HTMLInputElement>('#long');
const high = one<HTMLInputElement>('#high');
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
const show = () => {
  const kind = sums.kinds[Number(one<HTMLInputElement>('[name="kind"]:checked').value)]!;
  const [metres, tall] = [Number(long.value), Number(high.value) / 100];
  const tonnes = metres * tall * ((sums.foot + sums.top) / 2) * sums.density * sums.filled * kind.stone;
  const days = Math.max(1, Math.ceil(((metres * tall) / sums.face) * kind.work));
  const price = Math.round((days * sums.day + tonnes * sums.tonne) / 50) * 50;
  const wall = build({ width: 610, height: tall * 100, courses: Math.max(4, Math.round(tall * 6.2)), wide: [24, 50], round: 5, seed: 21, ground: () => 298 });
  one('[data-wall]').innerHTML = `<path class="gap" d="${wall.back}"/>${paint(wall.stones)}${paint(wall.slabs)}`;
  one('[data-long]').textContent = `${metres} m`;
  one('[data-high]').textContent = `${tall.toFixed(2)} m`;
  one('[data-tonnes]').textContent = `${tonnes < 10 ? tonnes.toFixed(1) : Math.round(tonnes)} t`;
  one('[data-time]').textContent = days === 1 ? '1 day' : days < 11 ? `${days} days` : `${Math.ceil(days / 5)} weeks`;
  one('[data-price]').textContent = `€${price.toLocaleString('en-GB')}`;
  one('[data-days]').innerHTML = Array.from({ length: days }, () => '<i></i>').join('');
  one('[data-blocks]').textContent = `One block is a day. In that time we build about ${(metres / days).toFixed(1)} m.`;
  if (!note.value || note.value === wrote) {
    wrote = `${kind.name}, ${metres} m long and ${tall.toFixed(2)} m high.`;
    note.value = wrote;
  }
};
[long, high, ...all('[name="kind"]')].forEach((input) => input.addEventListener('input', show));
show();

const cut = one<SVGSVGElement>('[data-cut]');
const parts = all('[data-show]');
for (const part of parts) {
  part.addEventListener('click', () => {
    cut.dataset.cut = part.dataset.show!;
    for (const other of parts) other.setAttribute('aria-pressed', String(other === part));
  });
}
