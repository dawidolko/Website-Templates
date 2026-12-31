/* The key: every answer sends some of the animals back into the dark. Answers that lead nowhere are switched off. */
import { site } from '../site.config';

const form = document.querySelector<HTMLFormElement>('[data-key-form]')!;
const cages = [...document.querySelectorAll<HTMLElement>('[data-cage]')];
const night = document.querySelector<HTMLElement>('[data-night]')!;
const answer = document.querySelector<HTMLElement>('[data-answer]')!;
const lead = document.querySelector<HTMLElement>('p[data-lead]')!;
const numbers = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

const fits = (cage: HTMLElement, given: Record<string, string>) => Object.entries(given).every(([question, value]) => !value || cage.dataset[question] === value);

const ask = () => {
  const given = Object.fromEntries(site.questions.map(({ id }) => [id, (form.elements.namedItem(id) as RadioNodeList).value]));
  const left = cages.filter((cage) => fits(cage, given));
  for (const cage of cages) cage.toggleAttribute('data-gone', !left.includes(cage));
  night.toggleAttribute('data-named', left.length <= 3);
  night.toggleAttribute('data-found', left.length === 1);
  for (const { id, answers } of site.questions) for (const [value] of answers) {
    const radio = form.querySelector<HTMLInputElement>(`[name="${id}"][value="${value}"]`)!;
    radio.disabled = !radio.checked && !cages.some((cage) => fits(cage, { ...given, [id]: value }));
  }
  if (left.length === 1) {
    const [cage] = left;
    answer.textContent = `It is the ${cage.dataset.name}`;
    lead.textContent = cage.dataset.lead!;
  } else {
    answer.textContent = `${numbers[left.length]} pairs of eyes${left.length === cages.length ? '' : ' left'}`;
    lead.textContent = left.length <= 3 ? `${left.map((cage) => cage.dataset.name).join(' or ')}. One more answer will do.` : 'Answer what you know and leave out the rest.';
  }
};

form.addEventListener('change', ask);
form.addEventListener('reset', () => setTimeout(ask));
form.addEventListener('submit', (event) => event.preventDefault());

const light = document.querySelector<HTMLButtonElement>('[data-light]')!;
light.addEventListener('click', () => {
  const on = night.toggleAttribute('data-bright');
  light.setAttribute('aria-pressed', String(on));
  light.textContent = on ? 'Turn it off, quickly' : 'White light';
  if (on) {
    answer.textContent = 'Now they have closed their eyes';
    lead.textContent = 'White light is the one thing we ask you not to use in here.';
  } else ask();
});

/* The table below can be put in another order. */
const table = document.querySelector<HTMLTableElement>('[data-sort-table]')!;
const rows = [...table.tBodies[0].rows];
for (const button of table.querySelectorAll<HTMLButtonElement>('[data-sort]')) button.addEventListener('click', () => {
  const head = button.closest('th')!;
  const down = head.getAttribute('aria-sort') === 'ascending';
  table.querySelectorAll('th[aria-sort]').forEach((other) => other.setAttribute('aria-sort', 'none'));
  head.setAttribute('aria-sort', down ? 'descending' : 'ascending');
  const value = (row: HTMLElement) => row.dataset[button.dataset.sort!]!;
  rows.sort((a, b) => (button.dataset.sort === 'name' ? value(a).localeCompare(value(b)) : Number(value(a)) - Number(value(b))) * (down ? -1 : 1));
  table.tBodies[0].append(...rows);
});
ask();
