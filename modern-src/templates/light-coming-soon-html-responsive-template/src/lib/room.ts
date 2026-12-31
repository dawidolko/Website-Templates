/* The cord that switches the lamp and with it the theme of the page, and the lamps on the shelf. */
const room = document.querySelector<HTMLElement>('[data-room]')!;
const root = document.documentElement;
const cord = document.querySelector<HTMLButtonElement>('[data-cord]')!;
const lamps = [...document.querySelectorAll<HTMLButtonElement>('[data-lamp]')];
const lit = () => root.dataset.theme === 'light';

const show = () => {
  cord.setAttribute('aria-pressed', String(lit()));
  cord.querySelector('[data-word]')!.textContent = lit() ? 'Pull' : 'Pull me';
};
const change = () => {
  root.dataset.theme = lit() ? 'dark' : 'light';
  try {
    localStorage.setItem(room.dataset.room!, JSON.stringify({ palette: root.dataset.palette, theme: root.dataset.theme }));
  } catch {
    /* Without storage the lamp is as it was on the next visit. */
  }
  document.dispatchEvent(new CustomEvent('lookchange'));
};
document.addEventListener('lookchange', show);
show();

let start: number | null = null;
let moved = 0;
const pull = (length: number) => cord.style.setProperty('--pull', `${length}px`);
const letGo = () => {
  cord.classList.add('cord--back');
  pull(0);
};
cord.addEventListener('pointerdown', (event) => {
  start = event.clientY;
  moved = 0;
  cord.classList.remove('cord--back');
  cord.setPointerCapture(event.pointerId);
});
cord.addEventListener('pointermove', (event) => {
  if (start === null) return;
  moved = Math.max(0, Math.min(90, event.clientY - start));
  pull(moved);
});
cord.addEventListener('pointerup', () => {
  if (start === null) return;
  start = null;
  if (moved > 24) change();
  letGo();
});
cord.addEventListener('pointercancel', () => {
  start = null;
  letGo();
});
/* A click without a pull (a tap, Enter, a screen reader) pulls the cord by itself. */
cord.addEventListener('click', () => {
  if (moved > 4) {
    moved = 0;
    return;
  }
  cord.classList.remove('cord--back');
  pull(34);
  setTimeout(() => {
    change();
    letGo();
  }, 130);
});

for (const lamp of lamps) lamp.addEventListener('click', () => lamp.setAttribute('aria-pressed', String(lamp.getAttribute('aria-pressed') !== 'true')));
lamps[1].setAttribute('aria-pressed', 'true');

export {};
