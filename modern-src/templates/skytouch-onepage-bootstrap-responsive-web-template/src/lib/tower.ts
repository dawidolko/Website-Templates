/* The way down, the sums for a building and the wind. */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];

const tower = one('[data-tower]');
const man = one('.rope__man');
const panes = all('[data-pane]');
const metres = one('[data-metres]');
let waiting = false;
const climb = () => {
  waiting = false;
  /* The squeegee is a little above the middle of the climber. */
  const box = man.getBoundingClientRect();
  const line = box.top + box.height * 0.3;
  for (const pane of panes) {
    const { top, height } = pane.getBoundingClientRect();
    pane.style.setProperty('--clean', `${(Math.min(1, Math.max(0, (line - top) / height)) * 100).toFixed(1)}%`);
  }
  const whole = tower.getBoundingClientRect();
  const part = Math.min(1, Math.max(0, (box.bottom - whole.top - box.height) / (whole.height - box.height)));
  metres.textContent = `${Math.round(Number(tower.dataset.height) * (1 - part))} m`;
};
const later = () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(climb);
};
addEventListener('scroll', later, { passive: true });
addEventListener('resize', later);
climb();

const sums: { glass: number; wall: number; day: number; trip: number } = JSON.parse(one('[data-sums]').dataset.sums!);
const [floors, wide] = [one<HTMLInputElement>('#floors'), one<HTMLInputElement>('#wide')];
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
const count = () => {
  const [high, round] = [Number(floors.value) * 3.6, Number(wide.value)];
  const kind = one<HTMLInputElement>('[name="kind"]:checked').value as 'glass' | 'wall';
  const work = (high * round) / sums[kind];
  const people = Math.min(6, Math.max(2, Math.round(Math.sqrt(work))));
  const days = Math.max(1, Math.ceil(work / people));
  const price = Math.round((days * (people + 1) * sums.day + sums.trip) / 50) * 50;
  one('[data-floors]').textContent = floors.value;
  one('[data-wide]').textContent = `${round} m`;
  one('[data-people]').textContent = `${people} + 1 below`;
  one('[data-days]').textContent = String(days);
  one('[data-price]').textContent = `€${price.toLocaleString('en-GB')}`;
  one('[data-say]').textContent = `${people} climbers, ${days} ${days === 1 ? 'day' : 'days'}, about €${price}.`;
  const scale = Math.min(200 / high, 240 / (round / 4 + 8), 5);
  const [w, h] = [(round / 4) * scale, high * scale];
  const x = 150 - w / 2;
  const step = h / Number(floors.value);
  one('[data-drawing]').innerHTML = `<path class="ground" d="M0 212h300v8H0z"/><path class="solid" d="M${x} 212V${212 - h}h${w}V212z"/>${Array.from({ length: Number(floors.value) }, (_, index) => `<path class="${kind === 'glass' ? 'holes' : 'holes holes--small'}" d="M${x + 2} ${(212 - h + index * step + step * 0.25).toFixed(1)}h${(w - 4).toFixed(1)}v${(step * 0.5).toFixed(1)}h${(4 - w).toFixed(1)}z"/>`).join('')}${Array.from({ length: people }, (_, index) => { const at = x + (w * (index + 0.5)) / people; const y = 212 - h * (0.75 - 0.4 * ((index * 0.37) % 1)); return `<path class="line" d="M${at} ${212 - h - 3}V${y}"/><circle class="dot" cx="${at}" cy="${y}" r="${Math.min(5, w / people / 3)}"/>`; }).join('')}`;
  if (!note.value || note.value === wrote) {
    wrote = `${floors.value} floors, ${round} m around, mostly ${kind}.`;
    note.value = wrote;
  }
};
[floors, wide, ...all('[name="kind"]')].forEach((field) => field.addEventListener('input', count));
count();

const limits: { climb: number; shelter: number } = JSON.parse(one('[data-wind]').dataset.wind!);
const gusts = one<HTMLInputElement>('#gusts');
const blow = () => {
  const speed = Number(gusts.value);
  one('[data-gusts]').textContent = `${speed} km/h`;
  one('[data-verdict]').textContent = speed <= limits.climb ? 'We climb. The bucket swings a little.' : speed <= limits.shelter ? 'We work on the side away from the wind, and not above floor 10.' : 'We stay below, coil ropes and drink your coffee.';
  /* From hanging down to straight out. */
  const angle = Math.PI / 2 - Math.min(1, speed / 55) * 1.5;
  const [x, y] = [40 + Math.cos(angle) * 130, 20 + Math.sin(angle) * 130];
  const [a, b] = [Math.sin(angle), -Math.cos(angle)];
  one('[data-sock]').setAttribute('d', `M${40 + a * 4} ${20 + b * 14}L${x + a * 7} ${y + b * 7}L${x - a * 7} ${y - b * 7}L${40 - a * 4} ${20 - b * 14}Z`);
};
gusts.addEventListener('input', blow);
blow();
