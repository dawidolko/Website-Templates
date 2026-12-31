/* Finds the smallest plan for the three sliders and keeps the table, the prices and the order form in step. */
interface Plan { id: string; name: string; threads: number; price: number; sites: number; space: number; mail: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const plans: Plan[] = JSON.parse(one('[data-plans]').dataset.plans!);
const keys = ['sites', 'space', 'mail'] as const;
const words = { sites: 'websites', space: 'space', mail: 'mailboxes' };
const slider = (key: string) => one<HTMLInputElement>(`#${key}`);
const top = plans.at(-1)!;
/* The sliders grow by factors, so that small numbers have room as well. */
const read = (key: (typeof keys)[number]) => {
  const value = top[key] ** (Number(slider(key).value) / 100);
  const step = value < 20 ? 1 : value < 200 ? 5 : 50;
  return Math.max(1, Math.round(value / step) * step);
};
/* Rounded down, so that the slider never asks for more than the plan has. */
const write = (key: (typeof keys)[number], value: number) => (slider(key).value = String(Math.floor((Math.log(value) / Math.log(top[key])) * 100)));
const cost = (price: number) => (one<HTMLInputElement>('input[name="pay"]:checked').value === 'year' ? `€${price * 10} a year` : `€${price} a month`);
const order = one<HTMLSelectElement>('#plan');

const show = () => {
  const need = Object.fromEntries(keys.map((key) => [key, read(key)])) as Record<(typeof keys)[number], number>;
  for (const key of keys) {
    const text = `${need[key].toLocaleString('en-GB')}${key === 'space' ? ' GB' : ''}`;
    one(`[data-out="${key}"]`).textContent = text;
    slider(key).setAttribute('aria-valuetext', text);
  }
  const at = plans.findIndex((plan) => keys.every((key) => plan[key] >= need[key]));
  const plan = plans[at]!;
  const smaller = plans[at - 1];
  const tight = smaller ? keys.filter((key) => smaller[key] < need[key]) : [];
  one('[data-name]').textContent = plan.name;
  one('[data-price]').textContent = cost(plan.price);
  one('[data-why]').textContent = tight.length ? `${smaller!.name} would be too small for your ${new Intl.ListFormat('en-GB').format(tight.map((key) => words[key]))}.` : 'The smallest one is enough. Keep the difference.';
  one('[data-strands]').querySelectorAll('i').forEach((line, index) => (line.style.background = index < plan.threads ? `var(--t${index + 1})` : ''));
  document.querySelectorAll<HTMLElement>('[data-col]').forEach((cell) => cell.toggleAttribute('data-on', cell.dataset.col === plan.id));
  document.querySelectorAll<HTMLElement>('[data-cost]').forEach((cell) => (cell.textContent = cost(Number(cell.dataset.cost))));
  order.value = plan.name;
};
const take = (plan: Plan) => {
  for (const key of keys) write(key, plan[key]);
  show();
};
for (const key of keys) slider(key).addEventListener('input', show);
document.querySelectorAll('input[name="pay"]').forEach((input) => input.addEventListener('change', show));
order.addEventListener('change', () => take(plans.find((plan) => plan.name === order.value)!));
const asked = plans.find((plan) => plan.id === new URLSearchParams(location.search).get('plan'));
if (asked) take(asked);
else show();
