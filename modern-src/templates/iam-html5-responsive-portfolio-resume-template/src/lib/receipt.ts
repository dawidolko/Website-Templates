/*
 * Prints as much of the CV as the reader has time for. The reading time is counted from the words that are
 * really on the paper, at 230 words a minute; the length is measured as if the paper were 80 mm wide.
 */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const slider = one<HTMLInputElement>('#time');
const paper = one('[data-paper]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const stops: string[] = JSON.parse(slider.dataset.stops!);

const print80 = (first = false) => {
  const before = paper.offsetHeight;
  const level = Number(slider.value);
  for (const block of paper.querySelectorAll<HTMLElement>('[data-level]')) block.hidden = Number(block.dataset.level) > level;
  const words = paper.innerText.split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(5, Math.round((words / 230) * 60 / 5) * 5);
  const time = seconds < 60 ? `${seconds} seconds` : `${Math.floor(seconds / 60)} min ${seconds % 60 ? `${seconds % 60} s` : ''}`.trim();
  slider.setAttribute('aria-valuetext', stops[level - 1]!);
  one('[data-screen]').textContent = `${words} words, ${time}, ${Math.round((paper.offsetHeight / paper.offsetWidth) * 8)} cm`;
  for (const stop of document.querySelectorAll<HTMLButtonElement>('[data-stop]')) stop.setAttribute('aria-pressed', String(Number(stop.dataset.stop) === level));
  if (!first) history.replaceState(null, '', `?time=${level}`);
  const more = paper.offsetHeight - before;
  if (calm.matches || (!first && more <= 0)) return;
  paper.animate([{ transform: `translateY(${first ? '-101%' : `-${more}px`})` }, { transform: 'none' }], { duration: first ? 900 : Math.min(1400, 300 + more), easing: 'steps(18)' });
};

const asked = Number(new URLSearchParams(location.search).get('time'));
if (asked >= 1 && asked <= 4) slider.value = String(asked);
slider.addEventListener('input', () => print80());
for (const stop of document.querySelectorAll<HTMLButtonElement>('[data-stop]')) stop.addEventListener('click', () => {
  slider.value = stop.dataset.stop!;
  print80();
});
one('[data-print]').addEventListener('click', () => print());
print80(true);
document.fonts.ready.then(() => {
  const height = Math.round((paper.offsetHeight / paper.offsetWidth) * 8);
  one('[data-screen]').textContent = one('[data-screen]').textContent!.replace(/\d+ cm/, `${height} cm`);
});
