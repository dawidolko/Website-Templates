/* The search over the questions, the subjects, and whether somebody sits at the desk right now. */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const words = one<HTMLInputElement>('#words');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-group]')];
const questions = [...document.querySelectorAll<HTMLDetailsElement>('[data-question]')];

const show = () => {
  const wanted = words.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const group = buttons.find((button) => button.getAttribute('aria-pressed') === 'true')!.dataset.group;
  const found = questions.filter((question) => {
    const fits = (!group || question.dataset.question === group) && wanted.every((word) => question.textContent!.toLowerCase().includes(word));
    question.hidden = !fits;
    return fits;
  });
  questions.forEach((question) => (question.open = wanted.length > 0 && found.length <= 2 && found.includes(question)));
  one('[data-none]').hidden = found.length > 0;
  one('[data-count]').textContent = wanted.length || group ? `${found.length} of ${questions.length} answers` : '';
};
words.addEventListener('input', show);
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    show();
  });
}

const desk = one('[data-desk]');
const { from, to } = JSON.parse(desk.dataset.desk!);
const hour = new Date().getHours();
desk.textContent = hour >= from && hour < to ? `Somebody sits at the desk until ${to}:00` : `The desk opens again at ${from}:00`;
