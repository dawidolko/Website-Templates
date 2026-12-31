/* The desktop: windows move by the bar or by arrow keys, change size, close and open again from the icons. */
const desk = document.querySelector<HTMLElement>('[data-desk]')!;
const windows = [...desk.querySelectorAll<HTMLElement>('[data-win]')];
const icons = [...document.querySelectorAll<HTMLButtonElement>('[data-open]')];
const roomy = matchMedia('(min-width: 78rem)');
const sizes = ['', 'small', 'large'];
let highest = 10;

const front = (win: HTMLElement) => {
  highest += 1;
  win.style.zIndex = String(highest);
  for (const other of windows) other.toggleAttribute('data-front', other === win);
};

const place = (win: HTMLElement, x: number, y: number) => {
  const limitX = desk.clientWidth - 90;
  const limitY = desk.clientHeight - 50;
  win.style.left = `${Math.max(0, Math.min(limitX, x))}px`;
  win.style.top = `${Math.max(0, Math.min(limitY, y))}px`;
};

const mark = (id: string) => {
  const open = !windows.find((win) => win.dataset.win === id)!.hidden;
  icons.filter((icon) => icon.dataset.open === id).forEach((icon) => icon.setAttribute('aria-pressed', String(open)));
};

for (const win of windows) {
  const bar = win.querySelector<HTMLElement>('[data-bar]')!;
  win.addEventListener('pointerdown', () => front(win));
  win.addEventListener('focusin', () => win.hasAttribute('data-front') || front(win));
  bar.addEventListener('pointerdown', (event) => {
    if (!roomy.matches || (event.target as HTMLElement).closest('[data-size], [data-close]')) return;
    const start = { x: event.clientX - win.offsetLeft, y: event.clientY - win.offsetTop };
    const move = (next: PointerEvent) => place(win, next.clientX - start.x, next.clientY - start.y);
    const stop = () => {
      removeEventListener('pointermove', move);
      win.removeAttribute('data-held');
    };
    win.setAttribute('data-held', '');
    addEventListener('pointermove', move);
    addEventListener('pointerup', stop, { once: true });
    addEventListener('pointercancel', stop, { once: true });
  });
  win.querySelector('[data-move]')!.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[(event as KeyboardEvent).key];
    if (!step || !roomy.matches) return;
    event.preventDefault();
    place(win, win.offsetLeft + step[0], win.offsetTop + step[1]);
  });
  win.querySelector('[data-size]')!.addEventListener('click', () => {
    win.style.width = win.style.height = '';
    win.dataset.wide = sizes[(sizes.indexOf(win.dataset.wide ?? '') + 1) % sizes.length];
  });
  win.querySelector('[data-close]')!.addEventListener('click', () => {
    win.hidden = true;
    mark(win.dataset.win!);
    icons.find((icon) => icon.dataset.open === win.dataset.win)?.focus();
  });
}

for (const icon of icons) icon.addEventListener('click', () => {
  const win = windows.find((item) => item.dataset.win === icon.dataset.open)!;
  win.hidden = false;
  mark(win.dataset.win!);
  front(win);
  win.focus({ preventScroll: true });
  win.scrollIntoView({ block: 'nearest' });
});

document.querySelector('[data-tidy]')?.addEventListener('click', () => {
  for (const win of windows) {
    win.hidden = false;
    win.removeAttribute('style');
    win.removeAttribute('data-wide');
    mark(win.dataset.win!);
  }
  front(windows[0]);
});
front(windows[0]);
