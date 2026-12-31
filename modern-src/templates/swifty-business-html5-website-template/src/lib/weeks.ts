/* Turns the moving day into dates, marks what is late and what is next, keeps the ticks. */

export const weeks = () => {
  const day = document.querySelector<HTMLInputElement>('#day')!;
  const rows = [...document.querySelectorAll<HTMLElement>('[data-before]')];
  const next = document.querySelector<HTMLElement>('[data-next]')!;
  const key = 'swifty-weeks';
  const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const today = new Date();
  today.setHours(12, 0, 0, 0);

  let saved: { day?: string; done?: number[] } = {};
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? '{}');
  } catch {
    /* A broken or blocked store only means that nothing is remembered. */
  }
  const start = new Date(today);
  start.setDate(start.getDate() + 45);
  while (start.getDay() !== 6) start.setDate(start.getDate() + 1);
  day.value = saved.day && saved.day >= iso(today) ? saved.day : iso(start);
  day.min = iso(today);
  rows.forEach((row, index) => (row.querySelector('input')!.checked = saved.done?.includes(index) ?? false));

  const show = () => {
    if (!day.value) return;
    const move = new Date(`${day.value}T12:00:00`);
    const left = Math.round((move.getTime() - today.getTime()) / 86400000);
    let found = '';
    rows.forEach((row) => {
      const date = new Date(move);
      date.setDate(date.getDate() - Number(row.dataset.before));
      const time = row.querySelector<HTMLTimeElement>('time')!;
      time.dateTime = iso(date);
      time.textContent = date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' });
      const done = row.querySelector('input')!.checked;
      const late = !done && date < today;
      row.dataset.state = done ? 'done' : late ? 'late' : !found ? 'next' : '';
      if (!done && !late && !found) found = row.querySelector('strong')!.textContent!;
    });
    const missed = rows.filter((row) => row.dataset.state === 'late').length;
    next.textContent = `${left > 0 ? `${left} days to go.` : 'That is today.'} ${missed ? `${missed} ${missed === 1 ? 'thing is' : 'things are'} late already, so begin with ${missed === 1 ? 'it' : 'them'}.` : found ? `Next: ${found.toLowerCase()}.` : 'Everything is done.'}`;
    try {
      localStorage.setItem(key, JSON.stringify({ day: day.value, done: rows.flatMap((row, index) => (row.querySelector('input')!.checked ? [index] : [])) }));
    } catch {
      /* Nothing is remembered then. */
    }
  };
  day.addEventListener('input', show);
  rows.forEach((row) => row.querySelector('input')!.addEventListener('change', show));
  document.querySelector('[data-print]')!.addEventListener('click', () => print());
  show();
};
