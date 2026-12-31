/*
 * A front door as SVG text, 120 wide and 250 high. The same drawing is used in the page and by the paint shop.
 * The colour is --door; lines and shadows are mixed from it in global.css.
 */
import type { Door } from '../site.config';

const box = (x: number, y: number, w: number, h: number) => `<path class="d-in" d="M${x} ${y}h${w}v${h}h${-w}z"/><path class="d-lit" d="M${x} ${y + h}h${w}v${-h}"/>`;
export const leaf = ({ panels, glass, knock }: Door, number: number | string) => {
  const top = glass === 'fan' ? 26 : 82;
  const wood = {
    four: box(14, top, 40, 226 - top - 92) + box(66, top, 40, 226 - top - 92) + box(14, 150, 40, 82) + box(66, 150, 40, 82),
    two: box(14, top, 92, 226 - top - 92) + box(14, 150, 92, 82),
    boards: [20, 40, 60, 80, 100].map((x) => `<path class="d-line" d="M${x} 0v250"/>`).join(''),
    plain: '',
  }[panels];
  const pane = {
    fan: '',
    pair: '<path class="d-glass" d="M14 16h40v54H14zM66 16h40v54H66z"/>',
    round: '<circle class="d-glass" cx="60" cy="46" r="25"/><path class="d-line" d="M60 21v50M35 46h50"/>',
    strip: '<path class="d-glass" d="M20 16h14v216H20z"/>',
  }[glass];
  const y = 127;
  const metal = {
    ring: `<circle class="d-ring" cx="60" cy="${y + 9}" r="10"/><circle class="d-metal" cx="60" cy="${y - 1}" r="5"/>`,
    hand: `<path class="d-metal" d="M55 ${y - 8}h10l2 12c3 2 4 6 2 10l-4 6h-9l-5-6c-2-4 0-8 2-10z"/><circle class="d-metal" cx="60" cy="${y + 21}" r="5"/>`,
    bell: `<circle class="d-metal" cx="60" cy="${y + 4}" r="9"/><circle class="d-button" cx="60" cy="${y + 4}" r="4"/>`,
    fish: `<path class="d-metal" d="M60 ${y - 12}c9 8 9 22 2 30l7 9H51l7-9c-7-8-7-22 2-30z"/><circle class="d-button" cx="60" cy="${y - 1}" r="1.800"/>`,
  }[knock];
  return `<path class="d-leaf" d="M0 0h120v250H0z"/>${wood}${pane}<path class="d-metal" d="M38 145h44v7H38z"/>${metal}<circle class="d-metal" cx="109" cy="136" r="5"/><text x="60" y="${glass === 'fan' ? 19 : 103}">${number}</text>`;
};
