/* The next five working days with their free slots, and the jobs that came along from another page. */
interface Job { id: string; name: string; minutes: number; price: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const box = one('[data-slots]');
const times: string[] = JSON.parse(box.dataset.times!);
const jobs: Job[] = JSON.parse(box.dataset.jobs!);
const ids = new URLSearchParams(location.search).get('jobs')?.split('.') ?? [];
const chosen = jobs.filter((job) => ids.includes(job.id));
if (chosen.length) {
  one('[data-chosen]').textContent = `On your sheet: ${chosen.map((job) => job.name.toLowerCase()).join(', ')}. About €${chosen.reduce((sum, job) => sum + job.price, 0)}.`;
  one<HTMLTextAreaElement>('#note').value = `${chosen.map((job) => job.name).join(', ')}.`;
}

const day = new Date();
day.setHours(12, 0, 0, 0);
const days: Date[] = [];
while (days.length < 5) {
  day.setDate(day.getDate() + 1);
  if (day.getDay() % 6) days.push(new Date(day));
}
/* Made-up bookings: the same day always has the same slots taken. */
const taken = (date: Date, slot: number) => (date.getDate() * 7 + slot * 5 + date.getMonth()) % 3 === 0;
box.replaceChildren(...days.map((date) => {
  const column = document.createElement('fieldset');
  const head = document.createElement('legend');
  const name = date.toLocaleDateString('en-GB', { weekday: 'long' });
  const long = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  head.innerHTML = `<b>${name}</b> ${long}`;
  column.append(head, ...times.map((time, slot) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const text = document.createElement('span');
    input.type = 'radio';
    input.name = 'slot';
    input.value = `${name}, ${long}, ${time}`;
    input.disabled = taken(date, slot);
    text.textContent = input.disabled ? `${time} taken` : time;
    label.append(input, text);
    return label;
  }));
  return column;
}));
const field = one<HTMLInputElement>('#slot');
/* The field only takes what was chosen above. It is not read-only, because browsers do not check those. */
field.addEventListener('beforeinput', (event) => event.preventDefault());
box.addEventListener('change', (event) => {
  field.value = (event.target as HTMLInputElement).value;
  field.setAttribute('aria-invalid', 'false');
  one('#slot-error').textContent = '';
});
