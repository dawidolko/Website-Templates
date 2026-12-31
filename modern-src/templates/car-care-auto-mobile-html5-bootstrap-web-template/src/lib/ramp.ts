/* The first page: the ramp goes as high as the chosen jobs need, the sheet adds up time and price. */
interface Job { id: string; name: string; up: number; minutes: number; price: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const jobs: Job[] = JSON.parse(one('[data-jobs]').dataset.jobs!);
const boxes = all<HTMLInputElement>('[data-job]');
const height = one<HTMLInputElement>('#height');
const stage = one('[data-stage]');

const lift = () => {
  stage.style.setProperty('--up', height.value);
  stage.toggleAttribute('data-high', Number(height.value) > 150);
  one('[data-height]').textContent = Number(height.value) ? `${height.value} cm` : 'on the floor';
};
const time = (minutes: number) => {
  const [hours, rest] = [Math.floor(minutes / 60), minutes % 60];
  return [hours ? `${hours} h` : '', rest ? `${rest} min` : ''].filter(Boolean).join(' ') || '0 min';
};
const show = () => {
  const chosen = jobs.filter((job) => boxes.find((box) => box.dataset.job === job.id)!.checked);
  for (const part of all('[data-part]')) part.toggleAttribute('data-on', chosen.some((job) => job.id === part.dataset.part));
  const minutes = chosen.reduce((sum, job) => sum + job.minutes, 0);
  one('[data-price]').textContent = `€${chosen.reduce((sum, job) => sum + job.price, 0).toLocaleString('en-GB')}`;
  one('[data-time]').textContent = chosen.length ? `${time(minutes)} on the ramp. ${minutes > 420 ? 'Ready on the next day.' : minutes > 180 ? 'Bring it at eight, fetch it at five.' : 'You can wait, there is coffee.'}` : 'Choose a job, or click a part of the car.';
  one<HTMLAnchorElement>('[data-book]').href = `./book.html${chosen.length ? `?jobs=${chosen.map((job) => job.id).join('.')}` : ''}`;
};
for (const box of boxes) {
  box.addEventListener('change', () => {
    const job = jobs.find((other) => other.id === box.dataset.job)!;
    if (box.checked) height.value = String(job.up);
    lift();
    show();
  });
}
for (const part of all('[data-part]')) part.addEventListener('click', () => boxes.find((box) => box.dataset.job === part.dataset.part)!.click());
height.addEventListener('input', lift);
lift();
show();
