/* Changes the set, the light and the seat. The curtain closes for the change unless motion is reduced. */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const stage = one<SVGElement>('[data-stage]');
const seat = one<HTMLInputElement>('#seat');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const plays: { id: string; light: string }[] = JSON.parse(one('[data-plays]').dataset.plays!);
const value = (name: string) => one<HTMLInputElement>(`input[name="${name}"]:checked`).value;
let changing = 0;

const swap = (id: string) => {
  for (const set of all('[data-set]')) set.toggleAttribute('data-on', set.dataset.set === id);
  for (const text of all('[data-for]')) text.hidden = text.dataset.for !== id;
};
const light = () => stage.setAttribute('data-light', value('light'));
const sit = () => {
  const [x, up] = [Number(seat.value), value('row') === 'circle'];
  stage.style.setProperty('--seat', String(x / 10));
  stage.style.setProperty('--up', up ? '1' : '0');
  const side = Math.abs(x) < 2 ? 'in the middle' : `${Math.abs(x)} seats to the ${x < 0 ? 'left' : 'right'}`;
  seat.setAttribute('aria-valuetext', side);
  one('[data-seat]').textContent = side;
};
const change = (id: string) => {
  const play = plays.find((each) => each.id === id)!;
  one<HTMLInputElement>(`input[name="light"][value="${play.light}"]`).checked = true;
  clearTimeout(changing);
  if (calm.matches) return swap(id), light();
  stage.setAttribute('data-closed', '');
  changing = window.setTimeout(() => (swap(id), light(), stage.removeAttribute('data-closed')), 700);
};
for (const radio of all<HTMLInputElement>('input[name="play"]')) radio.addEventListener('change', () => change(radio.value));
for (const radio of all<HTMLInputElement>('input[name="light"]')) radio.addEventListener('change', light);
for (const radio of all<HTMLInputElement>('input[name="row"]')) radio.addEventListener('change', sit);
seat.addEventListener('input', sit);

const asked = new URLSearchParams(location.search).get('play');
const start = plays.find((play) => play.id === asked)?.id ?? value('play');
one<HTMLInputElement>(`input[name="play"][value="${start}"]`).checked = true;
swap(start);
light();
sit();
