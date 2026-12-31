/* Before and after: a press plays the clap, the bar runs as long as the sound does. */
import { clap } from './clap';

export const claps = () => {
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-seconds]')) {
    button.addEventListener('click', () => {
      const seconds = Number(button.dataset.seconds);
      clap(seconds);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      button.querySelector('.claps__bar')!.animate([{ scale: '0 1' }, { scale: '1 1' }], { duration: seconds * 1000, easing: 'ease-out' });
    });
  }
};
