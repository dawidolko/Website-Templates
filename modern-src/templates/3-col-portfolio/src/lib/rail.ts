/* Three rolls on the rail. A roll goes up, the next one of its column comes down; a kind changes all three. */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const columns = [...document.querySelectorAll<HTMLElement>('[data-column]')];
const kinds = [...document.querySelectorAll<HTMLButtonElement>('[data-kind]')];

const now = (column: HTMLElement) => column.querySelector<HTMLElement>('[data-roll]:not([hidden])')!;
const mark = () => {
  const shown = columns.map((column) => now(column).dataset.roll);
  for (const kind of kinds) kind.setAttribute('aria-pressed', String(shown.every((one) => one === kind.dataset.kind)));
};
const pull = async (column: HTMLElement, kind: string) => {
  const [old, next] = [now(column), column.querySelector<HTMLElement>(`[data-roll="${kind}"]`)!];
  if (old === next) return;
  const strip = (roll: HTMLElement) => roll.querySelector<HTMLElement>('[data-strip]')!;
  const up = [{ transform: 'none' }, { transform: 'translateY(-101%)' }];
  if (!calm.matches) await strip(old).animate(up, { duration: 380, easing: 'ease-in', fill: 'forwards' }).finished;
  old.hidden = true;
  next.hidden = false;
  for (const running of strip(old).getAnimations()) running.cancel();
  if (!calm.matches) strip(next).animate([...up].reverse(), { duration: 700, easing: 'cubic-bezier(.2, .9, .3, 1.06)' });
  mark();
};
const order = kinds.map((kind) => kind.dataset.kind!);
for (const column of columns) {
  column.querySelector('[data-next]')!.addEventListener('click', () => pull(column, order[(order.indexOf(now(column).dataset.roll!) + 1) % order.length]!));
}
for (const kind of kinds) kind.addEventListener('click', () => columns.forEach((column, index) => setTimeout(() => pull(column, kind.dataset.kind!), calm.matches ? 0 : index * 140)));
mark();
