/* The line between before and after, and the sum for a wall of your own. */
import { site } from '../site.config';

const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];

const line = one<HTMLInputElement>('#line');
const pair = one('[data-pair]');
const cut = () => pair.style.setProperty('--cut', `${line.value}%`);
const room = () => {
  const chosen = one<HTMLInputElement>('[name="room"]:checked').value;
  all('[data-room]').forEach((item) => (item.hidden = item.dataset.room !== chosen));
};
line.addEventListener('input', cut);
all('[name="room"]').forEach((item) => item.addEventListener('input', room));
const drag = (event: PointerEvent) => {
  const box = pair.getBoundingClientRect();
  line.value = String(Math.round(((event.clientX - box.left) / box.width) * 100));
  cut();
};
pair.addEventListener('pointerdown', (event) => { pair.setPointerCapture(event.pointerId); drag(event); });
pair.addEventListener('pointermove', (event) => { if (pair.hasPointerCapture(event.pointerId)) drag(event); });

const { rate, base, layer, paper, sample, retouch } = site.work;
const [metres, coats] = [one<HTMLInputElement>('#metres'), one<HTMLInputElement>('#coats')];
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
const sum = () => {
  const [area, count] = [Number(metres.value), Number(coats.value)];
  const kind = one<HTMLInputElement>('[name="kind"]:checked').value;
  const papered = one<HTMLInputElement>('#papered').checked;
  const slow = (base + layer * count) * (papered ? paper : 1);
  const hours = kind === 'find' ? sample + count * 0.6 : kind === 'strip' ? sample + slow * Math.max(1, area * 0.12) : slow * area + retouch * area;
  const days = Math.max(1, Math.ceil(hours / 7));
  const price = Math.round((hours * rate) / 10) * 10;
  const long = Math.max(1.4, area / 2.7);
  one('[data-metres]').textContent = `${area} m²`;
  one('[data-coats]').textContent = String(count);
  one('[data-days]').textContent = days === 1 ? 'One day' : days < 11 ? `${days} days` : `${Math.ceil(days / 5)} weeks`;
  one('[data-price]').textContent = `about €${price.toLocaleString('en-GB')}`;
  one('[data-why]').textContent = kind === 'find' ? 'One staircase of samples, a report with colours and years, and a talk about what to do.' : kind === 'strip' ? 'A strip from floor to ceiling stays open for you to look at. The rest gets a fresh coat.' : `${count} coats come off, holes are filled, and what is missing is painted in again.`;
  /* The wall in its real proportions, one stripe for every week of work. */
  const weeks = Math.max(1, Math.ceil(days / 5));
  const width = long * 100;
  const share = kind === 'whole' ? 1 : kind === 'strip' ? Math.max(0.12, 0.5 / long) : 0;
  const shown = Math.max(width + 120, 520);
  one('[data-scale]').innerHTML = `<svg viewBox="-90 -290 ${shown} 300" preserveAspectRatio="xMinYMax meet" role="img" aria-label="Your wall, ${long.toFixed(1)} metres long and 2.7 metres high, beside a person"><path class="scale__wall" d="M0-270h${width}V0H0z"/>${share ? `<path class="scale__open" d="M0-270h${width * share}V0H0z"/>` : '<path class="scale__open" d="M40-150h22v22H40zM66-138h22v22H66zM92-126h22v22H92z"/>'}${share === 1 && weeks > 1 ? Array.from({ length: weeks - 1 }, (_, index) => `<path class="scale__week" d="M${(width / weeks) * (index + 1)}-270V0"/>`).join('') : ''}<g class="scale__who"><circle cx="-50" cy="-155" r="13"/><path d="M-68-136h36l4 62h-10l-2 74h-20l-2-74h-10z"/></g><path class="scale__floor" d="M-90 0h${shown + 90}"/></svg>`;
  if (!note.value || note.value === wrote) {
    wrote = `${{ find: 'Find out what is there', strip: 'Open a strip', whole: 'Uncover the whole wall' }[kind]}: ${area} m², about ${count} coats${papered ? ', with wallpaper' : ''}.`;
    note.value = wrote;
  }
};
[metres, coats, ...all('[name="kind"]'), one('#papered')].forEach((field) => field.addEventListener('input', sum));
cut();
room();
sum();
