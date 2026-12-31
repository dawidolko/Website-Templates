/* The free place between two stalls: it fills up while the width is written into the form. */
const front = document.querySelector<HTMLInputElement>('#front')!;
const say = document.querySelector('[data-gap-say]')!;

front.addEventListener('input', () => {
  const metres = Math.max(0, Number(front.value) || 0);
  document.querySelector<HTMLElement>('[data-gap]')!.style.setProperty('--front', String(Math.min(18, metres)));
  say.textContent = metres > 18 ? 'That is wider than the place we have' : metres ? `${18 - metres} metres left beside you` : '18 metres free';
});
