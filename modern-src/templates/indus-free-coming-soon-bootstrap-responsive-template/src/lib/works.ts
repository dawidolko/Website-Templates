/*
 * The moving parts of the page: the pieces that hang today, the slider through the days, the ferry
 * by the clock of the visitor, the loud days and the text on the plate.
 */
interface Data {
  pieces: number;
  opening: string | { weekday: number; wait: number };
  names: Record<string, string>;
  ferry: { first: number; last: number; every: number; takes: number; west: string; east: string; later: number };
}

const one = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;
const bridge = one<HTMLElement>('[data-bridge]');
const { pieces, opening: rule, names, ferry }: Data = JSON.parse(bridge.dataset.bridge!);
const now = new Date();
const midnight = (date: Date, days = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
let opening = typeof rule === 'string' ? new Date(`${rule}T00:00`) : midnight(now, rule.wait);
if (typeof rule !== 'string') while (opening.getDay() !== rule.weekday) opening = midnight(opening, 1);
const write = (date: Date, weekday = true) => date.toLocaleDateString('en-GB', { ...(weekday && { weekday: 'long' }), day: 'numeric', month: 'long' });

const left = Math.max(0, Math.round((opening.getTime() - midnight(now).getTime()) / 86400000));
const today = Math.max(0, pieces - left);
one('[data-left]').textContent = String(left);
one('[data-opening]').textContent = write(opening);

/* The bridge on a chosen day. */
const all = [...bridge.querySelectorAll<SVGGElement>('.piece')];
const slider = one<HTMLInputElement>('#day');
const text = one<HTMLElement>('[data-text]');
const river = one<HTMLElement>('[data-river]');
const lift = one<SVGGElement>('[data-lift]');
const centre = (piece: number) => {
  const box = all[Math.min(piece, pieces) - 1].querySelector('rect')!;
  return Number(box.getAttribute('x')) + Number(box.getAttribute('width')) / 2;
};
const show = (day: number, scroll = true) => {
  all.forEach((piece, index) => piece.classList.toggle('piece--on', index < day));
  const next = Math.min(day + 1, pieces);
  lift.style.display = day < pieces ? '' : 'none';
  lift.style.transform = `translate(${centre(next)}px, 478px)`;
  const date = midnight(opening, day - pieces);
  const name = names[day];
  slider.setAttribute('aria-valuetext', `${write(date)}, ${day} of ${pieces} pieces`);
  text.innerHTML = '';
  const strong = document.createElement('b');
  strong.textContent = write(date);
  const rest = day === pieces ? 'The bridge is open. Come and walk it.' : day === 0 ? 'Two banks, two towers, no way across.' : `Piece ${day} of ${pieces} hangs.${name ? ` On it is written “${name}”.` : ''}`;
  text.append(strong, ` ${rest}`);
  one<HTMLButtonElement>('[data-today]').hidden = day === today;
  if (scroll) river.scrollLeft = (centre(next) / 1600) * river.scrollWidth - river.clientWidth / 2;
};
slider.value = String(today);
slider.addEventListener('input', () => show(Number(slider.value)));
one('[data-today]').addEventListener('click', () => {
  slider.value = String(today);
  slider.focus();
  show(today);
});
show(today);

/* The ferry: minutes of the day at which a boat leaves. */
const boats = (shift: number) => {
  const list: number[] = [];
  for (let at = ferry.first * 60 + shift; at <= ferry.last * 60; at += ferry.every) list.push(at);
  return list;
};
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
const quays = [
  { place: one<HTMLElement>('[data-quay="west"]'), leaves: boats(0) },
  { place: one<HTMLElement>('[data-quay="east"]'), leaves: boats(ferry.later) },
];
const boat = one<SVGGElement>('[data-boat]');
const sail = () => {
  const time = new Date();
  const minute = time.getHours() * 60 + time.getMinutes() + time.getSeconds() / 60;
  let at = 180;
  quays.forEach(({ place, leaves }, index) => {
    const next = leaves.filter((leave) => leave > minute).slice(0, 4);
    const wait = Math.ceil(next[0] - minute);
    place.querySelector('[data-wait]')!.textContent = next.length ? (wait > 90 ? `First boat at ${clock(next[0])}` : `in ${wait} min`) : `Tomorrow at ${clock(leaves[0])}`;
    place.querySelector('[data-next]')!.textContent = next.length ? `Boats at ${next.map(clock).join(', ')}` : 'No more boats today.';
    const gone = leaves.filter((leave) => leave <= minute).pop();
    if (gone === undefined) return;
    const share = Math.min(1, (minute - gone) / ferry.takes);
    const here = index ? 1420 - 1240 * share : 180 + 1240 * share;
    if (index === 0 || gone > (quays[0].leaves.filter((leave) => leave <= minute).pop() ?? -1)) at = here;
  });
  boat.style.transform = `translate(${at}px, 612px)`;
};
sail();
setInterval(sail, 5000);
/* Movement starts only when everything has its place, so nothing flies in from the corner. */
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.setAttribute('data-placed', '')));

for (const item of document.querySelectorAll<HTMLElement>('[data-before]')) item.textContent = write(midnight(opening, -Number(item.dataset.before)));

/* The plate: what is typed is engraved at once. */
const words = one<HTMLInputElement>('#words');
const number = one<HTMLInputElement>('#number');
const engrave = () => {
  one('[data-plate-words]').textContent = words.value.trim() || 'Your words here';
  const piece = Math.round(Number(number.value));
  const right = piece > today && piece <= pieces;
  one('[data-plate-number]').textContent = right ? `Piece ${piece}, ${write(midnight(opening, piece - pieces), false)}` : 'Piece still to choose';
};
number.min = String(Math.min(today + 1, pieces));
number.value = String(Math.min(today + 12, pieces));
one('[data-free]').textContent = left ? `From ${today + 1} to ${pieces}. The others hang already.` : 'All pieces hang already.';
words.addEventListener('input', engrave);
number.addEventListener('input', engrave);
engrave();

export {};
