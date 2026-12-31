/*
 * The chosen paint goes with the visitor: it is kept for the visit and can be read from the address.
 * put() paints the page: --pick is the wall, --on-pick the letters that can be read on it.
 */
import { first, paintOf } from '../site.config';
import { letters, under } from './paint';

const key = 'interio-paint';
export const chosen = () => {
  const asked = paintOf(new URLSearchParams(location.search).get('colour'));
  if (asked) return asked;
  try {
    const kept = paintOf(sessionStorage.getItem(key));
    if (kept) return kept;
  } catch {
    /* Without storage the first colour of the palette is used. */
  }
  return paintOf(first[document.documentElement.dataset.palette ?? '']) ?? paintOf('rhubarb')!;
};
export const keep = (id: string) => {
  try {
    sessionStorage.setItem(key, id);
  } catch {
    /* The colour then lasts until the page is left. */
  }
};
export const put = (hex: string, hour = 'noon') => {
  const seen = under(hex, hour);
  document.documentElement.style.setProperty('--pick', seen);
  document.documentElement.style.setProperty('--on-pick', letters(seen));
};
