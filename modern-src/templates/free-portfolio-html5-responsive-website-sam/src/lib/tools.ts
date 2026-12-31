/*
 * The shapes of the tools. Each one lies along the x axis with its rivet at 0,0; `at` says at which end of the
 * knife it sits and `open` and `shut` are the angles it turns between.
 */
interface Shape { at: 'top' | 'bottom'; open: number; shut: number; draw: string }

const teeth = Array.from({ length: 19 }, (_, tooth) => `l-7 ${tooth % 2 ? 13 : 13}l-7-13`).join('');
const thread = Array.from({ length: 5 }, (_, turn) => `M${118 + turn * 36} 20q14-52 36-40`).join('');
const back = Array.from({ length: 5 }, (_, turn) => `M${134 + turn * 36}-19q20 6 20 39`).join('');

export const shapes: Record<string, Shape> = {
  saw: { at: 'top', open: -172, shut: -270, draw: `<path d="M0-22H332l14 12v26${teeth}H60l-10 6H0z" fill="var(--steel)"/><path d="M60-12H322" stroke="var(--steel2)" stroke-width="6"/>` },
  blade: { at: 'top', open: -118, shut: -270, draw: '<path d="M0-24H250Q330-20 366 24H0z" fill="var(--steel)"/><path d="M50 8H352q8 8 14 16H40z" fill="var(--steel2)"/><path d="M90-12h70" stroke="var(--steel2)" stroke-width="7" stroke-linecap="round"/>' },
  pen: { at: 'top', open: -62, shut: 90, draw: '<path d="M0-17H60V17H0z" fill="var(--steel)"/><path d="M56-20H268V20H56z" fill="var(--scale)"/><path d="M56-20H268V-8H56z" fill="var(--scale2)"/><path d="M268-20L330-5V5L268 20z" fill="var(--steel)"/><path d="M268 4L330 0V5L268 20z" fill="var(--steel2)"/><path d="M330-4h16v8h-16z" fill="var(--ink)"/>' },
  lens: { at: 'top', open: -10, shut: 90, draw: '<path d="M0-18H190V18H0z" fill="var(--steel)"/><path d="M0 6H190V18H0z" fill="var(--steel2)"/><circle cx="246" r="58" fill="var(--steel)"/><circle cx="246" r="43" fill="var(--surface)" opacity=".55"/><circle cx="246" r="43" fill="none" stroke="var(--steel2)" stroke-width="6"/><path d="M222-18q10-15 28-15" fill="none" stroke="var(--steel)" stroke-width="7" stroke-linecap="round"/>' },
  scissors: { at: 'bottom', open: 12, shut: -90, draw: '<g transform="rotate(8 120 0)"><path d="M70-6L330-14Q340 6 318 12L70 20z" fill="var(--steel2)"/><path d="M0 0H100V20H0z" fill="var(--steel2)"/></g><g transform="rotate(-9 120 0)"><path d="M0-22H110L330-8Q336 4 326 10H0z" fill="var(--steel)"/><path d="M110 3H328l-2 7H110z" fill="var(--steel2)"/></g><circle cx="120" r="9" fill="var(--steel2)"/>' },
  cork: { at: 'bottom', open: 62, shut: -90, draw: `<path d="M0-13H122V13H0z" fill="var(--steel)"/><path d="M0 3H122V13H0z" fill="var(--steel2)"/><g fill="none" stroke-width="13" stroke-linecap="round"><path d="${back}" stroke="var(--steel2)"/><path d="${thread}l22 14" stroke="var(--steel)"/></g>` },
  driver: { at: 'bottom', open: 166, shut: 270, draw: '<path d="M0-20H190l26 10h34l12-14h62v48h-62l-12-14h-34l-26 10H0z" fill="var(--steel)"/><path d="M0 8H206l-16 12H0zM262 14h62v10h-62z" fill="var(--steel2)"/><path d="M70-6h70" stroke="var(--steel2)" stroke-width="7" stroke-linecap="round"/>' },
};
